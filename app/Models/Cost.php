<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;

class Cost extends Model
{
    use HasFactory;
    use SoftDeletes;

    /**
     * @var list<string>
     */
    protected $fillable = [
        'description',
        'amount',
        'incurred_on',
        'is_recurring',
        'recurring_frequency',
        'notes',
        'receipt_file_id',
        'created_by_user_id',
        'recurring_cost_id',
        'recurring_occurrence_on',
        'manually_edited',
    ];

    protected $casts = [
        'incurred_on' => 'date',
        'is_recurring' => 'boolean',
        'recurring_occurrence_on' => 'date',
        'manually_edited' => 'boolean',
    ];

    public function receiptFile(): BelongsTo
    {
        return $this->belongsTo(StoredFile::class, 'receipt_file_id');
    }

    public function recurringCost(): BelongsTo
    {
        return $this->belongsTo(RecurringCost::class);
    }

    public function createdBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by_user_id');
    }
}
