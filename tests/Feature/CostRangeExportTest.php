<?php

namespace Tests\Feature;

use App\Models\Cost;
use App\Models\Role;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Storage;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class CostRangeExportTest extends TestCase
{
    use RefreshDatabase;

    protected function tearDown(): void
    {
        Carbon::setTestNow();
        parent::tearDown();
    }

    private function actingAsAdmin(): void
    {
        $admin = User::factory()->create();
        $role = Role::query()->firstOrCreate(['slug' => 'admin'], ['name' => 'Admin']);
        $admin->roles()->attach($role);
        Sanctum::actingAs($admin);
    }

    private function seedCosts(): void
    {
        Carbon::setTestNow('2026-12-15 10:00:00');
        $this->actingAsAdmin();

        Cost::create(['description' => 'Before range', 'amount' => 99, 'incurred_on' => '2026-09-30', 'is_recurring' => false]);
        Cost::create(['description' => 'Printer ink', 'amount' => 25.5, 'incurred_on' => '2026-10-10', 'is_recurring' => false]);
        Cost::create(['description' => '=SUM(A1)', 'amount' => 4.5, 'incurred_on' => '2026-11-20', 'is_recurring' => false, 'notes' => 'Has, a comma']);

        $this->postJson('/api/recurring-costs', [
            'description' => 'Hosting', 'amount' => 10, 'starts_on' => '2026-09-05', 'frequency' => 'monthly',
        ])->assertCreated();
    }

    public function test_range_returns_one_off_and_recurring_costs_between_dates(): void
    {
        $this->seedCosts();

        $response = $this->getJson('/api/costs/range?from=2026-10-01&to=2026-11-30')->assertOk();

        $response->assertJsonPath('count', 4)
            ->assertJsonPath('one_off_total', 30)
            ->assertJsonPath('recurring_total', 20)
            ->assertJsonPath('total', 50);
        $this->assertNotContains('Before range', collect($response->json('entries'))->pluck('description'));
    }

    public function test_export_downloads_csv_with_totals(): void
    {
        $this->seedCosts();

        $response = $this->get('/api/costs/export?from=2026-10-01&to=2026-11-30')->assertOk();
        $this->assertStringContainsString('text/csv', $response->headers->get('Content-Type'));
        $this->assertStringContainsString('webstamp-costs-2026-10-01-to-2026-11-30.csv', $response->headers->get('Content-Disposition'));

        $csv = $response->streamedContent();
        $this->assertStringContainsString('Date,Description,Type,"Amount (GBP)",Notes,Receipt', $csv);
        $this->assertStringContainsString('10/10/2026,"Printer ink",One-off,25.50,,No', $csv);
        $this->assertStringContainsString("'=SUM(A1)", $csv);
        $this->assertStringContainsString('"Has, a comma"', $csv);
        $this->assertStringContainsString(',Total,,50.00', $csv);
        $this->assertStringNotContainsString('Before range', $csv);
    }

    public function test_uploaded_receipt_downloads_with_original_filename(): void
    {
        Storage::fake('private');
        $this->actingAsAdmin();

        $costId = $this->post('/api/costs', [
            'description' => 'Christmas decorations', 'amount' => 12, 'incurred_on' => '2026-12-11',
            'receipt' => UploadedFile::fake()->image('IMG_0771.jpg', 800, 600),
        ], ['Accept' => 'application/json'])->assertCreated()->json('data.id');

        $response = $this->get("/api/costs/{$costId}/receipt")->assertOk();
        $this->assertStringContainsString('IMG_0771.jpg', $response->headers->get('Content-Disposition'));

        $this->get("/api/costs/cost-{$costId}/receipt")->assertNotFound();
    }

    public function test_range_rejects_to_date_before_from_date(): void
    {
        $this->actingAsAdmin();

        $this->getJson('/api/costs/range?from=2026-11-01&to=2026-10-01')->assertUnprocessable()->assertJsonValidationErrors('to');
    }
}
