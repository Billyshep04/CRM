<?php

namespace Tests\Feature;

use App\Models\Customer;
use App\Models\HostingServer;
use App\Models\Role;
use App\Models\User;
use App\Models\Website;
use App\Models\WebsiteHealthCheck;
use App\Services\Websites\WebsiteIncidentManager;
use App\Services\Websites\WebsiteMonitor;
use Database\Seeders\RolePermissionSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Http;
use Tests\TestCase;

class WebsiteHostingManagementTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void { parent::setUp(); $this->seed(RolePermissionSeeder::class); }

    public function test_portal_customer_only_sees_their_websites_and_visibility_rules(): void
    {
        $portal = $this->user('customer', 'owner@example.com');
        $customer = $this->customer($portal, 'owner@example.com');
        $other = $this->customer(null, 'other@example.com');
        $mine = $this->website($customer, ['portal_visibility' => [...Website::defaultPortalVisibility(), 'technical_details' => false]]);
        $theirs = $this->website($other);
        \App\Models\WebsiteCredential::create(['website_id' => $mine->id, 'type' => 'wordpress_admin', 'username' => 'private-admin', 'secret_encrypted' => 'private-password']);
        WebsiteHealthCheck::create(['website_id' => $mine->id, 'checked_at' => now(), 'uptime_status' => 'online', 'ssl_status' => 'valid', 'wordpress_version' => '6.9', 'overall_status' => 'healthy']);

        $this->actingAs($portal)->getJson('/api/portal/websites')->assertOk()->assertJsonCount(1, 'data')->assertJsonPath('data.0.id', $mine->id)->assertJsonMissing(['wordpress_version' => '6.9'])->assertJsonMissingPath('data.0.wordpress_login');
        $this->actingAs($portal)->getJson("/api/portal/websites/{$mine->id}")->assertOk()->assertJsonPath('data.id', $mine->id)->assertJsonPath('data.availability', 'Online')->assertJsonMissingPath('data.wordpress_login')->assertJsonMissing(['username' => 'private-admin'])->assertJsonMissing(['password' => 'private-password']);
        $this->actingAs($portal)->getJson("/api/portal/websites/{$theirs->id}")->assertNotFound();
    }

    public function test_admin_can_see_all_sites_without_server_secrets(): void
    {
        $admin = $this->user('admin'); $customer = $this->customer();
        $server = HostingServer::create(['name' => 'Server', 'credentials' => ['username' => 'root', 'token' => 'top-secret']]);
        $this->website($customer, ['hosting_server_id' => $server->id, 'agent_token_hash' => hash('sha256', 'agent-secret'), 'agent_token_encrypted' => 'agent-secret']);
        $this->actingAs($admin)->getJson('/api/websites?connection=all')->assertOk()->assertJsonCount(1, 'data')->assertJsonMissing(['token' => 'top-secret'])->assertJsonMissing(['agent_token_hash' => hash('sha256', 'agent-secret')])->assertJsonMissing(['agent_token_encrypted' => 'agent-secret']);
    }

    public function test_main_website_list_contains_all_sites_and_supports_connection_filters(): void
    {
        $admin = $this->user('admin'); $customer = $this->customer();
        $linked = $this->website($customer, ['agent_last_seen_at' => now()]);
        $unlinked = $this->website($customer, ['name' => 'Unlinked', 'domain' => 'unlinked.example.com', 'login_url' => 'https://unlinked.example.com']);

        $this->actingAs($admin)->getJson('/api/websites')->assertOk()->assertJsonCount(2, 'data');
        $this->actingAs($admin)->getJson('/api/websites?connection=linked')->assertOk()->assertJsonCount(1, 'data')->assertJsonPath('data.0.id', $linked->id)->assertJsonPath('data.0.agent_connected', true);
        $this->actingAs($admin)->getJson('/api/websites?connection=unlinked')->assertOk()->assertJsonCount(1, 'data')->assertJsonPath('data.0.id', $unlinked->id)->assertJsonPath('data.0.agent_linked', false);
    }

    public function test_hosting_setup_dismissed_excludes_a_website_from_setup_required_without_hiding_a_real_monitoring_gap(): void
    {
        $admin = $this->user('admin'); $customer = $this->customer();
        // Hosted by us, no hosting account/server linked at all — would
        // normally flag "setup required" (e.g. an addon domain on a shared
        // cPanel account the CRM can never auto-verify).
        $dismissed = $this->website($customer, ['name' => 'Addon Domain Site', 'domain' => 'addon.example.com', 'hosting_enabled' => true, 'hosting_setup_dismissed' => true]);
        $stillNeedsSetup = $this->website($customer, ['name' => 'Genuinely Unlinked', 'domain' => 'unlinked.example.com', 'hosting_enabled' => true]);
        // Dismissing hosting setup must not silence an unrelated, real gap:
        // WordPress monitoring never having connected.
        $dismissedButNeedsMonitoring = $this->website($customer, ['name' => 'Dismissed But No Agent', 'domain' => 'agentless.example.com', 'hosting_enabled' => true, 'hosting_setup_dismissed' => true, 'wordpress_enabled' => true]);

        $this->actingAs($admin)->getJson('/api/websites/summary')->assertOk()->assertJsonPath('data.setup_required', 2);

        $ids = $this->actingAs($admin)->getJson('/api/websites?connection=setup')->assertOk()->json('data.*.id');
        $this->assertContains($stillNeedsSetup->id, $ids);
        $this->assertContains($dismissedButNeedsMonitoring->id, $ids);
        $this->assertNotContains($dismissed->id, $ids);
    }

    public function test_hosting_setup_dismissed_can_be_toggled_via_update(): void
    {
        $admin = $this->user('admin'); $website = $this->website($this->customer(), ['hosting_enabled' => true]);

        $this->actingAs($admin)->putJson("/api/websites/{$website->id}", ['hosting_setup_dismissed' => true])
            ->assertOk()->assertJsonPath('data.hosting_setup_dismissed', true);
        $this->assertTrue($website->fresh()->hosting_setup_dismissed);

        $this->actingAs($admin)->putJson("/api/websites/{$website->id}", ['hosting_setup_dismissed' => false])
            ->assertOk()->assertJsonPath('data.hosting_setup_dismissed', false);
        $this->assertFalse($website->fresh()->hosting_setup_dismissed);
    }

    public function test_admin_can_enable_wordpress_monitoring_when_editing_a_website(): void
    {
        $admin = $this->user('admin');
        $website = $this->website($this->customer(), ['wordpress_enabled' => false]);

        $this->actingAs($admin)->putJson("/api/websites/{$website->id}", [
            'wordpress_enabled' => true,
        ])->assertOk()->assertJsonPath('data.wordpress_enabled', true);

        $this->assertTrue($website->fresh()->wordpress_enabled);
    }

    public function test_marking_a_website_as_externally_hosted_removes_and_blocks_krystal_mapping(): void
    {
        $admin = $this->user('admin');
        $server = HostingServer::create(['name' => 'Krystal', 'credentials' => ['username' => 'reseller', 'token' => 'secret']]);
        $account = \App\Models\HostingAccount::create([
            'hosting_server_id' => $server->id,
            'external_id' => 'piratelures',
            'username' => 'piratelures',
            'primary_domain' => 'piratelures.com',
        ]);
        $website = $this->website($this->customer(), [
            'name' => 'Pirate Lures',
            'domain' => 'piratelures.com',
            'login_url' => 'https://piratelures.com/wp-admin/',
            'hosting_enabled' => true,
            'hosting_server_id' => $server->id,
            'hosting_account_id' => $account->id,
            'cpanel_username' => 'piratelures',
        ]);

        $this->actingAs($admin)->putJson("/api/websites/{$website->id}", [
            'hosting_enabled' => false,
        ])->assertOk()
            ->assertJsonPath('data.hosting_enabled', false)
            ->assertJsonPath('data.hosting_account_id', null);

        $website->refresh();
        $this->assertNull($website->hosting_server_id);
        $this->assertNull($website->cpanel_username);
        $this->assertTrue($website->metadata['hosting_assignment_excluded']);
    }

    public function test_admin_can_open_a_website_with_health_incidents_and_activity(): void
    {
        $admin = $this->user('admin');
        $website = $this->website($this->customer());
        WebsiteHealthCheck::create(['website_id' => $website->id, 'checked_at' => now(), 'uptime_status' => 'online', 'overall_status' => 'healthy']);
        app(WebsiteIncidentManager::class)->sync($website, 'ssl', true, 'warning', 'SSL warning', 'Certificate needs attention.');

        $this->actingAs($admin)->getJson("/api/websites/{$website->id}")
            ->assertOk()->assertJsonPath('data.id', $website->id)
            ->assertJsonCount(1, 'data.health_checks')->assertJsonCount(1, 'data.incidents');
    }

    public function test_agent_rejects_bad_token_and_accepts_valid_status(): void
    {
        $website = $this->website($this->customer(), ['agent_token_hash' => hash('sha256', 'valid-token'), 'agent_token_encrypted' => 'valid-token']);
        $this->postJson("/api/website-agent/{$website->id}/status", [])->assertUnauthorized();
        $this->withToken('valid-token')->postJson("/api/website-agent/{$website->id}/status", ['wordpress_version' => '6.9', 'plugin_count' => 18, 'plugin_updates' => 2])->assertAccepted();
        $this->assertDatabaseHas('website_health_checks', ['website_id' => $website->id, 'wordpress_version' => '6.9', 'plugin_count' => 18, 'plugin_updates' => 2]);
    }

    public function test_admin_can_generate_a_one_time_connection_token_for_an_unlinked_site(): void
    {
        $admin = $this->user('admin');
        $website = $this->website($this->customer(), ['agent_token_hash' => hash('sha256', 'old-token'), 'agent_token_encrypted' => 'old-token']);

        $token = $this->actingAs($admin)->postJson("/api/websites/{$website->id}/regenerate-agent-token")
            ->assertOk()->assertJsonStructure(['data' => ['agent_token']])->json('data.agent_token');

        $this->assertNotSame('old-token', $token);
        $this->assertSame(hash('sha256', $token), $website->fresh()->agent_token_hash);
        $this->withToken('old-token')->postJson("/api/website-agent/{$website->id}/status", [])->assertUnauthorized();
        $this->withToken($token)->postJson("/api/website-agent/{$website->id}/status", [])->assertAccepted();
    }

    public function test_admin_can_reset_wordpress_monitoring_with_a_new_token(): void
    {
        $admin = $this->user('admin');
        $website = $this->website($this->customer(), ['wordpress_enabled' => true, 'monitoring_enabled' => true, 'agent_token_hash' => hash('sha256', 'old-token'), 'agent_token_encrypted' => 'old-token',
            'agent_last_seen_at' => now()->subMonths(4), 'agent_last_failed_at' => now()->subHour()]);

        $token = $this->actingAs($admin)->postJson("/api/websites/{$website->id}/reset-monitoring")
            ->assertOk()->assertJsonStructure(['data' => ['agent_token']])->json('data.agent_token');

        $fresh = $website->fresh();
        $this->assertNotSame('old-token', $token);
        $this->assertSame(hash('sha256', $token), $fresh->agent_token_hash);
        $this->assertNull($fresh->agent_last_seen_at);
        $this->assertNull($fresh->agent_last_failed_at);
        $this->assertTrue((bool) $fresh->monitoring_enabled);
        $this->assertDatabaseHas('website_activities', ['website_id' => $website->id, 'type' => 'monitoring_reset']);
        $this->withToken('old-token')->postJson("/api/website-agent/{$website->id}/status", [])->assertUnauthorized();
        $this->withToken($token)->postJson("/api/website-agent/{$website->id}/status", [])->assertAccepted();
        $this->assertNotNull($website->fresh()->agent_last_seen_at);
    }

    public function test_monitoring_reset_is_only_for_wordpress_sites_and_admins(): void
    {
        $custom = $this->website($this->customer(), ['platform' => 'custom', 'wordpress_enabled' => false, 'agent_token_hash' => hash('sha256', 'keep'), 'agent_token_encrypted' => 'keep']);
        $this->actingAs($this->user('admin'))->postJson("/api/websites/{$custom->id}/reset-monitoring")->assertStatus(422);
        $this->assertSame(hash('sha256', 'keep'), $custom->fresh()->agent_token_hash);

        $wordpress = $this->website($this->customer(), ['wordpress_enabled' => true]);
        $this->actingAs($this->user('staff'))->postJson("/api/websites/{$wordpress->id}/reset-monitoring")->assertForbidden();
    }

    public function test_successful_agent_check_moves_site_to_linked_and_it_stays_linked_when_stale(): void
    {
        config(['website-audits.enforce_public_networks' => false]);
        Http::fake([
            'https://example.com/wp-json/webstamp/v1/status' => Http::response(['wordpress_version' => '7.0.4', 'plugin_count' => 14, 'plugin_updates' => 0]),
            'https://example.com*' => Http::response('OK', 200),
        ]);
        $admin = $this->user('admin');
        $website = $this->website($this->customer(), ['login_url' => 'https://example.com/wp-admin/', 'wordpress_enabled' => true, 'agent_token_hash' => hash('sha256', 'token'), 'agent_token_encrypted' => 'token']);

        $this->actingAs($admin)->postJson("/api/websites/{$website->id}/check")->assertOk();
        $this->assertNotNull($website->fresh()->agent_last_seen_at);
        $this->actingAs($admin)->getJson('/api/websites')->assertJsonPath('data.0.id', $website->id);

        $website->update(['agent_last_seen_at' => now()->subDays(3)]);
        $this->actingAs($admin)->getJson('/api/websites')->assertJsonPath('data.0.id', $website->id)->assertJsonPath('data.0.agent_connected', false);
        $this->actingAs($admin)->getJson('/api/websites?connection=unlinked')->assertJsonCount(0, 'data');
        Http::assertSent(fn ($request) => $request->url() === 'https://example.com/wp-json/webstamp/v1/status');
    }

    public function test_agent_check_uses_canonical_rest_route_when_pretty_permalink_route_is_unavailable(): void
    {
        config(['website-audits.enforce_public_networks' => false]);
        Http::fake(function ($request) {
            if ($request->url() === 'https://production.example/wp-json/webstamp/v1/status') return Http::response(['code' => 'rest_no_route'], 404);
            if ($request->url() === 'https://production.example/?rest_route=/webstamp/v1/status') {
                $this->assertSame('Bearer valid-token', $request->header('Authorization')[0] ?? null);
                $this->assertSame('valid-token', $request->header('X-WebStamp-Token')[0] ?? null);
                return Http::response(['wordpress_version' => '6.9', 'plugin_count' => 2, 'plugin_updates' => 0]);
            }
            return Http::response('OK', 200);
        });
        $website = $this->website($this->customer(), [
            'domain' => 'production.example',
            'login_url' => 'https://production.example/wp-admin/',
            'wordpress_enabled' => true,
            'agent_token_hash' => hash('sha256', 'valid-token'),
            'agent_token_encrypted' => 'valid-token',
        ]);

        $check = app(WebsiteMonitor::class)->check($website, 'manual');

        $this->assertNotNull($check->wordpress_checked_at);
        $this->assertSame('canonical', data_get($check->metrics, 'agent_endpoint'));
        $this->assertNotNull($website->fresh()->agent_last_seen_at);
    }

    public function test_agent_check_rejects_missing_routes_on_production_even_when_development_route_works(): void
    {
        config(['website-audits.enforce_public_networks' => false]);
        Http::fake(function ($request) {
            if (str_contains($request->url(), 'development.example')) return Http::response(['wordpress_version' => '6.9']);
            if (str_contains($request->url(), 'webstamp/v1/status')) return Http::response(['code' => 'rest_no_route'], 404);
            return Http::response('OK', 200);
        });
        $website = $this->website($this->customer(), [
            'domain' => 'production.example',
            'development_domain' => 'development.example',
            'login_url' => 'https://production.example/wp-admin/',
            'wordpress_enabled' => true,
            'agent_token_hash' => hash('sha256', 'valid-token'),
            'agent_token_encrypted' => 'valid-token',
            'agent_last_seen_at' => now(),
        ]);

        $check = app(WebsiteMonitor::class)->check($website, 'manual');

        $this->assertNull($check->wordpress_checked_at);
        $this->assertNotNull($website->fresh()->agent_last_failed_at);
        Http::assertNotSent(fn ($request) => str_contains($request->url(), 'development.example'));
    }

    public function test_failed_manual_agent_check_immediately_reports_monitoring_offline(): void
    {
        config(['website-audits.enforce_public_networks' => false]);
        $admin = $this->user('admin');
        $website = $this->website($this->customer(), [
            'login_url' => 'https://example.com/wp-admin/',
            'wordpress_enabled' => true,
            'agent_token_hash' => hash('sha256', 'token'),
            'agent_token_encrypted' => 'token',
            'agent_last_seen_at' => now()->subMinute(),
        ]);
        Http::fake([
            'https://example.com/wp-json/webstamp/v1/status' => Http::response(['message' => 'Unauthorized'], 401),
            'https://example.com*' => Http::response('OK', 200),
        ]);

        $this->actingAs($admin)->postJson("/api/websites/{$website->id}/check")->assertOk();

        $this->assertNotNull($website->fresh()->agent_last_failed_at);
        $this->actingAs($admin)->getJson('/api/websites')->assertJsonPath('data.0.agent_connected', false);
    }

    public function test_incidents_are_deduplicated_and_resolved(): void
    {
        $website = $this->website($this->customer()); $manager = app(WebsiteIncidentManager::class);
        $manager->sync($website, 'offline', true, 'critical', 'Offline', 'Unreachable');
        $manager->sync($website, 'offline', true, 'critical', 'Offline', 'Still unreachable');
        $this->assertSame(1, $website->incidents()->count());
        $manager->sync($website, 'offline', false, 'critical', 'Offline');
        $this->assertNotNull($website->incidents()->first()->resolved_at);
    }

    private function user(string $role, ?string $email = null): User { $user = User::factory()->create($email ? ['email' => $email] : []); $user->roles()->attach(Role::where('slug', $role)->firstOrFail()); return $user; }
    private function customer(?User $user = null, string $email = 'customer@example.com'): Customer { return Customer::create(['name' => 'Customer', 'email' => $email, 'billing_address' => '1 Test Road', 'user_id' => $user?->id]); }
    private function website(Customer $customer, array $extra = []): Website { return Website::create([...['customer_id' => $customer->id, 'name' => 'Example', 'domain' => 'example.com', 'login_url' => 'https://example.com', 'management_enabled' => true, 'portal_visibility' => Website::defaultPortalVisibility()], ...$extra]); }
}
