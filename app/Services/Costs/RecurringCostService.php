<?php

namespace App\Services\Costs;

use App\Models\Cost;
use App\Models\RecurringCost;
use Carbon\Carbon;
use Illuminate\Support\Facades\Schema;

class RecurringCostService
{
    private ?bool $supportsOccurrenceRows = null;

    private bool $materialized = false;

    public function entriesForMonth(Carbon $month): array
    {
        return $this->entriesForRange($month->copy()->startOfMonth(), $month->copy()->endOfMonth());
    }

    public function entriesForRange(Carbon $start, Carbon $end): array
    {
        $this->materializeDueOccurrences();
        $start = $start->copy()->startOfDay();
        $end = $end->copy()->endOfDay();
        $oneOffs = Cost::query()->with('receiptFile')->where('is_recurring', false)->whereBetween('incurred_on', [$start->toDateString(), $end->toDateString()])->orderBy('incurred_on')->get();
        $entries = $oneOffs->map(function (Cost $cost) {
            $scheduleId = $this->supportsOccurrenceRows() ? $cost->recurring_cost_id : null;

            return [
                'id' => 'cost-'.$cost->id, 'cost_id' => $cost->id, 'recurring_cost_id' => $scheduleId,
                'entry_type' => $scheduleId ? 'recurring' : 'one_off', 'editable' => true,
                'manually_edited' => (bool) ($cost->manually_edited ?? false),
                'description' => $cost->description, 'amount' => (float) $cost->amount, 'incurred_on' => $cost->incurred_on?->toDateString(),
                'notes' => $cost->notes, 'receipt_file_id' => $cost->receipt_file_id,
            ];
        });

        foreach ($this->legacyOccurrences($start, $end) as $occurrence) {
            $entries->push($occurrence);
        }
        foreach ($this->recurringOccurrences($start, $end) as $occurrence) {
            $entries->push($occurrence);
        }

        return $entries->sortBy('incurred_on')->values()->all();
    }

    public function totalForRange(Carbon $start, Carbon $end): float
    {
        $this->materializeDueOccurrences();
        $oneOff = (float) Cost::query()->where('is_recurring', false)->whereBetween('incurred_on', [$start->toDateString(), $end->toDateString()])->sum('amount');
        $legacy = Cost::query()->where('is_recurring', true)->get()->sum(fn (Cost $cost) => $this->legacyAmount($cost, $start, $end));
        $recurring = Schema::hasTable('recurring_costs') ? collect($this->recurringOccurrences($start, $end))->sum('amount') : 0;

        return $oneOff + $legacy + $recurring;
    }

    /**
     * Projected schedule payments that have not been saved as their own cost row yet
     * (i.e. months after the current one). Saved months are ordinary costs.
     */
    public function recurringOccurrences(Carbon $start, Carbon $end): array
    {
        if (! Schema::hasTable('recurring_costs')) {
            return [];
        }
        $schedules = RecurringCost::query()->with('rates')->whereDate('starts_on', '<=', $end->toDateString())->where(fn ($q) => $q->whereNull('ends_on')->orWhereDate('ends_on', '>=', $start->toDateString()))->get();
        $saved = $this->savedOccurrenceKeys($schedules->modelKeys());
        $occurrences = [];
        foreach ($schedules as $schedule) {
            foreach ($this->scheduleOccurrences($schedule, $start, $end) as [$date, $amount]) {
                if (isset($saved[$schedule->id.'|'.$date->toDateString()])) {
                    continue;
                }
                $occurrences[] = ['id' => 'recurring-'.$schedule->id.'-'.$date->format('Y-m-d'), 'cost_id' => null, 'recurring_cost_id' => $schedule->id, 'entry_type' => 'recurring', 'editable' => false, 'manually_edited' => false, 'description' => $schedule->description, 'amount' => $amount, 'incurred_on' => $date->toDateString(), 'notes' => $schedule->notes, 'receipt_file_id' => $schedule->receipt_file_id];
            }
        }

        return $occurrences;
    }

    /**
     * Save every schedule payment up to the end of the current month as its own cost row,
     * so each month can be edited (or deleted) independently. Rows that were deleted stay
     * soft-deleted and are never recreated.
     */
    public function materializeDueOccurrences(bool $force = false): void
    {
        if (($this->materialized && ! $force) || ! Schema::hasTable('recurring_costs') || ! $this->supportsOccurrenceRows()) {
            return;
        }
        $this->materialized = true;

        $horizon = now()->endOfMonth();
        $schedules = RecurringCost::query()->with('rates')->whereDate('starts_on', '<=', $horizon->toDateString())->get();
        if ($schedules->isEmpty()) {
            return;
        }
        $saved = $this->savedOccurrenceKeys($schedules->modelKeys());

        foreach ($schedules as $schedule) {
            foreach ($this->scheduleOccurrences($schedule, Carbon::parse($schedule->starts_on)->startOfDay(), $horizon) as [$date, $amount]) {
                $key = $schedule->id.'|'.$date->toDateString();
                if (isset($saved[$key])) {
                    continue;
                }
                Cost::query()->create([
                    'description' => $schedule->description,
                    'amount' => $amount,
                    'incurred_on' => $date->toDateString(),
                    'is_recurring' => false,
                    'notes' => $schedule->notes,
                    'recurring_cost_id' => $schedule->id,
                    'recurring_occurrence_on' => $date->toDateString(),
                    'manually_edited' => false,
                    'created_by_user_id' => $schedule->created_by_user_id,
                ]);
                $saved[$key] = true;
            }
        }
    }

    /**
     * Bring saved months that have not been edited by hand back in line with the schedule
     * (after a price, description or notes change), from $from onwards.
     */
    public function syncSavedOccurrences(RecurringCost $schedule, Carbon $from): void
    {
        if (! $this->supportsOccurrenceRows()) {
            return;
        }
        $schedule->loadMissing('rates');
        Cost::query()
            ->where('recurring_cost_id', $schedule->id)
            ->where('manually_edited', false)
            ->whereDate('recurring_occurrence_on', '>=', $from->toDateString())
            ->get()
            ->each(function (Cost $cost) use ($schedule): void {
                $date = Carbon::parse($cost->recurring_occurrence_on);
                $rate = $this->rateFor($schedule, $date);
                $changes = ['description' => $schedule->description, 'notes' => $schedule->notes];
                if ($rate) {
                    $changes['amount'] = (float) $rate->amount;
                }
                $cost->update($changes);
            });
    }

    /** Remove saved months that have not been edited by hand, after $after (schedule stopped or deleted). */
    public function removeSavedOccurrences(RecurringCost $schedule, ?Carbon $after = null, bool $includeEdited = false): void
    {
        if (! $this->supportsOccurrenceRows()) {
            return;
        }
        Cost::query()
            ->where('recurring_cost_id', $schedule->id)
            ->when(! $includeEdited, fn ($query) => $query->where('manually_edited', false))
            ->when($after, fn ($query) => $query->whereDate('recurring_occurrence_on', '>', $after->toDateString()))
            ->get()
            ->each(fn (Cost $cost) => $cost->delete());
    }

    public function supportsOccurrenceRows(): bool
    {
        return $this->supportsOccurrenceRows ??= Schema::hasTable('costs') && Schema::hasColumn('costs', 'recurring_cost_id');
    }

    /** @return list<array{0: Carbon, 1: float}> */
    private function scheduleOccurrences(RecurringCost $schedule, Carbon $start, Carbon $end): array
    {
        $origin = Carbon::parse($schedule->starts_on)->startOfDay();
        $date = $origin->copy();
        $guard = 0;
        $interval = 0;
        $items = [];
        while ($date->lte($end) && $guard++ < 5000) {
            if ($date->gte($start) && (! $schedule->ends_on || $date->lte($schedule->ends_on))) {
                $rate = $this->rateFor($schedule, $date);
                if ($rate) {
                    $items[] = [$date->copy(), (float) $rate->amount];
                }
            }
            $interval++;
            $date = $schedule->frequency === 'annual'
                ? $origin->copy()->addYearsNoOverflow($interval)
                : $origin->copy()->addMonthsNoOverflow($interval);
        }

        return $items;
    }

    private function rateFor(RecurringCost $schedule, Carbon $date)
    {
        return $schedule->rates->filter(fn ($rate) => $rate->effective_from->lte($date))->sortByDesc('effective_from')->first();
    }

    /** @return array<string, true> keyed by "scheduleId|Y-m-d", including deleted rows */
    private function savedOccurrenceKeys(array $scheduleIds): array
    {
        if (! $scheduleIds || ! $this->supportsOccurrenceRows()) {
            return [];
        }

        return Cost::withTrashed()
            ->whereIn('recurring_cost_id', $scheduleIds)
            ->whereNotNull('recurring_occurrence_on')
            ->get(['recurring_cost_id', 'recurring_occurrence_on'])
            ->mapWithKeys(fn (Cost $cost) => [$cost->recurring_cost_id.'|'.Carbon::parse($cost->recurring_occurrence_on)->toDateString() => true])
            ->all();
    }

    private function legacyOccurrences(Carbon $start, Carbon $end): array
    {
        return Cost::query()->where('is_recurring', true)->get()->flatMap(function (Cost $cost) use ($start, $end) {
            $origin = Carbon::parse($cost->incurred_on)->startOfDay();
            $date = $origin->copy();
            $items = [];
            $interval = 0;
            $guard = 0;
            while ($date->lte($end) && $guard++ < 5000) {
                if ($date->gte($start)) {
                    $items[] = ['id' => 'legacy-'.$cost->id.'-'.$date->format('Y-m'), 'cost_id' => $cost->id, 'recurring_cost_id' => null, 'entry_type' => 'recurring', 'description' => $cost->description, 'amount' => (float) $cost->amount, 'incurred_on' => $date->toDateString(), 'notes' => $cost->notes, 'receipt_file_id' => $cost->receipt_file_id];
                }
                $interval++;
                $date = $cost->recurring_frequency === 'annual' ? $origin->copy()->addYearsNoOverflow($interval) : $origin->copy()->addMonthsNoOverflow($interval);
            }

            return $items;
        })->all();
    }

    private function legacyAmount(Cost $cost, Carbon $start, Carbon $end): float
    {
        $date = Carbon::parse($cost->incurred_on)->startOfDay();
        $total = 0.0;
        $guard = 0;
        while ($date->lte($end) && $guard++ < 5000) {
            if ($date->gte($start)) {
                $total += (float) $cost->amount;
            }
            $date = $cost->recurring_frequency === 'annual' ? $date->addYearNoOverflow() : $date->addMonthNoOverflow();
        }

        return $total;
    }
}
