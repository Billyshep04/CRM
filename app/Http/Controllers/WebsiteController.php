<?php

namespace App\Http\Controllers;

use App\Http\Resources\WebsiteResource;
use App\Models\Website;
use App\Models\WebsiteActivity;
use App\Services\Hosting\CustomSiteConfigWriter;
use App\Services\Websites\WebsiteMonitor;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;

class WebsiteController extends Controller
{
    public function index(Request $request)
    {
        $query = Website::query()->with(['customer', 'hostingServer', 'hostingAccount', 'subscription', 'latestHealthCheck'])->latest();
        $connection = $request->query('connection', 'all');
        if ($connection === 'unlinked') $query->whereNull('agent_last_seen_at');
        elseif ($connection === 'linked') $query->whereNotNull('agent_last_seen_at');
        elseif ($connection === 'setup') $this->needsSetup($query);
        foreach (['customer_id', 'status', 'hosting_enabled', 'management_enabled'] as $filter) {
            if ($request->filled($filter)) $query->where($filter, $request->input($filter));
        }
        if ($request->boolean('needs_attention')) $query->whereIn('status', ['attention', 'critical']);
        if ($search = $request->string('search')->trim()->value()) {
            $query->where(fn ($q) => $q->where('name', 'like', "%{$search}%")->orWhere('domain', 'like', "%{$search}%"));
        }
        return WebsiteResource::collection($query->paginate($request->integer('per_page', 25)));
    }

    public function summary()
    {
        $base = Website::query();
        $setup = Website::query();
        $this->needsSetup($setup);

        return response()->json(['data' => [
            'total' => (clone $base)->count(),
            'healthy' => (clone $base)->where('status', 'healthy')->count(),
            'needs_attention' => (clone $base)->whereIn('status', ['attention', 'critical'])->count(),
            'offline' => (clone $base)->whereHas('latestHealthCheck', fn ($q) => $q->where('uptime_status', 'offline'))->count(),
            'updates_available' => (clone $base)->whereHas('latestHealthCheck', fn ($q) => $q->where(fn ($i) => $i->where('plugin_updates', '>', 0)->orWhere('theme_updates', '>', 0)))->count(),
            'linked' => (clone $base)->whereNotNull('agent_last_seen_at')->count(),
            'unlinked' => (clone $base)->whereNull('agent_last_seen_at')->count(),
            'hosting_connected' => (clone $base)->where('hosting_enabled', true)
                ->whereHas('hostingServer', fn ($q) => $q->where('api_type', 'whm'))
                ->whereHas('hostingAccount', fn ($q) => $q->whereNotNull('last_synced_at'))
                ->count(),
            'monitoring_connected' => (clone $base)->whereNotNull('agent_last_seen_at')->count(),
            'setup_required' => $setup->count(),
        ]]);
    }

    public function store(Request $request)
    {
        $data = $this->withPlatform($this->validated($request));
        $token = Str::random(64);
        $domain = $data['domain'] ?? $this->domain($data['login_url']);
        $environment = $data['environment'] ?? 'production';
        $website = Website::create([...$data, 'domain' => $domain, 'current_domain' => $domain, 'development_domain' => $environment === 'development' ? $domain : null, 'production_domain' => $environment === 'development' ? null : $domain, 'environment' => $environment, 'portal_visibility' => $data['portal_visibility'] ?? Website::defaultPortalVisibility(), 'agent_token_hash' => hash('sha256', $token), 'agent_token_encrypted' => $token]);
        WebsiteActivity::create(['website_id' => $website->id, 'created_by_user_id' => $request->user()?->id, 'type' => 'website_created', 'title' => 'Website added', 'performed_at' => now()]);
        return (new WebsiteResource($website->load(['customer', 'hostingServer', 'subscription', 'latestHealthCheck'])))->additional(['agent_token' => $token]);
    }

    public function show(Website $website)
    {
        return new WebsiteResource($website->load(['customer', 'hostingServer', 'hostingAccount', 'wordpressCredential', 'subscription', 'latestHealthCheck', 'healthChecks' => fn ($q) => $q->limit(100), 'incidents' => fn ($q) => $q->limit(100), 'activities' => fn ($q) => $q->limit(100), 'provisioningRuns.steps', 'provisioningRuns.account', 'launchRuns.steps', 'launchRuns.account']));
    }

    public function update(Request $request, Website $website)
    {
        $data = $this->withPlatform($this->validated($request, true));
        if (isset($data['login_url']) && !array_key_exists('domain', $data)) $data['domain'] = $this->domain($data['login_url']);
        if (array_key_exists('domain', $data)) {
            $environment = $data['environment'] ?? $website->environment;
            $data['current_domain'] = $data['domain'];
            if ($environment === 'development') $data['development_domain'] = $data['domain'];
            else $data['production_domain'] = $data['domain'];
        }

        if (array_key_exists('hosting_enabled', $data)) {
            $metadata = $data['metadata'] ?? $website->metadata ?? [];

            if (! $data['hosting_enabled']) {
                $metadata['hosting_assignment_excluded'] = true;
                $data['hosting_server_id'] = null;
                $data['hosting_account_id'] = null;
                $data['cpanel_username'] = null;
            } elseif ($website->hosting_account_id) {
                unset($metadata['hosting_assignment_excluded']);
            }

            $data['metadata'] = $metadata;
        }

        $website->update($data);
        WebsiteActivity::create(['website_id' => $website->id, 'created_by_user_id' => $request->user()?->id, 'type' => 'website_updated', 'title' => 'Website details updated', 'performed_at' => now()]);
        return new WebsiteResource($website->fresh()->load(['customer', 'hostingServer', 'subscription', 'latestHealthCheck']));
    }

    public function destroy(Website $website)
    {
        $website->delete();
        return response()->json(['message' => 'Website deleted.']);
    }

    public function check(Website $website, WebsiteMonitor $monitor)
    {
        $check = $monitor->check($website, 'manual');
        return response()->json(['data' => $check]);
    }

    public function regenerateToken(Website $website, CustomSiteConfigWriter $siteConfig)
    {
        $token = Str::random(64);
        $website->update(['agent_token_hash' => hash('sha256', $token), 'agent_token_encrypted' => $token]);
        if (! $website->isCustomCode()) {
            return response()->json(['data' => ['agent_token' => $token], 'message' => 'The old agent token is no longer valid.']);
        }

        // Custom code sites: write ws-config.php straight onto Krystal hosting when possible, otherwise hand back the file to upload.
        $website->loadMissing(['hostingServer', 'hostingAccount']);
        $written = false;
        $writeError = null;
        $config = null;
        try {
            $config = $siteConfig->configFor($website);
            if ($website->hasVerifiedHostingConnection()) {
                $siteConfig->write($website->hostingServer, $website->hostingAccount, $config);
                $written = true;
            }
        } catch (\RuntimeException $exception) {
            $writeError = $exception->getMessage();
        }
        if ($written) {
            WebsiteActivity::create(['website_id' => $website->id, 'created_by_user_id' => request()->user()?->id, 'type' => 'site_config_written', 'title' => 'Website connection settings updated', 'description' => 'The CRM wrote ws-config.php to the hosting account.', 'performed_at' => now()]);
        }

        return response()->json(['data' => [
            'agent_token' => $token,
            'site_config_written' => $written,
            'site_config_error' => $writeError,
            'site_config' => $config ? $siteConfig->render($config) : null,
            'site_config_file' => CustomSiteConfigWriter::FILE,
        ], 'message' => 'The old token is no longer valid.']);
    }

    /**
     * Start WordPress monitoring setup again when the WebStamp Site Agent plugin isn't connecting:
     * a new token (the old one stops working), and the site goes back to "waiting for the plugin" until it reports in.
     * Health history and incidents are kept.
     */
    public function resetMonitoring(Request $request, Website $website)
    {
        if ($website->isCustomCode() || ! $website->wordpress_enabled) {
            return response()->json(['message' => 'Reset is for WordPress websites that use the WebStamp Site Agent plugin.'], 422);
        }
        $token = Str::random(64);
        $website->update([
            'agent_token_hash' => hash('sha256', $token), 'agent_token_encrypted' => $token,
            'agent_last_seen_at' => null, 'agent_last_failed_at' => null, 'monitoring_enabled' => true,
        ]);
        WebsiteActivity::create(['website_id' => $website->id, 'created_by_user_id' => $request->user()?->id, 'type' => 'monitoring_reset', 'title' => 'Monitoring connection reset',
            'description' => 'A new WebStamp Site Agent token was created. The previous token no longer works.', 'performed_at' => now(), 'visible_to_customer' => false]);

        return response()->json(['data' => ['agent_token' => $token], 'message' => 'Monitoring reset. Paste the new token into the WebStamp Site Agent plugin.']);
    }

    public function activity(Request $request, Website $website)
    {
        $data = $request->validate(['type' => ['required', 'string', 'max:80'], 'title' => ['required', 'string', 'max:255'], 'description' => ['nullable', 'string'], 'performed_at' => ['nullable', 'date'], 'visible_to_customer' => ['sometimes', 'boolean']]);
        $activity = WebsiteActivity::create([...$data, 'website_id' => $website->id, 'created_by_user_id' => $request->user()?->id, 'performed_at' => $data['performed_at'] ?? now(), 'visible_to_customer' => $data['visible_to_customer'] ?? true]);
        return response()->json(['data' => $activity], 201);
    }

    private function validated(Request $request, bool $sometimes = false): array
    {
        $required = $sometimes ? 'sometimes' : 'required';
        return $request->validate([
            'customer_id' => [$required, 'integer', 'exists:customers,id'], 'hosting_server_id' => ['nullable', 'integer', 'exists:hosting_servers,id'], 'hosting_account_id' => ['nullable', 'integer', 'exists:hosting_accounts,id'], 'subscription_id' => ['nullable', 'integer', 'exists:subscriptions,id'],
            'name' => [$required, 'string', 'max:255'], 'domain' => ['nullable', 'string', 'max:255'], 'login_url' => [$required, 'url:http,https', 'max:2048'], 'environment' => ['sometimes', Rule::in(['production', 'staging', 'development'])],
            'cpanel_username' => ['nullable', 'string', 'max:255'], 'platform' => ['sometimes', 'nullable', Rule::in(Website::PLATFORMS)], 'wordpress_enabled' => ['sometimes', 'boolean'], 'management_enabled' => ['sometimes', 'boolean'], 'monitoring_enabled' => ['sometimes', 'boolean'], 'hosting_enabled' => ['sometimes', 'boolean'], 'hosting_setup_dismissed' => ['sometimes', 'boolean'],
            'google_analytics_property_id' => ['nullable', 'string', 'max:255'], 'google_analytics_dashboard_url' => ['nullable', 'url:http,https', 'max:2048'],
            'status' => ['sometimes', Rule::in(['unknown', 'healthy', 'attention', 'critical', 'paused'])], 'notes' => ['nullable', 'string'], 'portal_visibility' => ['sometimes', 'array'], 'portal_visibility.*' => ['boolean'], 'metadata' => ['sometimes', 'nullable', 'array'],
        ]);
    }

    private function domain(string $url): ?string { return parse_url($url, PHP_URL_HOST) ?: null; }

    /** The platform decides whether the WordPress plugin is expected; an old client sending only wordpress_enabled still works. */
    private function withPlatform(array $data): array
    {
        if (array_key_exists('platform', $data)) {
            $data['wordpress_enabled'] = $data['platform'] === Website::PLATFORM_WORDPRESS;
        } elseif (($data['wordpress_enabled'] ?? null) === true) {
            $data['platform'] = Website::PLATFORM_WORDPRESS;
        }

        return $data;
    }

    private function needsSetup($query): void
    {
        $query->where(function ($outer): void {
            // hosting_setup_dismissed is a deliberate, explicit per-website
            // override (set via Edit) for sites the CRM can never verify
            // automatically — e.g. an addon domain on a shared cPanel account
            // rather than its own exclusive account. It only silences the
            // hosting half of this check; a genuinely disconnected monitoring
            // agent still surfaces below regardless of that flag.
            $outer->where(function ($hosting): void {
                $hosting->where('hosting_enabled', true)->where('hosting_setup_dismissed', false)->where(function ($connection): void {
                    $connection->whereNull('hosting_account_id')
                        ->orWhereDoesntHave('hostingServer', fn ($q) => $q->where('api_type', 'whm'))
                        ->orWhereDoesntHave('hostingAccount', fn ($q) => $q->whereNotNull('last_synced_at'));
                });
            })->orWhere(function ($monitoring): void {
                $monitoring->where(fn ($platform) => $platform->where('wordpress_enabled', true)->orWhere('platform', Website::PLATFORM_CUSTOM))->whereNull('agent_last_seen_at');
            });
        });
    }
}
