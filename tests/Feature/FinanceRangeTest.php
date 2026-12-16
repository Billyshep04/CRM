<?php

namespace Tests\Feature;

use App\Models\Cost;
use App\Models\Customer;
use App\Models\Invoice;
use App\Models\Role;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Carbon;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class FinanceRangeTest extends TestCase
{
    use RefreshDatabase;

    protected function tearDown(): void
    {
        Carbon::setTestNow();
        parent::tearDown();
    }

    private function actingAsRole(string $slug): void
    {
        $user = User::factory()->create();
        $role = Role::query()->firstOrCreate(['slug' => $slug], ['name' => ucfirst($slug)]);
        $user->roles()->attach($role);
        Sanctum::actingAs($user);
    }

    private function invoice(Customer $customer, string $number, string $status, float $total, ?string $paidAt, string $dueDate): Invoice
    {
        return Invoice::query()->create([
            'customer_id' => $customer->id, 'invoice_number' => $number, 'issue_date' => $dueDate, 'due_date' => $dueDate,
            'status' => $status, 'subtotal' => $total, 'tax_amount' => 0, 'total' => $total, 'paid_at' => $paidAt,
        ]);
    }

    private function seedFinance(): void
    {
        Carbon::setTestNow('2026-12-16 10:00:00');
        $this->actingAsRole('admin');
        $customer = Customer::query()->create(['name' => 'Acme Roofing', 'email' => 'acme@example.test', 'billing_address' => '1 Street']);

        $this->invoice($customer, 'INV-OCT', 'paid', 500, '2026-10-20 12:00:00', '2026-10-30');
        $this->invoice($customer, 'INV-NOV', 'paid', 300, '2026-11-05 12:00:00', '2026-11-15');
        $this->invoice($customer, 'INV-OUTSIDE', 'paid', 999, '2026-12-02 12:00:00', '2026-12-10');
        $this->invoice($customer, 'INV-LATE', 'sent', 120, null, '2026-11-20');

        Cost::create(['description' => 'Laptop stand', 'amount' => 40, 'incurred_on' => '2026-10-03', 'is_recurring' => false]);
        Cost::create(['description' => 'Domain renewal', 'amount' => 60, 'incurred_on' => '2026-11-25', 'is_recurring' => false]);
    }

    public function test_finance_range_totals_and_partial_months(): void
    {
        $this->seedFinance();

        $response = $this->getJson('/api/admin/stats/finance-range?from=2026-10-15&to=2026-11-30')->assertOk();

        // The 3 Oct cost falls before the range start, so only the 25 Nov cost counts.
        $response->assertJsonPath('totals.revenue', 800)
            ->assertJsonPath('totals.costs', 60)
            ->assertJsonPath('totals.profit', 740)
            ->assertJsonPath('totals.tax', 148)
            ->assertJsonPath('totals.owed', 120)
            ->assertJsonCount(2, 'months')
            ->assertJsonPath('months.0.from', '2026-10-15')
            ->assertJsonPath('months.0.partial', true)
            ->assertJsonPath('months.1.partial', false)
            ->assertJsonPath('months.1.profit', 240)
            ->assertJsonCount(2, 'invoices_paid')
            ->assertJsonPath('invoices_paid.0.customer', 'Acme Roofing')
            ->assertJsonPath('invoices_owed.0.invoice_number', 'INV-LATE');
    }

    public function test_finance_export_includes_details_for_chosen_metric(): void
    {
        $this->seedFinance();

        $response = $this->get('/api/admin/stats/finance-range/export?from=2026-10-01&to=2026-11-30&metric=profit')->assertOk();
        $this->assertStringContainsString('webstamp-finance-profit-2026-10-01-to-2026-11-30.csv', $response->headers->get('Content-Disposition'));
        $csv = $response->streamedContent();
        $this->assertStringContainsString('Profit,700.00', $csv);
        $this->assertStringContainsString('"October 2026",01/10/2026,31/10/2026,500.00,40.00,460.00,92.00,0.00', $csv);
        $this->assertStringContainsString('INV-NOV', $csv);
        $this->assertStringContainsString('"Laptop stand"', $csv);
        $this->assertStringNotContainsString('INV-OUTSIDE', $csv);

        $owed = $this->get('/api/admin/stats/finance-range/export?from=2026-10-01&to=2026-11-30&metric=owed')->streamedContent();
        $this->assertStringContainsString('INV-LATE', $owed);
        $this->assertStringNotContainsString('Laptop stand', $owed);
    }

    public function test_staff_who_are_not_admin_cannot_see_finance_range(): void
    {
        $this->actingAsRole('customer');

        $this->getJson('/api/admin/stats/finance-range?from=2026-10-01&to=2026-11-30')->assertForbidden();
    }
}
