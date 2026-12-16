<?php

namespace Tests\Feature;

use App\Models\Cost;
use App\Models\Role;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Carbon;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class RecurringCostMonthlyEditTest extends TestCase
{
    use RefreshDatabase;

    protected function tearDown(): void
    {
        Carbon::setTestNow();
        parent::tearDown();
    }

    private function createSchedule(): int
    {
        Carbon::setTestNow('2026-12-16 10:00:00');
        $admin = User::factory()->create();
        $admin->roles()->attach(Role::query()->firstOrCreate(['slug' => 'admin'], ['name' => 'Admin']));
        Sanctum::actingAs($admin);

        return $this->postJson('/api/recurring-costs', [
            'description' => 'Apple Creator Studio', 'amount' => 12.99, 'starts_on' => '2026-10-27', 'frequency' => 'monthly',
        ])->assertCreated()->json('data.id');
    }

    private function monthEntry(string $month): array
    {
        return $this->getJson("/api/costs/monthly?month={$month}")->assertOk()->json('entries.0');
    }

    public function test_each_recurring_month_is_an_editable_cost(): void
    {
        $this->createSchedule();

        $december = $this->monthEntry('2026-12');
        $this->assertNotNull($december['cost_id']);
        $this->assertTrue($december['editable']);
        $this->assertSame('recurring', $december['entry_type']);
        $this->assertSame('2026-12-27', $december['incurred_on']);

        $this->putJson("/api/costs/{$december['cost_id']}", [
            'description' => 'Apple Creator Studio', 'amount' => 14.50, 'incurred_on' => '2026-12-27', 'is_recurring' => 0,
        ])->assertOk();

        $this->getJson('/api/costs/monthly?month=2026-12')->assertJsonPath('total', 14.5)->assertJsonPath('recurring_total', 14.5);
        $this->getJson('/api/costs/monthly?month=2026-11')->assertJsonPath('total', 12.99);
        $this->assertTrue(Cost::query()->find($december['cost_id'])->manually_edited);
    }

    public function test_months_are_not_counted_twice_and_future_months_are_projected(): void
    {
        $this->createSchedule();
        $this->getJson('/api/costs/monthly?month=2026-12')->assertOk();
        $this->getJson('/api/costs/monthly?month=2026-12')->assertOk();

        $this->assertSame(3, Cost::query()->whereNotNull('recurring_cost_id')->count());

        // Oct, Nov, Dec saved + Jan projected from the schedule.
        $this->getJson('/api/costs/range?from=2026-10-01&to=2027-01-31')->assertOk()
            ->assertJsonPath('count', 4)
            ->assertJsonPath('recurring_total', 51.96)
            ->assertJsonPath('entries.3.editable', false);
        $this->getJson('/api/admin/stats/finance-range?from=2026-10-01&to=2027-01-31')->assertOk()
            ->assertJsonPath('totals.costs', 51.96);
    }

    public function test_schedule_price_change_updates_unedited_months_only(): void
    {
        $id = $this->createSchedule();
        $december = $this->monthEntry('2026-12');
        $november = $this->monthEntry('2026-11');

        // Edit November by hand, then change the schedule price from December.
        $this->putJson("/api/costs/{$november['cost_id']}", [
            'description' => 'Apple Creator Studio', 'amount' => 11.00, 'incurred_on' => '2026-11-27', 'is_recurring' => 0,
        ])->assertOk();
        $this->putJson("/api/recurring-costs/{$id}", [
            'description' => 'Apple Creator Studio', 'amount' => 20, 'effective_from' => '2026-12-01',
        ])->assertOk();

        $this->assertEquals(20, Cost::query()->find($december['cost_id'])->amount);
        $this->assertEquals(11, Cost::query()->find($november['cost_id'])->amount);
        $this->getJson('/api/costs/monthly?month=2026-10')->assertJsonPath('total', 12.99);
    }

    public function test_deleted_month_stays_deleted_and_deleting_schedule_removes_all_months(): void
    {
        $id = $this->createSchedule();
        $december = $this->monthEntry('2026-12');

        $this->deleteJson("/api/costs/{$december['cost_id']}")->assertOk();
        $this->getJson('/api/costs/monthly?month=2026-12')->assertJsonPath('total', 0)->assertJsonCount(0, 'entries');
        $this->getJson('/api/costs/monthly?month=2026-11')->assertJsonPath('total', 12.99);

        $this->deleteJson("/api/recurring-costs/{$id}/permanent")->assertOk();
        $this->getJson('/api/costs/monthly?month=2026-11')->assertJsonPath('total', 0);
        $this->getJson('/api/costs/range?from=2026-10-01&to=2027-03-31')->assertJsonPath('total', 0);
    }
}
