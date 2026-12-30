<?php

namespace Tests\Feature;

use App\Models\Customer;
use App\Models\Role;
use App\Models\User;
use App\Models\Website;
use App\Services\Analytics\GoogleServiceAccountToken;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\Client\Request as HttpRequest;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Http;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class SeoReportPullDataTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        Carbon::setTestNow('2026-12-31 09:00:00'); // The 31st: month arithmetic must not spill over.
        config(['analytics.driver' => 'google']);
        $this->mock(GoogleServiceAccountToken::class, fn ($mock) => $mock->shouldReceive('accessToken')->andReturn('token'));
    }

    protected function tearDown(): void
    {
        Carbon::setTestNow();
        parent::tearDown();
    }

    public function test_only_websites_linked_to_analytics_are_offered(): void
    {
        $this->actingAsRole('staff');
        $linked = $this->website();
        $this->website(['name' => 'Off', 'google_analytics_enabled' => false]);
        $this->website(['name' => 'None', 'google_analytics_property_id' => null]);

        $this->getJson('/api/seo-reports/analytics-websites')
            ->assertOk()
            ->assertJsonCount(1, 'data')
            ->assertJsonPath('data.0.id', $linked->id)
            ->assertJsonPath('data.0.domain', 'example.co.uk');
    }

    public function test_it_fills_the_report_fields_with_organic_search_figures(): void
    {
        $this->actingAsRole('staff');
        $this->fakeGoogle(Http::response(['reports' => [
            $this->report([[[], [321, 9000, 14.26]]]),
            $this->report([[[], [280, 8000, 17.3]]]),
        ]]));

        $response = $this->pull($this->website(), '2026-11')->assertOk();

        $fields = $response->json('data.fields');
        $this->assertSame(['current' => 400, 'previous' => 300], $fields['metrics']['sessions']);
        $this->assertSame(['current' => 12, 'previous' => 0], $fields['metrics']['enquiries']);
        $this->assertSame(['current' => 321, 'previous' => 280], $fields['metrics']['clicks']);
        $this->assertSame(['current' => 9000, 'previous' => 8000], $fields['metrics']['impressions']);
        $this->assertSame(['current' => 14.3, 'previous' => 17.3], $fields['metrics']['avg_position']);
        // Dec 2025 to Sep 2026: tracking began in July, and August had no organic visits.
        $this->assertSame([null, null, null, null, null, null, null, 200, 0, 250], $fields['traffic_history']);
        $this->assertSame([
            ['path' => '/', 'sessions' => 220, 'previous' => 180],
            ['path' => '/new-page', 'sessions' => 90, 'previous' => null],
        ], $fields['landing_pages']);
        $this->assertStringContainsString('from July 2026', implode(' ', $response->json('data.notes')));

        Http::assertSent(fn (HttpRequest $request): bool => ($request['requests'][0]['dateRanges'][0] ?? null) === ['startDate' => '2025-12-01', 'endDate' => '2026-11-30']
            && $request['requests'][1]['dateRanges'][0] === ['startDate' => '2026-11-01', 'endDate' => '2026-11-30']
            && $request['requests'][2]['dateRanges'][0] === ['startDate' => '2026-10-01', 'endDate' => '2026-10-31']);
    }

    public function test_a_property_without_search_console_still_fills_the_traffic_figures(): void
    {
        $this->actingAsRole('staff');
        $this->fakeGoogle(Http::response(['error' => ['message' => 'Not linked']], 400));

        $response = $this->pull($this->website(), '2026-11')
            ->assertOk()
            ->assertJsonPath('data.fields.metrics.sessions.current', 400)
            ->assertJsonPath('data.fields.metrics.clicks.current', null);

        $this->assertStringContainsString('Google said: "Not linked"', implode(' ', $response->json('data.notes')));
    }

    public function test_search_console_figures_are_added_up_by_country_when_plain_totals_are_refused(): void
    {
        $this->actingAsRole('staff');
        $this->fakeGoogle(
            Http::response(['error' => ['message' => 'Incompatible']], 400),
            Http::response(['reports' => [
                $this->report([[['United Kingdom'], [30, 900, 10]], [['Ireland'], [2, 100, 20]]]),
                $this->report([[['United Kingdom'], [20, 500, 12]]]),
            ]]),
        );

        $metrics = $this->pull($this->website(), '2026-11')->assertOk()->json('data.fields.metrics');

        $this->assertSame(['current' => 32, 'previous' => 20], $metrics['clicks']);
        $this->assertSame(['current' => 1000, 'previous' => 500], $metrics['impressions']);
        $this->assertEquals(['current' => 11, 'previous' => 12], $metrics['avg_position']); // Weighted by impressions.
        Http::assertSent(fn (HttpRequest $request): bool => ($request['requests'][0]['dimensions'] ?? null) === [['name' => 'country']]);
    }

    public function test_an_empty_search_console_answer_is_not_reported_as_a_missing_link(): void
    {
        $this->actingAsRole('staff');
        $this->fakeGoogle(Http::response(['reports' => [['rowCount' => 0], ['rowCount' => 0]]]));

        $notes = implode(' ', $this->pull($this->website(), '2026-11')->assertOk()->json('data.notes'));

        $this->assertStringContainsString('returned no search clicks', $notes);
    }

    public function test_an_unfinished_month_stops_at_yesterday_and_says_so(): void
    {
        $this->actingAsRole('staff');
        config(['analytics.driver' => 'mock']);

        $notes = implode(' ', $this->pull($this->website(), '2026-12')->assertOk()->json('data.notes'));

        $this->assertStringContainsString('up to 30 December', $notes);
        $this->assertStringContainsString('sample figures', $notes);
    }

    public function test_problems_are_explained(): void
    {
        $this->actingAsRole('staff');
        $website = $this->website();

        $this->pull($website, '2027-01')->assertStatus(422)->assertJsonPath('message', 'There is no data for January 2027 yet.');
        $this->pull($this->website(['google_analytics_enabled' => false]), '2026-11')->assertStatus(422);

        Http::fake(['*' => Http::response(['error' => ['message' => 'Denied']], 403)]);
        $this->pull($website, '2026-11')->assertStatus(502);
    }

    public function test_customers_cannot_pull_data(): void
    {
        $this->actingAsRole('customer');

        $this->getJson('/api/seo-reports/analytics-websites')->assertForbidden();
        $this->pull($this->website(), '2026-11')->assertForbidden();
    }

    private function pull(Website $website, string $month)
    {
        return $this->getJson("/api/seo-reports/analytics-data?website_id={$website->id}&month={$month}");
    }

    private function fakeGoogle($searchConsoleResponse, $nextResponse = null): void
    {
        Http::fake(['analyticsdata.googleapis.com/*' => Http::sequence()
            ->push(['reports' => [
                $this->report([
                    [['202607', 'Organic Search'], [200, 0]],
                    [['202608', 'Direct'], [50, 0]],
                    [['202609', 'Organic Search'], [250, 0]],
                    [['202610', 'Organic Search'], [300, 0]],
                    [['202611', 'Organic Search'], [400, 12]],
                    [['202611', 'Direct'], [100, 5]],
                ]),
                $this->report([[['(not set)'], [500]], [['/'], [220]], [['/new-page'], [90]]]),
                $this->report([[['/'], [180]]]),
            ]])
            ->pushResponse($searchConsoleResponse)
            ->whenEmpty($nextResponse ?? $searchConsoleResponse)]);
    }

    /** @param  list<array{0: list<string>, 1: list<int|float>}>  $rows */
    private function report(array $rows): array
    {
        $wrap = fn (array $values): array => array_map(fn ($value): array => ['value' => (string) $value], $values);

        return ['rows' => array_map(fn (array $row): array => ['dimensionValues' => $wrap($row[0]), 'metricValues' => $wrap($row[1])], $rows)];
    }

    private function website(array $extra = []): Website
    {
        $customer = Customer::query()->create(['name' => 'Customer', 'email' => 'a@example.co.uk', 'billing_address' => '1 Test Road']);

        return Website::create([...[
            'customer_id' => $customer->id,
            'name' => 'Example',
            'domain' => 'example.co.uk',
            'login_url' => 'https://example.co.uk',
            'google_analytics_property_id' => '123456789',
            'google_analytics_enabled' => true,
        ], ...$extra]);
    }

    private function actingAsRole(string $slug): void
    {
        $user = User::factory()->create();
        $user->roles()->attach(Role::query()->firstOrCreate(['slug' => $slug], ['name' => ucfirst($slug)]));
        Sanctum::actingAs($user);
    }
}
