<?php

namespace Tests\Feature;

use App\Contracts\DnsResolver;
use App\Contracts\SshCommandRunner;
use App\Contracts\SslInspector;
use App\Models\Customer;
use App\Models\HostingAccount;
use App\Models\HostingPackage;
use App\Models\HostingServer;
use App\Models\Role;
use App\Models\User;
use App\Models\Website;
use App\Models\WebsiteLaunchRun;
use App\Services\Hosting\CustomSiteConfigWriter;
use App\Services\Hosting\WebsiteLaunchService;
use App\Services\Websites\WebsiteMonitor;
use Database\Seeders\RolePermissionSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Http;
use Tests\TestCase;

class CustomCodeWebsiteTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(RolePermissionSeeder::class);
        config(['hosting.provisioning_mode' => 'mock', 'hosting.development_base_domain' => 'dev.web-stamp.co.uk']);
    }

    public function test_mock_custom_code_development_site_skips_wordpress_and_ssh_steps(): void
    {
        $admin = $this->user('admin');
        $customer = $this->customer();
        $server = HostingServer::create(['name' => 'Krystal', 'provider' => 'krystal', 'api_type' => 'mock', 'metadata' => ['development_base_domain' => 'dev.web-stamp.co.uk']]);
        $package = HostingPackage::create(['hosting_server_id' => $server->id, 'external_id' => 'standard', 'name' => 'Standard']);

        $response = $this->actingAs($admin)->postJson('/api/website-provisioning', [
            'customer_id' => $customer->id, 'name' => 'Roof Co', 'environment' => 'development',
            'hosting_server_id' => $server->id, 'hosting_package_id' => $package->id, 'website_type' => 'custom',
            'options' => [], 'idempotency_key' => 'custom-mock-1',
        ])->assertCreated();

        $website = Website::findOrFail($response->json('data.website.id'));
        $run = $website->provisioningRuns()->firstOrFail();
        $this->assertSame('custom', $website->platform);
        $this->assertFalse($website->wordpress_enabled);
        $this->assertStringEndsWith('/ws-admin/', $website->login_url);
        $this->assertSame('complete', $run->state, (string) $run->safe_error);
        $this->assertSame(
            ['validate_prerequisites', 'create_cpanel_account', 'wait_for_cpanel', 'write_site_config', 'check_dns', 'check_ssl', 'enable_monitoring', 'run_initial_health_check'],
            $run->steps()->orderBy('id')->pluck('step')->all()
        );
        $this->assertTrue($website->fresh()->monitoring_enabled);
        $this->assertTrue($run->steps()->where('step', 'write_site_config')->firstOrFail()->metadata['staging']);
    }

    public function test_live_custom_code_site_writes_its_config_through_cpanel_without_ssh(): void
    {
        config(['hosting.provisioning_mode' => 'live', 'hosting.allow_live_provisioning' => true]);
        [$admin, $customer, $server, $package, $whm] = $this->liveFixtures();
        $this->bindReadyDnsAndSsl();
        $this->app->instance(SshCommandRunner::class, new class implements SshCommandRunner {
            public function run(HostingServer $server, HostingAccount $account, string $password, string $command, int $timeout = 60): array { throw new \RuntimeException('SSH must not be used for custom code sites.'); }
        });

        $response = $this->actingAs($admin)->postJson('/api/website-provisioning', [
            'customer_id' => $customer->id, 'name' => 'Roof Co', 'domain' => 'roof-co-ab12.dev.web-stamp.co.uk', 'environment' => 'development',
            'hosting_server_id' => $server->id, 'hosting_package_id' => $package->id, 'website_type' => 'custom',
            'options' => [], 'idempotency_key' => 'custom-live-1',
        ])->assertCreated();

        $website = Website::findOrFail($response->json('data.website.id'));
        $run = $website->provisioningRuns()->firstOrFail();
        $this->assertSame('complete', $run->state, (string) $run->safe_error);
        $this->assertCount(1, $whm->files);
        $this->assertSame('/home/roofco1/public_html', $whm->files[0]['dir']);
        $this->assertSame('ws-config.php', $whm->files[0]['file']);

        $config = $this->requireConfig($whm->files[0]['content']);
        $this->assertSame('https://roof-co-ab12.dev.web-stamp.co.uk', $config['site_url']);
        $this->assertTrue($config['staging']);
        $this->assertSame([], $config['redirect_hosts']);
        $this->assertSame($website->agent_token_hash, $config['crm_agent_token_hash']);
        $this->assertStringNotContainsString((string) $website->agent_token_encrypted, $whm->files[0]['content']);
        $this->assertSame('unknown', $website->fresh()->status, 'An empty account is not reported healthy before files are uploaded.');
    }

    public function test_monitor_reads_the_web_stamp_cms_status_endpoint_and_keeps_only_safe_fields(): void
    {
        config(['website-audits.enforce_public_networks' => false]);
        Http::fake(function ($request) {
            if ($request->url() === 'https://roofs.example/ws-agent') {
                $this->assertSame('cms-token', $request->header('X-WebStamp-Token')[0] ?? null);
                return Http::response($this->agentPayload());
            }
            return Http::response('<html>Roofs</html>', 200);
        });
        $website = $this->customWebsite(['domain' => 'roofs.example', 'login_url' => 'https://roofs.example/ws-admin/']);

        $check = app(WebsiteMonitor::class)->check($website, 'manual');

        $this->assertNotNull($check->wordpress_checked_at);
        $this->assertSame('8.3.12', $check->php_version);
        $this->assertSame('attention', $check->site_health_status);
        $this->assertSame(3, data_get($check->metrics, 'cms.leads.last_7_days'));
        $this->assertArrayNotHasKey('secret', data_get($check->metrics, 'cms.leads'));
        $this->assertContains('No email address is set for quote requests.', $check->warnings);
        $this->assertNotNull($website->fresh()->agent_last_seen_at);

        $admin = $this->user('admin');
        $this->actingAs($admin)->getJson("/api/websites/{$website->id}")
            ->assertOk()
            ->assertJsonPath('data.platform', 'custom')
            ->assertJsonPath('data.customer_snapshot.site.connected', true)
            ->assertJsonPath('data.customer_snapshot.site.leads.last_30_days', 11)
            ->assertJsonPath('data.customer_snapshot.maintenance.label', 'Setup incomplete')
            ->assertJsonPath('data.data_source_diagnostics.wordpress_agent.status', 'connected');
    }

    public function test_critical_cms_issue_opens_an_incident_and_marks_the_site_for_attention(): void
    {
        config(['website-audits.enforce_public_networks' => false]);
        $payload = $this->agentPayload();
        $payload['issues'][] = ['key' => 'search_discouraged', 'level' => 'critical', 'message' => 'Live site is hidden from search engines.'];
        Http::fake(['https://roofs.example/ws-agent' => Http::response($payload), 'https://roofs.example*' => Http::response('OK', 200)]);
        $website = $this->customWebsite(['domain' => 'roofs.example', 'login_url' => 'https://roofs.example/ws-admin/']);

        app(WebsiteMonitor::class)->check($website, 'manual');

        $this->assertDatabaseHas('website_incidents', ['website_id' => $website->id, 'deduplication_key' => 'site_setup_problem', 'resolved_at' => null]);
    }

    public function test_rejected_token_or_non_cms_response_reports_the_endpoint_unavailable(): void
    {
        config(['website-audits.enforce_public_networks' => false]);
        Http::fake(['https://roofs.example/ws-agent' => Http::response(['wordpress_version' => '6.9']), 'https://roofs.example*' => Http::response('OK', 200)]);
        $website = $this->customWebsite(['domain' => 'roofs.example', 'login_url' => 'https://roofs.example/ws-admin/']);

        $check = app(WebsiteMonitor::class)->check($website, 'manual');

        $this->assertNull($check->wordpress_checked_at);
        $this->assertContains('Website status endpoint is unavailable.', $check->errors);
        $this->assertNotNull($website->fresh()->agent_last_failed_at);
    }

    public function test_monitor_restores_a_missing_ws_config_over_cpanel_and_reconnects(): void
    {
        config(['website-audits.enforce_public_networks' => false]);
        $server = HostingServer::create(['name' => 'Krystal', 'provider' => 'krystal', 'api_type' => 'whm', 'hostname' => 'whm.example.test', 'credentials' => ['username' => 'reseller', 'token' => 'secret']]);
        $account = \App\Models\HostingAccount::create(['hosting_server_id' => $server->id, 'external_id' => 'roofco1', 'username' => 'roofco1', 'primary_domain' => 'roofs.example', 'domains' => ['roofs.example'], 'last_synced_at' => now()]);
        $state = (object) ['files' => []];
        Http::fake(function ($request) use ($state) {
            $url = $request->url();
            if (str_contains($url, '/uapi_cpanel')) {
                if ($request['cpanel.function'] === 'save_file_content') $state->files[] = $request->data();
                $data = $request['cpanel.function'] === 'get_user_information' ? ['home' => '/home/roofco1'] : null;
                return Http::response(['metadata' => ['result' => 1], 'data' => ['uapi' => ['status' => 1, 'errors' => null, 'messages' => null, 'data' => $data]]]);
            }
            if ($url === 'https://roofs.example/ws-agent') return $state->files ? Http::response($this->agentPayload()) : Http::response(['error' => 'not_configured'], 404);
            return Http::response('<html>Roofs</html>', 200);
        });
        $website = $this->customWebsite(['domain' => 'roofs.example', 'production_domain' => 'roofs.example', 'environment' => 'production', 'login_url' => 'https://roofs.example/ws-admin/',
            'hosting_enabled' => true, 'hosting_server_id' => $server->id, 'hosting_account_id' => $account->id, 'agent_last_seen_at' => now()->subDays(2)]);

        $check = app(WebsiteMonitor::class)->check($website, 'manual');

        $this->assertSame([], array_values(array_filter($check->errors ?? [], fn ($e) => str_contains($e, 'status endpoint') || str_contains($e, 'ws-config'))));
        $this->assertCount(1, $state->files);
        $this->assertSame('/home/roofco1/public_html', $state->files[0]['dir']);
        $config = $this->requireConfig($state->files[0]['content']);
        $this->assertFalse($config['staging']);
        $this->assertSame($website->agent_token_hash, $config['crm_agent_token_hash']);
        $this->assertDatabaseHas('website_activities', ['website_id' => $website->id, 'type' => 'site_config_restored']);
        $this->assertTrue($website->fresh()->agent_last_seen_at->isToday());

        // If the file goes missing again within 6 hours, the CRM doesn't keep rewriting it
        $state->files = [];
        $again = app(WebsiteMonitor::class)->check($website->fresh(), 'manual');
        $this->assertSame([], $state->files);
        $this->assertContains('Website connection settings (ws-config.php) are missing.', $again->errors);
    }

    public function test_missing_ws_config_without_a_hosting_connection_says_so(): void
    {
        config(['website-audits.enforce_public_networks' => false]);
        Http::fake(['https://roofs.example/ws-agent' => Http::response(['error' => 'not_configured'], 404), 'https://roofs.example*' => Http::response('OK', 200)]);
        $website = $this->customWebsite(['domain' => 'roofs.example', 'login_url' => 'https://roofs.example/ws-admin/']);

        $check = app(WebsiteMonitor::class)->check($website, 'manual');

        $this->assertContains('Website connection settings (ws-config.php) are missing.', $check->errors);
        $this->assertContains('Website status endpoint is unavailable.', $check->errors);
        $this->assertNotNull($website->fresh()->agent_last_failed_at);
    }

    public function test_regenerating_a_custom_site_token_returns_the_config_file_to_upload(): void
    {
        $admin = $this->user('admin');
        $website = $this->customWebsite(['domain' => 'roofs.example', 'production_domain' => 'roofs.example', 'login_url' => 'https://roofs.example/ws-admin/', 'environment' => 'production']);

        $response = $this->actingAs($admin)->postJson("/api/websites/{$website->id}/regenerate-agent-token")->assertOk();

        $token = $response->json('data.agent_token');
        $this->assertFalse($response->json('data.site_config_written'));
        $config = $this->requireConfig($response->json('data.site_config'));
        $this->assertSame('https://roofs.example', $config['site_url']);
        $this->assertFalse($config['staging']);
        $this->assertSame(hash('sha256', $token), $config['crm_agent_token_hash']);
    }

    public function test_platform_controls_wordpress_monitoring_when_editing(): void
    {
        $admin = $this->user('admin');
        $website = Website::create(['customer_id' => $this->customer()->id, 'name' => 'Site', 'domain' => 'site.example', 'login_url' => 'https://site.example', 'wordpress_enabled' => true]);

        $this->actingAs($admin)->putJson("/api/websites/{$website->id}", ['platform' => 'custom'])->assertOk()->assertJsonPath('data.platform', 'custom');
        $this->assertFalse($website->fresh()->wordpress_enabled);
        $this->actingAs($admin)->getJson('/api/websites?connection=setup')->assertJsonPath('data.0.id', $website->id);

        $this->actingAs($admin)->putJson("/api/websites/{$website->id}", ['wordpress_enabled' => true])->assertOk();
        $this->assertSame('wordpress', $website->fresh()->platform);
    }

    public function test_custom_code_go_live_rewrites_the_site_config_and_never_uses_ssh(): void
    {
        config(['website-audits.enforce_public_networks' => false]);
        $admin = $this->user('admin');
        $customer = $this->customer();
        $server = HostingServer::create(['name' => 'Krystal', 'provider' => 'krystal', 'api_type' => 'whm', 'hostname' => 'whm.example.test', 'credentials' => ['username' => 'reseller', 'token' => 'whm-secret']]);
        $development = 'roof-co-ab12.dev.web-stamp.co.uk';
        $production = 'roofco.test';
        $account = HostingAccount::create(['hosting_server_id' => $server->id, 'external_id' => 'roofco1', 'username' => 'roofco1', 'primary_domain' => $development, 'assigned_ip' => '192.0.2.44', 'status' => 'active', 'last_synced_at' => now()]);
        $website = $this->customWebsite([
            'customer_id' => $customer->id, 'hosting_server_id' => $server->id, 'hosting_account_id' => $account->id, 'hosting_enabled' => true,
            'domain' => $development, 'current_domain' => $development, 'development_domain' => $development, 'environment' => 'development',
            'login_url' => "https://{$development}/ws-admin/", 'agent_last_seen_at' => now(),
        ]);
        $whm = (object) ['addon_domains' => [], 'files' => [], 'live' => false];

        Http::fake(function ($request) use ($whm, $development, $production) {
            $url = $request->url();
            if (str_contains($url, '/listaccts')) return Http::response(['metadata' => ['result' => 1], 'data' => ['acct' => [['user' => 'roofco1', 'domain' => $development, 'ip' => '192.0.2.44', 'plan' => 'Standard', 'suspended' => 0, 'owner' => 'reseller']]]]);
            if (str_contains($url, '/cpanel') && (int) $request['cpanel_jsonapi_apiversion'] === 2 && $request['cpanel_jsonapi_func'] === 'addaddondomain') { $whm->addon_domains[] = strtolower((string) $request['newdomain']); return Http::response(['metadata' => ['result' => 1], 'data' => ['cpanelresult' => ['event' => ['result' => 1], 'data' => []]]]); }
            if (str_contains($url, '/cpanel') && (int) $request['cpanel_jsonapi_apiversion'] === 2) { $data = collect($whm->addon_domains)->map(fn ($domain) => ['domain' => $domain, 'basedir' => 'public_html', 'reldir' => 'home:public_html', 'dir' => '/home/roofco1/public_html'])->all(); return Http::response(['metadata' => ['result' => 1], 'data' => ['cpanelresult' => ['event' => ['result' => 1], 'data' => $data]]]); }
            if (str_contains($url, '/cpanel')) return Http::response(['metadata' => ['result' => 1], 'data' => ['result' => ['data' => ['main_domain' => $development, 'addon_domains' => $whm->addon_domains]]]]);
            if (str_contains($url, '/uapi_cpanel')) {
                if ($request['cpanel.function'] === 'save_file_content') { $whm->files[] = $request->data(); $whm->live = true; }
                $data = $request['cpanel.function'] === 'get_user_information' ? ['home' => '/home/roofco1'] : null;
                return Http::response(['metadata' => ['result' => 1], 'data' => ['uapi' => ['status' => 1, 'errors' => null, 'messages' => null, 'data' => $data]]]);
            }
            if ($url === "https://{$production}/ws-agent") return $whm->live ? Http::response($this->agentPayload()) : Http::response([], 404);
            if (str_starts_with($url, 'http')) return Http::response(str_repeat('<p>Roof Co website.</p>', 20), 200);
            return Http::response([], 404);
        });
        $this->bindReadyDnsAndSsl('192.0.2.44');
        $this->app->instance(SshCommandRunner::class, new class implements SshCommandRunner {
            public function run(HostingServer $server, HostingAccount $account, string $password, string $command, int $timeout = 60): array { throw new \RuntimeException('SSH must not be used for custom code sites.'); }
        });

        $this->actingAs($admin)->getJson("/api/websites/{$website->id}/go-live/preflight?production_domain={$production}")->assertOk()->assertJsonPath('data.ready', true);
        $launchResponse = $this->actingAs($admin)->postJson("/api/websites/{$website->id}/go-live", ['production_domain' => $production, 'idempotency_key' => 'custom-launch-1'])->assertCreated();
        $launch = WebsiteLaunchRun::findOrFail($launchResponse->json('data.id'));
        if ($launch->fresh()->state !== 'complete') app(WebsiteLaunchService::class)->process($launch->fresh());

        $launch->refresh();
        $website->refresh();
        $this->assertSame('complete', $launch->state, (string) $launch->safe_error);
        $this->assertFalse($launch->steps()->where('step', 'migrate_wordpress')->exists());
        $this->assertSame('production', $website->environment);
        $this->assertSame($production, $website->current_domain);
        $this->assertSame("https://{$production}/ws-admin/", $website->login_url);
        $this->assertSame([$production], $whm->addon_domains);

        $config = $this->requireConfig(end($whm->files)['content']);
        $this->assertSame("https://{$production}", $config['site_url']);
        $this->assertFalse($config['staging']);
        $this->assertSame([$development], $config['redirect_hosts']);
        $this->assertSame('site_config', $launch->steps()->where('step', 'redirect_development_domain')->firstOrFail()->metadata['method']);
    }

    public function test_go_live_preflight_refuses_a_custom_site_with_no_files_uploaded(): void
    {
        $admin = $this->user('admin');
        $server = HostingServer::create(['name' => 'Krystal', 'provider' => 'krystal', 'api_type' => 'whm', 'hostname' => 'whm.example.test', 'credentials' => ['username' => 'reseller', 'token' => 'whm-secret']]);
        $development = 'empty-ab12.dev.web-stamp.co.uk';
        $account = HostingAccount::create(['hosting_server_id' => $server->id, 'external_id' => 'empty1', 'username' => 'empty1', 'primary_domain' => $development, 'assigned_ip' => '192.0.2.44', 'status' => 'active', 'last_synced_at' => now()]);
        $website = $this->customWebsite(['hosting_server_id' => $server->id, 'hosting_account_id' => $account->id, 'hosting_enabled' => true, 'domain' => $development, 'development_domain' => $development, 'environment' => 'development', 'login_url' => "https://{$development}/ws-admin/"]);
        Http::fake(function ($request) use ($development) {
            if (str_contains($request->url(), '/listaccts')) return Http::response(['metadata' => ['result' => 1], 'data' => ['acct' => [['user' => 'empty1', 'domain' => $development, 'ip' => '192.0.2.44', 'suspended' => 0, 'owner' => 'reseller']]]]);
            if (str_contains($request->url(), '/cpanel')) return Http::response(['metadata' => ['result' => 1], 'data' => ['cpanelresult' => ['event' => ['result' => 1], 'data' => []]]]);
            return Http::response('Forbidden', 403);
        });
        $this->bindReadyDnsAndSsl('192.0.2.44');

        $launchResponse = $this->actingAs($admin)->postJson("/api/websites/{$website->id}/go-live", ['production_domain' => 'empty.test', 'idempotency_key' => 'custom-empty-1'])->assertCreated();

        $launch = WebsiteLaunchRun::findOrFail($launchResponse->json('data.id'));
        $this->assertSame('failed', $launch->state);
        $this->assertSame('preflight', $launch->failed_step);
        $this->assertStringContainsString('Upload the website files', (string) $launch->safe_error);
        $this->assertSame('development', $website->fresh()->environment);
    }

    public function test_rendered_config_is_valid_php_and_rejects_bad_domains(): void
    {
        $writer = app(CustomSiteConfigWriter::class);
        $hash = hash('sha256', 'x');
        $config = $this->requireConfig($writer->render($writer->build('Example.co.uk', false, ['old.dev.example.com'], $hash)));
        $this->assertSame(['site_url' => 'https://example.co.uk', 'staging' => false, 'redirect_hosts' => ['old.dev.example.com'], 'crm_agent_token_hash' => $hash], $config);

        $this->expectException(\RuntimeException::class);
        $writer->build("evil.com'; system('x'); '", false, [], $hash);
    }

    private function agentPayload(): array
    {
        return [
            'platform' => 'webstamp-cms', 'agent_version' => '1.0.0', 'cms_version' => '1.0.0', 'php_version' => '8.3.12',
            'site_url' => 'https://roofs.example', 'environment' => 'live', 'indexable' => true, 'tracking_active' => true,
            'storage' => ['data_bytes' => 20000, 'uploads_bytes' => 500000, 'disk_free_bytes' => 9000000000],
            'content' => ['published_pages' => 4, 'last_edited_at' => now()->subDay()->toIso8601String(), 'last_backup_at' => now()->subDay()->toIso8601String()],
            'leads' => ['total' => 40, 'last_7_days' => 3, 'last_30_days' => 11, 'unread' => 2, 'email_failures_30_days' => 0, 'last_received_at' => now()->subHours(5)->toIso8601String(), 'secret' => 'should be dropped'],
            'setup' => ['analytics_tracking' => true, 'analytics_stats' => false, 'search_console' => true, 'smtp_email' => true, 'quote_email' => false, 'privacy_policy' => true, 'backups' => true, 'admin_account' => true],
            'issues' => [['key' => 'quote_email_missing', 'level' => 'warning', 'message' => 'No email address is set for quote requests.']],
        ];
    }

    private function requireConfig(string $php): array
    {
        $file = tempnam(sys_get_temp_dir(), 'wscfg');
        file_put_contents($file, $php);
        try { return require $file; } finally { @unlink($file); }
    }

    private function liveFixtures(): array
    {
        $admin = $this->user('admin');
        $customer = $this->customer();
        $server = HostingServer::create(['name' => 'Krystal', 'provider' => 'krystal', 'api_type' => 'whm', 'hostname' => 'whm.example.test', 'credentials' => ['username' => 'reseller', 'token' => 'secret'], 'metadata' => ['development_base_domain' => 'dev.web-stamp.co.uk']]);
        $package = HostingPackage::create(['hosting_server_id' => $server->id, 'external_id' => 'Standard', 'name' => 'Standard', 'shell_access' => false]);
        $whm = (object) ['created' => false, 'primary_domain' => null, 'username' => 'roofco1', 'create_parameters' => [], 'files' => []];
        Http::fake(function ($request) use ($whm) {
            $url = $request->url();
            if (str_contains($url, '/listpkgs')) return Http::response(['metadata' => ['result' => 1], 'data' => ['pkg' => [['name' => 'Standard', 'HASSHELL' => 0]]]]);
            if (str_contains($url, '/listaccts')) return Http::response(['metadata' => ['result' => 1], 'data' => ['acct' => $whm->created ? [['user' => $whm->username, 'domain' => $whm->primary_domain, 'ip' => '192.0.2.44', 'plan' => 'Standard', 'suspended' => 0, 'owner' => 'reseller']] : []]]);
            if (str_contains($url, '/createacct')) { $whm->created = true; $whm->primary_domain = strtolower((string) $request['domain']); $whm->username = (string) $request['username']; $whm->create_parameters = $request->data(); return Http::response(['metadata' => ['result' => 1, 'reason' => 'Account created'], 'data' => ['ip' => '192.0.2.44']]); }
            if (str_contains($url, '/uapi_cpanel')) {
                if ($request['cpanel.function'] === 'save_file_content') $whm->files[] = $request->data();
                $data = $request['cpanel.function'] === 'get_user_information' ? ['home' => '/home/roofco1'] : null;
                return Http::response(['metadata' => ['result' => 1], 'data' => ['uapi' => ['status' => 1, 'errors' => null, 'messages' => null, 'data' => $data]]]);
            }
            if (str_starts_with($url, 'https://')) return Http::response('Forbidden', 403); // empty public_html
            return Http::response([], 404);
        });

        return [$admin, $customer, $server, $package, $whm];
    }

    private function bindReadyDnsAndSsl(string $ip = '192.0.2.44'): void
    {
        $this->app->instance(DnsResolver::class, new class($ip) implements DnsResolver {
            public function __construct(private string $ip) {}
            public function aRecords(string $domain): array { return [$this->ip]; }
            public function cnameRecords(string $domain): array { return []; }
            public function nameservers(string $domain): array { return ['ns1.krystal.uk']; }
        });
        $this->app->instance(SslInspector::class, new class implements SslInspector {
            public function inspect(string $domain): array { return ['valid' => true, 'hostname_match' => true, 'status' => 'active', 'issuer' => 'Test CA', 'expires_at' => now()->addMonth()->toIso8601String()]; }
        });
    }

    private function customWebsite(array $extra = []): Website
    {
        return Website::create([...[
            'customer_id' => $extra['customer_id'] ?? $this->customer()->id, 'name' => 'Roof Co', 'platform' => 'custom', 'wordpress_enabled' => false,
            'management_enabled' => true, 'monitoring_enabled' => true, 'portal_visibility' => Website::defaultPortalVisibility(),
            'agent_token_hash' => hash('sha256', 'cms-token'), 'agent_token_encrypted' => 'cms-token',
        ], ...$extra]);
    }

    private function user(string $role): User
    {
        $user = User::factory()->create();
        $user->roles()->attach(Role::where('slug', $role)->firstOrFail());
        return $user;
    }

    private function customer(): Customer
    {
        return Customer::create(['name' => 'Client', 'email' => fake()->unique()->safeEmail(), 'billing_address' => '1 Test Road']);
    }
}
