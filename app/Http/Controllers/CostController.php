<?php

namespace App\Http\Controllers;

use App\Http\Resources\CostResource;
use App\Models\Cost;
use App\Models\StoredFile;
use App\Services\Costs\RecurringCostService;
use Carbon\Carbon;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;

class CostController extends Controller
{
    public function months(RecurringCostService $costs)
    {
        $now = now();
        $start = Carbon::create($now->month < 3 ? $now->year - 1 : $now->year, 3, 1)->startOfMonth();
        $cursor = $start->copy();
        $months = [];
        while ($cursor->lte($now->copy()->startOfMonth())) {
            $entries = $costs->entriesForMonth($cursor);
            $months[] = ['month' => $cursor->format('Y-m'), 'label' => $cursor->format('F Y'), 'total' => round(collect($entries)->sum('amount'), 2)];
            $cursor->addMonthNoOverflow();
        }

        return response()->json(['selected_month' => $now->format('Y-m'), 'months' => $months]);
    }

    public function monthly(Request $request, RecurringCostService $costs)
    {
        $validated = $request->validate(['month' => ['required', 'date_format:Y-m']]);
        $month = Carbon::createFromFormat('Y-m', $validated['month'])->startOfMonth();
        $entries = $costs->entriesForMonth($month);

        return response()->json([
            'month' => $month->format('Y-m'), 'label' => $month->format('F Y'), 'entries' => $entries,
            'one_off_total' => round(collect($entries)->where('entry_type', 'one_off')->sum('amount'), 2),
            'recurring_total' => round(collect($entries)->where('entry_type', 'recurring')->sum('amount'), 2),
            'total' => round(collect($entries)->sum('amount'), 2),
        ]);
    }

    public function range(Request $request, RecurringCostService $costs)
    {
        [$from, $to] = $this->validatedRange($request);
        $entries = collect($costs->entriesForRange($from, $to));

        return response()->json([
            'from' => $from->toDateString(),
            'to' => $to->toDateString(),
            'entries' => $entries->values()->all(),
            'count' => $entries->count(),
            'one_off_total' => round($entries->where('entry_type', 'one_off')->sum('amount'), 2),
            'recurring_total' => round($entries->where('entry_type', 'recurring')->sum('amount'), 2),
            'total' => round($entries->sum('amount'), 2),
        ]);
    }

    public function export(Request $request, RecurringCostService $costs)
    {
        [$from, $to] = $this->validatedRange($request);
        $entries = collect($costs->entriesForRange($from, $to));
        $filename = sprintf('webstamp-costs-%s-to-%s.csv', $from->toDateString(), $to->toDateString());

        return response()->streamDownload(function () use ($entries, $from, $to) {
            $out = fopen('php://output', 'w');
            fwrite($out, "\xEF\xBB\xBF"); // UTF-8 BOM so Excel reads £ and accents correctly
            fputcsv($out, ['Costs from '.$from->format('d/m/Y').' to '.$to->format('d/m/Y')]);
            fputcsv($out, []);
            fputcsv($out, ['Date', 'Description', 'Type', 'Amount (GBP)', 'Notes', 'Receipt']);
            foreach ($entries as $entry) {
                fputcsv($out, [
                    Carbon::parse($entry['incurred_on'])->format('d/m/Y'),
                    $this->csvSafe($entry['description']),
                    $entry['entry_type'] === 'recurring' ? 'Recurring' : 'One-off',
                    number_format((float) $entry['amount'], 2, '.', ''),
                    $this->csvSafe($entry['notes']),
                    $entry['receipt_file_id'] ? 'Yes' : 'No',
                ]);
            }
            fputcsv($out, []);
            fputcsv($out, ['', 'One-off total', '', number_format($entries->where('entry_type', 'one_off')->sum('amount'), 2, '.', '')]);
            fputcsv($out, ['', 'Recurring total', '', number_format($entries->where('entry_type', 'recurring')->sum('amount'), 2, '.', '')]);
            fputcsv($out, ['', 'Total', '', number_format($entries->sum('amount'), 2, '.', '')]);
            fclose($out);
        }, $filename, ['Content-Type' => 'text/csv; charset=UTF-8']);
    }

    /** @return array{0: Carbon, 1: Carbon} */
    private function validatedRange(Request $request): array
    {
        $validated = $request->validate([
            'from' => ['required', 'date_format:Y-m-d'],
            'to' => ['required', 'date_format:Y-m-d', 'after_or_equal:from'],
        ]);
        $from = Carbon::createFromFormat('Y-m-d', $validated['from'])->startOfDay();
        $to = Carbon::createFromFormat('Y-m-d', $validated['to'])->endOfDay();

        if ($from->diffInDays($to) > 3660) {
            throw ValidationException::withMessages(['to' => ['Please choose a range of 10 years or less.']]);
        }

        return [$from, $to];
    }

    // Stop spreadsheet apps treating text that starts with = + - @ as a formula.
    private function csvSafe(?string $value): string
    {
        $value = (string) $value;

        return $value !== '' && in_array($value[0], ['=', '+', '-', '@', "\t", "\r"], true) ? "'".$value : $value;
    }

    public function index(Request $request)
    {
        $this->ensureCostsTableExists();

        $query = Cost::query()
            ->with('receiptFile')
            ->orderByDesc('incurred_on')
            ->latest();

        $perPage = $request->integer('per_page', 15);

        return CostResource::collection(
            $query->paginate($perPage)
        );
    }

    public function store(Request $request)
    {
        $this->ensureCostsTableExists();

        $validated = $request->validate([
            'description' => ['required', 'string'],
            'amount' => ['required', 'numeric', 'min:0'],
            'incurred_on' => ['required', 'date'],
            'is_recurring' => ['nullable', 'boolean'],
            'recurring_frequency' => ['nullable', Rule::in(['monthly', 'annual'])],
            'notes' => ['nullable', 'string'],
            'receipt' => ['nullable', 'file', 'mimes:png,jpg,jpeg,webp,pdf', 'max:5120'],
        ]);

        $isRecurring = (bool) ($validated['is_recurring'] ?? false);
        $recurringFrequency = $isRecurring ? ($validated['recurring_frequency'] ?? null) : null;

        if ($isRecurring && ! $recurringFrequency) {
            throw ValidationException::withMessages([
                'recurring_frequency' => ['Recurring frequency is required when recurring is enabled.'],
            ]);
        }

        $receiptFileId = $this->storeReceipt($request);

        $cost = Cost::create([
            'description' => $validated['description'],
            'amount' => $validated['amount'],
            'incurred_on' => $validated['incurred_on'],
            'is_recurring' => $isRecurring,
            'recurring_frequency' => $recurringFrequency,
            'notes' => $validated['notes'] ?? null,
            'receipt_file_id' => $receiptFileId,
            'created_by_user_id' => $request->user()?->id,
        ]);

        if ($receiptFileId) {
            StoredFile::query()->whereKey($receiptFileId)->update([
                'owner_id' => $cost->id,
            ]);
        }

        return new CostResource($cost->load('receiptFile'));
    }

    public function show(Cost $cost)
    {
        $this->ensureCostsTableExists();

        return new CostResource($cost->load('receiptFile'));
    }

    public function update(Request $request, Cost $cost)
    {
        $this->ensureCostsTableExists();

        $validated = $request->validate([
            'description' => ['sometimes', 'string'],
            'amount' => ['sometimes', 'numeric', 'min:0'],
            'incurred_on' => ['sometimes', 'date'],
            'is_recurring' => ['sometimes', 'boolean'],
            'recurring_frequency' => ['nullable', Rule::in(['monthly', 'annual'])],
            'notes' => ['nullable', 'string'],
            'receipt' => ['nullable', 'file', 'mimes:png,jpg,jpeg,webp,pdf', 'max:5120'],
        ]);

        $receiptFileId = $this->storeReceipt($request);
        if ($receiptFileId) {
            if ($cost->receiptFile) {
                Storage::disk($cost->receiptFile->disk)->delete($cost->receiptFile->path);
                $cost->receiptFile->delete();
            }
            $validated['receipt_file_id'] = $receiptFileId;
        }

        if (array_key_exists('is_recurring', $validated)) {
            $isRecurring = (bool) $validated['is_recurring'];
            if (! $isRecurring) {
                $validated['recurring_frequency'] = null;
            } else {
                $effectiveFrequency = $validated['recurring_frequency'] ?? $cost->recurring_frequency;
                if (! $effectiveFrequency) {
                    throw ValidationException::withMessages([
                        'recurring_frequency' => ['Recurring frequency is required when recurring is enabled.'],
                    ]);
                }
                $validated['recurring_frequency'] = $effectiveFrequency;
            }
        } elseif (array_key_exists('recurring_frequency', $validated)) {
            if ($cost->is_recurring) {
                if (! $validated['recurring_frequency']) {
                    throw ValidationException::withMessages([
                        'recurring_frequency' => ['Recurring frequency is required when recurring is enabled.'],
                    ]);
                }
            } else {
                $validated['recurring_frequency'] = null;
            }
        }

        // A month generated from a recurring schedule that is edited by hand keeps its own
        // values, so later schedule changes no longer overwrite it.
        if ($cost->recurring_cost_id && array_intersect(array_keys($validated), ['description', 'amount', 'incurred_on', 'notes', 'receipt_file_id'])) {
            $validated['manually_edited'] = true;
        }

        $cost->update($validated);

        if ($receiptFileId) {
            StoredFile::query()->whereKey($receiptFileId)->update([
                'owner_id' => $cost->id,
            ]);
        }

        return new CostResource($cost->load('receiptFile'));
    }

    public function destroy(Cost $cost)
    {
        $this->ensureCostsTableExists();

        $cost->delete();

        return response()->json(['message' => 'Cost deleted.']);
    }

    public function downloadReceipt(Cost $cost)
    {
        $this->ensureCostsTableExists();

        $cost->loadMissing('receiptFile');

        if (! $cost->receiptFile) {
            abort(404, 'Receipt not found.');
        }

        return Storage::disk($cost->receiptFile->disk)->download(
            $cost->receiptFile->path,
            $cost->receiptFile->original_name
        );
    }

    private function storeReceipt(Request $request): ?int
    {
        if (! $request->hasFile('receipt')) {
            return null;
        }

        $file = $request->file('receipt');
        if (! $file) {
            return null;
        }

        $extension = strtolower($file->getClientOriginalExtension() ?: 'png');
        $name = 'receipt-'.Str::uuid()->toString().'.'.$extension;
        $path = "receipts/{$name}";
        $disk = 'private';

        $contents = file_get_contents($file->getRealPath());
        if ($contents === false) {
            abort(422, 'Unable to read receipt file.');
        }

        Storage::disk($disk)->put($path, $contents);

        $storedFile = StoredFile::create([
            'disk' => $disk,
            'path' => $path,
            'original_name' => $file->getClientOriginalName() ?: $name,
            'mime_type' => $file->getClientMimeType(),
            'size' => $file->getSize(),
            'category' => 'receipt',
            'checksum' => hash('sha256', $contents),
            'is_private' => true,
            'uploaded_by_user_id' => $request->user()?->id,
            'owner_type' => Cost::class,
            'owner_id' => null,
        ]);

        return $storedFile->id;
    }

    private function ensureCostsTableExists(): void
    {
        if (Schema::hasTable('costs')) {
            $this->ensureRecurringColumnsExist();

            return;
        }

        $hasFilesTable = Schema::hasTable('files');
        $hasUsersTable = Schema::hasTable('users');

        Schema::create('costs', function (Blueprint $table) use ($hasFilesTable, $hasUsersTable): void {
            $table->id();
            $table->text('description');
            $table->decimal('amount', 12, 2);
            $table->date('incurred_on');
            $table->boolean('is_recurring')->default(false);
            $table->string('recurring_frequency', 20)->nullable();
            $table->text('notes')->nullable();

            if ($hasFilesTable) {
                $table->foreignId('receipt_file_id')->nullable()->constrained('files')->nullOnDelete();
            } else {
                $table->unsignedBigInteger('receipt_file_id')->nullable();
            }

            if ($hasUsersTable) {
                $table->foreignId('created_by_user_id')->nullable()->constrained('users')->nullOnDelete();
            } else {
                $table->unsignedBigInteger('created_by_user_id')->nullable();
            }

            $table->timestamps();
            $table->softDeletes();
        });

        $this->ensureRecurringColumnsExist();
    }

    private function ensureRecurringColumnsExist(): void
    {
        if (! Schema::hasTable('costs')) {
            return;
        }

        $missingIsRecurring = ! Schema::hasColumn('costs', 'is_recurring');
        $missingRecurringFrequency = ! Schema::hasColumn('costs', 'recurring_frequency');

        if (! $missingIsRecurring && ! $missingRecurringFrequency) {
            return;
        }

        Schema::table('costs', function (Blueprint $table) use ($missingIsRecurring, $missingRecurringFrequency): void {
            if ($missingIsRecurring) {
                $table->boolean('is_recurring')->default(false)->after('incurred_on');
            }
            if ($missingRecurringFrequency) {
                $table->string('recurring_frequency', 20)->nullable()->after('is_recurring');
            }
        });
    }
}
