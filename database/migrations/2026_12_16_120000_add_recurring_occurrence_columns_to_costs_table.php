<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/*
 * Each month of a recurring cost schedule is now stored as its own cost row, so a single
 * month's price can be edited like a one-off cost. These columns link a row back to the
 * schedule and the occurrence date it was generated for.
 */
return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasTable('costs') || Schema::hasColumn('costs', 'recurring_cost_id')) {
            return;
        }

        Schema::table('costs', function (Blueprint $table): void {
            $table->foreignId('recurring_cost_id')->nullable()->after('recurring_frequency')
                ->constrained('recurring_costs')->nullOnDelete();
            $table->date('recurring_occurrence_on')->nullable()->after('recurring_cost_id');
            $table->boolean('manually_edited')->default(false)->after('recurring_occurrence_on');
            $table->unique(['recurring_cost_id', 'recurring_occurrence_on'], 'costs_recurring_occurrence_unique');
        });
    }

    public function down(): void
    {
        if (! Schema::hasTable('costs') || ! Schema::hasColumn('costs', 'recurring_cost_id')) {
            return;
        }

        Schema::table('costs', function (Blueprint $table): void {
            $table->dropUnique('costs_recurring_occurrence_unique');
            $table->dropConstrainedForeignId('recurring_cost_id');
            $table->dropColumn(['recurring_occurrence_on', 'manually_edited']);
        });
    }
};
