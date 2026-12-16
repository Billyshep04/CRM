<?php

namespace App\Http\Controllers;

use App\Models\Cost;
use App\Models\Invoice;
use App\Models\Job;
use App\Models\SubscriptionMonth;
use App\Services\Costs\RecurringCostService;
use Carbon\Carbon;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Schema;
use Illuminate\Validation\ValidationException;
use Symfony\Component\HttpFoundation\StreamedResponse;

class StatsController extends Controller
{
    public function __construct(private readonly RecurringCostService $recurringCosts) {}

    public function revenue(): JsonResponse
    {
        $startOfMonth = now()->startOfMonth();
        $endOfMonth = now()->endOfMonth();

        $completedJobsTotal = $this->calculateCompletedJobsTotalForRange($startOfMonth, $endOfMonth);

        $paidSubscriptionsTotal = 0.0;
        if (Schema::hasTable('subscription_months')) {
            $paidSubscriptionsTotal = $this->calculatePaidSubscriptionsTotalForMonth($startOfMonth);
        }

        $monthlyCostsTotal = 0.0;
        $monthlyCostsTotal = $this->calculateCostsTotalForRange($startOfMonth, $endOfMonth);

        $revenueTotal = $completedJobsTotal + $paidSubscriptionsTotal;
        $profitTotal = $revenueTotal - $monthlyCostsTotal;
        $paidInvoicesTotal = $this->calculatePaidInvoicesTotalForRange($startOfMonth, $endOfMonth);

        return response()->json([
            'completed_jobs_total' => $completedJobsTotal,
            'active_subscriptions_total' => $paidSubscriptionsTotal,
            'paid_subscriptions_total' => $paidSubscriptionsTotal,
            'costs_total' => $monthlyCostsTotal,
            'profit_total' => $profitTotal,
            'total' => $revenueTotal,
            'paid_invoices_total' => $paidInvoicesTotal,
        ]);
    }

    public function monthlyFinance(): JsonResponse
    {
        $now = now();
        $startMonth = Carbon::create(
            $now->year,
            3,
            1,
            0,
            0,
            0,
            config('app.timezone')
        )->startOfMonth();

        if ($now->month < 3) {
            $startMonth->subYearNoOverflow();
        }

        $endMonth = $now->copy()->startOfMonth();
        $months = [];
        $cursor = $startMonth->copy();
        $hasSubscriptionMonths = Schema::hasTable('subscription_months');

        while ($cursor->lte($endMonth)) {
            $monthStart = $cursor->copy()->startOfMonth();
            $monthEnd = $cursor->copy()->endOfMonth();

            $completedJobsTotal = $this->calculateCompletedJobsTotalForRange($monthStart, $monthEnd);
            $paidSubscriptionsTotal = $hasSubscriptionMonths
                ? $this->calculatePaidSubscriptionsTotalForMonth($monthStart)
                : 0.0;
            $costsTotal = $this->calculateCostsTotalForRange($monthStart, $monthEnd);
            $revenueTotal = $this->calculatePaidInvoicesTotalForRange($monthStart, $monthEnd);
            $profitTotal = $revenueTotal - $costsTotal;
            $taxTotal = $profitTotal * 0.2;
            $owedTotal = $this->calculateOwedTotalForRange($monthStart, $monthEnd);

            $months[] = [
                'month_start' => $monthStart->toDateString(),
                'month_end' => $monthEnd->toDateString(),
                'label' => $monthStart->format('F Y'),
                'completed_jobs_total' => round($completedJobsTotal, 2),
                'paid_subscriptions_total' => round($paidSubscriptionsTotal, 2),
                'revenue_total' => round($revenueTotal, 2),
                'costs_total' => round($costsTotal, 2),
                'profit_total' => round($profitTotal, 2),
                'tax_total' => round($taxTotal, 2),
                'owed_total' => round($owedTotal, 2),
            ];

            $cursor->addMonthNoOverflow()->startOfMonth();
        }

        return response()->json([
            'start_month' => $startMonth->toDateString(),
            'end_month' => $endMonth->toDateString(),
            'selected_month' => $endMonth->toDateString(),
            'months' => $months,
        ]);
    }

    public const FINANCE_METRICS = ['revenue', 'costs', 'profit', 'tax', 'owed'];

    public function financeRange(Request $request): JsonResponse
    {
        [$from, $to] = $this->validatedFinanceRange($request);

        return response()->json($this->buildFinanceRange($from, $to));
    }

    public function financeRangeExport(Request $request): StreamedResponse
    {
        [$from, $to] = $this->validatedFinanceRange($request);
        $metric = in_array($request->query('metric'), self::FINANCE_METRICS, true) ? $request->query('metric') : 'profit';
        $report = $this->buildFinanceRange($from, $to);
        $money = static fn ($value): string => number_format((float) $value, 2, '.', '');
        $date = static fn (?string $value): string => $value ? Carbon::parse($value)->format('d/m/Y') : '';
        $safe = static function ($value): string {
            $value = (string) $value;

            return $value !== '' && in_array($value[0], ['=', '+', '-', '@', "\t", "\r"], true) ? "'".$value : $value;
        };
        $filename = sprintf('webstamp-finance-%s-%s-to-%s.csv', $metric, $from->toDateString(), $to->toDateString());

        return response()->streamDownload(function () use ($report, $metric, $money, $date, $safe, $from, $to) {
            $out = fopen('php://output', 'w');
            fwrite($out, "\xEF\xBB\xBF");
            fputcsv($out, ['Finance report '.$from->format('d/m/Y').' to '.$to->format('d/m/Y')]);
            fputcsv($out, []);

            fputcsv($out, ['Summary', 'Amount (GBP)']);
            fputcsv($out, ['Revenue (invoices paid)', $money($report['totals']['revenue'])]);
            fputcsv($out, ['Costs', $money($report['totals']['costs'])]);
            fputcsv($out, ['Profit', $money($report['totals']['profit'])]);
            fputcsv($out, ['Tax (20% of profit)', $money($report['totals']['tax'])]);
            fputcsv($out, ['Owed (overdue unpaid invoices)', $money($report['totals']['owed'])]);
            fputcsv($out, []);

            fputcsv($out, ['Month', 'From', 'To', 'Revenue', 'Costs', 'Profit', 'Tax', 'Owed']);
            foreach ($report['months'] as $month) {
                fputcsv($out, [$month['label'], $date($month['from']), $date($month['to']), $money($month['revenue']), $money($month['costs']), $money($month['profit']), $money($month['tax']), $money($month['owed'])]);
            }
            fputcsv($out, ['Total', '', '', $money($report['totals']['revenue']), $money($report['totals']['costs']), $money($report['totals']['profit']), $money($report['totals']['tax']), $money($report['totals']['owed'])]);

            if (in_array($metric, ['revenue', 'profit', 'tax'], true)) {
                fputcsv($out, []);
                fputcsv($out, ['Invoices paid']);
                fputcsv($out, ['Date paid', 'Invoice', 'Customer', 'Amount (GBP)']);
                foreach ($report['invoices_paid'] as $invoice) {
                    fputcsv($out, [$date($invoice['date']), $safe($invoice['invoice_number']), $safe($invoice['customer']), $money($invoice['amount'])]);
                }
            }
            if (in_array($metric, ['costs', 'profit', 'tax'], true)) {
                fputcsv($out, []);
                fputcsv($out, ['Costs']);
                fputcsv($out, ['Date', 'Description', 'Type', 'Amount (GBP)', 'Notes']);
                foreach ($report['costs'] as $cost) {
                    fputcsv($out, [$date($cost['incurred_on']), $safe($cost['description']), $cost['entry_type'] === 'recurring' ? 'Recurring' : 'One-off', $money($cost['amount']), $safe($cost['notes'])]);
                }
            }
            if ($metric === 'owed') {
                fputcsv($out, []);
                fputcsv($out, ['Overdue unpaid invoices']);
                fputcsv($out, ['Due date', 'Invoice', 'Customer', 'Amount (GBP)']);
                foreach ($report['invoices_owed'] as $invoice) {
                    fputcsv($out, [$date($invoice['date']), $safe($invoice['invoice_number']), $safe($invoice['customer']), $money($invoice['amount'])]);
                }
            }
            fclose($out);
        }, $filename, ['Content-Type' => 'text/csv; charset=UTF-8']);
    }

    /** @return array{0: Carbon, 1: Carbon} */
    private function validatedFinanceRange(Request $request): array
    {
        $validated = $request->validate([
            'from' => ['required', 'date_format:Y-m-d'],
            'to' => ['required', 'date_format:Y-m-d', 'after_or_equal:from'],
        ]);
        $from = Carbon::createFromFormat('Y-m-d', $validated['from'], config('app.timezone'))->startOfDay();
        $to = Carbon::createFromFormat('Y-m-d', $validated['to'], config('app.timezone'))->endOfDay();

        if ($from->diffInDays($to) > 3660) {
            throw ValidationException::withMessages(['to' => ['Please choose a range of 10 years or less.']]);
        }

        return [$from, $to];
    }

    private function buildFinanceRange(Carbon $from, Carbon $to): array
    {
        $months = [];
        $cursor = $from->copy()->startOfMonth();
        while ($cursor->lte($to)) {
            $periodStart = $cursor->copy()->max($from);
            $periodEnd = $cursor->copy()->endOfMonth()->min($to);
            $revenue = $this->calculatePaidInvoicesTotalForRange($periodStart, $periodEnd);
            $costs = $this->calculateCostsTotalForRange($periodStart, $periodEnd);
            $profit = $revenue - $costs;

            $months[] = [
                'month' => $cursor->format('Y-m'),
                'label' => $cursor->format('F Y'),
                'from' => $periodStart->toDateString(),
                'to' => $periodEnd->toDateString(),
                'partial' => ! $periodStart->isSameDay($cursor) || ! $periodEnd->isSameDay($cursor->copy()->endOfMonth()),
                'revenue' => round($revenue, 2),
                'costs' => round($costs, 2),
                'profit' => round($profit, 2),
                'tax' => round($profit * 0.2, 2),
                'owed' => round($this->calculateOwedTotalForRange($periodStart, $periodEnd), 2),
            ];
            $cursor->addMonthNoOverflow()->startOfMonth();
        }

        $totals = [];
        foreach (self::FINANCE_METRICS as $metric) {
            $totals[$metric] = round(collect($months)->sum($metric), 2);
        }

        $invoiceRow = static fn (Invoice $invoice, $date): array => [
            'id' => $invoice->id,
            'invoice_number' => $invoice->invoice_number,
            'customer' => $invoice->customer?->name,
            'date' => $date ? Carbon::parse($date)->toDateString() : null,
            'amount' => round((float) $invoice->total, 2),
        ];

        $invoicesPaid = Invoice::query()->with('customer:id,name')
            ->where('status', 'paid')
            ->whereBetween('paid_at', [$from, $to])
            ->orderBy('paid_at')
            ->get()
            ->map(fn (Invoice $invoice) => $invoiceRow($invoice, $invoice->paid_at))
            ->all();

        $invoicesOwed = Invoice::query()->with('customer:id,name')
            ->where('status', '!=', 'paid')
            ->whereDate('due_date', '<', today())
            ->whereBetween('due_date', [$from->toDateString(), $to->toDateString()])
            ->orderBy('due_date')
            ->get()
            ->map(fn (Invoice $invoice) => $invoiceRow($invoice, $invoice->due_date))
            ->all();

        return [
            'from' => $from->toDateString(),
            'to' => $to->toDateString(),
            'totals' => $totals,
            'months' => $months,
            'invoices_paid' => $invoicesPaid,
            'invoices_owed' => $invoicesOwed,
            'costs' => $this->recurringCosts->entriesForRange($from, $to),
        ];
    }

    public function weeklyProfit(Request $request): JsonResponse
    {
        $year = (int) $request->query('year', now()->year);
        if ($year < 2000 || $year > 2100) {
            return response()->json(['message' => 'Invalid year.'], 422);
        }

        $startOfYear = Carbon::create($year, 1, 1, 0, 0, 0, config('app.timezone'))->startOfDay();
        $endOfYear = $startOfYear->copy()->endOfYear()->endOfDay();
        $weeks = $this->buildWeeklyBuckets($startOfYear, $endOfYear);

        $jobs = Job::query()
            ->where('status', 'completed')
            ->where(function ($query) use ($startOfYear, $endOfYear): void {
                $query
                    ->whereBetween('completed_at', [$startOfYear, $endOfYear])
                    ->orWhere(function ($fallback) use ($startOfYear, $endOfYear): void {
                        $fallback
                            ->whereNull('completed_at')
                            ->whereBetween('created_at', [$startOfYear, $endOfYear]);
                    });
            })
            ->get(['cost', 'completed_at', 'created_at']);

        foreach ($jobs as $job) {
            $jobDate = $job->completed_at ?? $job->created_at;
            if (! $jobDate) {
                continue;
            }

            $bucketKey = $this->resolveWeekBucketKey($startOfYear, $endOfYear, Carbon::parse($jobDate));
            if (! $bucketKey) {
                continue;
            }

            $weeks[$bucketKey]['revenue'] += (float) $job->cost;
        }

        if (Schema::hasTable('subscription_months')) {
            $paidMonths = SubscriptionMonth::query()
                ->with('subscription:id,monthly_cost')
                ->where('payment_status', 'paid')
                ->whereBetween('month_start', [$startOfYear->toDateString(), $endOfYear->toDateString()])
                ->get(['subscription_id', 'month_start']);

            foreach ($paidMonths as $paidMonth) {
                $bucketKey = $this->resolveWeekBucketKey(
                    $startOfYear,
                    $endOfYear,
                    Carbon::parse($paidMonth->month_start)
                );
                if (! $bucketKey) {
                    continue;
                }

                $weeks[$bucketKey]['revenue'] += (float) ($paidMonth->subscription?->monthly_cost ?? 0);
            }
        }

        if (Schema::hasTable('costs')) {
            $hasRecurringColumns = Schema::hasColumn('costs', 'is_recurring')
                && Schema::hasColumn('costs', 'recurring_frequency');

            $selectColumns = ['amount', 'incurred_on'];
            if ($hasRecurringColumns) {
                $selectColumns[] = 'is_recurring';
                $selectColumns[] = 'recurring_frequency';
            }

            $this->recurringCosts->materializeDueOccurrences();
            $costs = Cost::query()
                ->whereDate('incurred_on', '<=', $endOfYear->toDateString())
                ->get($selectColumns);

            foreach ($costs as $cost) {
                $this->addCostToWeeklyBuckets($weeks, $startOfYear, $endOfYear, $cost, $hasRecurringColumns);
            }
        }

        foreach ($this->recurringCosts->recurringOccurrences($startOfYear, $endOfYear) as $occurrence) {
            $bucketKey = $this->resolveWeekBucketKey($startOfYear, $endOfYear, Carbon::parse($occurrence['incurred_on']));
            if ($bucketKey) {
                $weeks[$bucketKey]['costs'] += (float) $occurrence['amount'];
            }
        }

        $weekly = [];
        foreach ($weeks as $week) {
            $revenue = round($week['revenue'], 2);
            $costs = round($week['costs'], 2);
            $profit = round($revenue - $costs, 2);

            $weekly[] = [
                'week_start' => $week['week_start'],
                'week_end' => $week['week_end'],
                'revenue' => $revenue,
                'costs' => $costs,
                'profit' => $profit,
            ];
        }

        return response()->json([
            'year' => $year,
            'start_date' => $startOfYear->toDateString(),
            'end_date' => $endOfYear->toDateString(),
            'weeks' => $weekly,
        ]);
    }

    /**
     * @return array<string, array{week_start: string, week_end: string, revenue: float, costs: float}>
     */
    private function buildWeeklyBuckets(Carbon $startOfYear, Carbon $endOfYear): array
    {
        $buckets = [];
        $cursor = $startOfYear->copy();

        while ($cursor->lte($endOfYear)) {
            $weekStart = $cursor->copy()->startOfDay();
            $weekEnd = $cursor->copy()->addDays(6)->endOfDay();
            if ($weekEnd->gt($endOfYear)) {
                $weekEnd = $endOfYear->copy();
            }

            $buckets[$weekStart->toDateString()] = [
                'week_start' => $weekStart->toDateString(),
                'week_end' => $weekEnd->toDateString(),
                'revenue' => 0.0,
                'costs' => 0.0,
            ];

            $cursor->addDays(7)->startOfDay();
        }

        return $buckets;
    }

    private function resolveWeekBucketKey(Carbon $startOfYear, Carbon $endOfYear, Carbon $date): ?string
    {
        $date = $date->copy()->startOfDay();
        if ($date->lt($startOfYear) || $date->gt($endOfYear)) {
            return null;
        }

        $daysFromStart = $startOfYear->diffInDays($date);
        $bucketOffset = intdiv($daysFromStart, 7) * 7;

        return $startOfYear->copy()->addDays($bucketOffset)->toDateString();
    }

    private function calculateCostsTotalForRange(Carbon $startDate, Carbon $endDate): float
    {
        return $this->recurringCosts->totalForRange($startDate, $endDate);
    }

    private function calculateCompletedJobsTotalForRange(Carbon $startDate, Carbon $endDate): float
    {
        return (float) Job::query()
            ->where('status', 'completed')
            ->where(function ($query) use ($startDate, $endDate): void {
                $query
                    ->whereBetween('completed_at', [$startDate, $endDate])
                    ->orWhere(function ($fallback) use ($startDate, $endDate): void {
                        $fallback
                            ->whereNull('completed_at')
                            ->whereBetween('created_at', [$startDate, $endDate]);
                    });
            })
            ->sum('cost');
    }

    private function calculatePaidInvoicesTotalForRange(Carbon $startDate, Carbon $endDate): float
    {
        return (float) Invoice::query()
            ->where('status', 'paid')
            ->whereBetween('paid_at', [$startDate, $endDate])
            ->sum('total');
    }

    private function calculatePaidSubscriptionsTotalForMonth(Carbon $monthStart): float
    {
        $paidSubscriptionMonths = SubscriptionMonth::query()
            ->with('subscription:id,monthly_cost')
            ->where('payment_status', 'paid')
            ->whereDate('month_start', $monthStart->toDateString())
            ->get(['subscription_id']);

        return (float) $paidSubscriptionMonths->sum(
            static fn (SubscriptionMonth $month): float => (float) ($month->subscription?->monthly_cost ?? 0)
        );
    }

    private function calculateOwedTotalForRange(Carbon $startDate, Carbon $endDate): float
    {
        return (float) Invoice::query()
            ->where('status', '!=', 'paid')
            ->whereDate('due_date', '<', today())
            ->whereBetween('due_date', [$startDate->toDateString(), $endDate->toDateString()])
            ->sum('total');
    }

    private function addCostToWeeklyBuckets(
        array &$weeks,
        Carbon $startOfYear,
        Carbon $endOfYear,
        Cost $cost,
        bool $hasRecurringColumns
    ): void {
        if (! $cost->incurred_on) {
            return;
        }

        $incurredOn = Carbon::parse($cost->incurred_on)->startOfDay();
        $amount = (float) $cost->amount;
        $frequency = $hasRecurringColumns ? (string) ($cost->recurring_frequency ?? '') : '';
        $isRecurring = $hasRecurringColumns
            && (bool) ($cost->is_recurring ?? false)
            && in_array($frequency, ['monthly', 'annual'], true);

        if (! $isRecurring) {
            $bucketKey = $this->resolveWeekBucketKey($startOfYear, $endOfYear, $incurredOn);
            if ($bucketKey) {
                $weeks[$bucketKey]['costs'] += $amount;
            }

            return;
        }

        $occurrence = $incurredOn->copy();
        $guard = 0;

        while ($occurrence->lte($endOfYear) && $guard < 5000) {
            if ($occurrence->gte($startOfYear)) {
                $bucketKey = $this->resolveWeekBucketKey($startOfYear, $endOfYear, $occurrence);
                if ($bucketKey) {
                    $weeks[$bucketKey]['costs'] += $amount;
                }
            }

            $occurrence = $this->nextRecurringDate($occurrence, $frequency);
            $guard++;
        }
    }

    private function calculateCostAmountForRange(
        Cost $cost,
        Carbon $startDate,
        Carbon $endDate,
        bool $hasRecurringColumns
    ): float {
        if (! $cost->incurred_on) {
            return 0.0;
        }

        $incurredOn = Carbon::parse($cost->incurred_on)->startOfDay();
        $amount = (float) $cost->amount;
        $frequency = $hasRecurringColumns ? (string) ($cost->recurring_frequency ?? '') : '';
        $isRecurring = $hasRecurringColumns
            && (bool) ($cost->is_recurring ?? false)
            && in_array($frequency, ['monthly', 'annual'], true);

        if (! $isRecurring) {
            return $incurredOn->between($startDate->copy()->startOfDay(), $endDate->copy()->endOfDay())
                ? $amount
                : 0.0;
        }

        $total = 0.0;
        $occurrence = $incurredOn->copy();
        $guard = 0;

        while ($occurrence->lte($endDate) && $guard < 5000) {
            if ($occurrence->gte($startDate)) {
                $total += $amount;
            }

            $occurrence = $this->nextRecurringDate($occurrence, $frequency);
            $guard++;
        }

        return $total;
    }

    private function nextRecurringDate(Carbon $date, string $frequency): Carbon
    {
        return $frequency === 'annual'
            ? $date->copy()->addYearNoOverflow()->startOfDay()
            : $date->copy()->addMonthNoOverflow()->startOfDay();
    }
}
