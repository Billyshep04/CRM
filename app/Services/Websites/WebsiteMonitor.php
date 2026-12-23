<?php

namespace App\Services\Websites;

use App\Models\HostingMetricSnapshot;
use App\Models\Website;
use App\Models\WebsiteActivity;
use App\Models\WebsiteHealthCheck;
use App\Services\Hosting\CustomSiteConfigWriter;
use App\Services\Hosting\HostingProviderManager;
use App\Services\WebsiteAnalysis\HttpWebsiteClient;
use App\Services\WebsiteAnalysis\WebsiteAgentNotConfiguredException;
use Throwable;

class WebsiteMonitor
{
    public function __construct(
        private HttpWebsiteClient $client,
        private WebsiteIncidentManager $incidents,
        private HostingProviderManager $hosting,
        private WebsiteStatusSnapshot $snapshots,
        private SslCertificateInspector $ssl,
    ) {}

    public function check(Website $website, string $type = 'http'): WebsiteHealthCheck
    {
        $now = now(); $started = hrtime(true); $httpStatus = null; $errors = []; $availability = 'offline'; $metrics = []; $detailMetrics = [];
        try {
            $result = $this->client->fetch($this->publicUrl($website));
            $httpStatus = $result['response']->status();
            $availability = match (true) { $httpStatus >= 200 && $httpStatus < 400 => 'online', $httpStatus >= 400 && $httpStatus < 600 => 'degraded', default => 'offline' };
            $responseTime = $result['duration_ms'];
            $detailMetrics['final_url'] = $result['final_url']; $detailMetrics['redirects'] = $result['redirects'];
        } catch (Throwable) {
            $responseTime = (int) round((hrtime(true) - $started) / 1_000_000); $errors[] = 'Website could not be reached.';
        }
        $failures = $availability === 'offline' ? min(255, $website->consecutive_failures + 1) : 0;
        if ($availability === 'offline' && $failures < config('website-monitoring.failure_threshold', 2)) $availability = 'unknown';

        $latestSsl = $website->healthChecks()->whereNotNull('ssl_checked_at')->latest('ssl_checked_at')->first();
        $checkSsl = in_array($type, ['full', 'manual', 'ssl'], true) || ! $latestSsl || $latestSsl->ssl_checked_at->lt(now()->subHours(config('website-monitoring.freshness.ssl_hours', 36)));
        $ssl = $checkSsl ? $this->ssl->inspect($this->publicUrl($website)) : null;

        $agentReached = false;
        $agentAttempted = false;
        $warnings = [];
        if (in_array($type, ['full', 'manual'], true) && $website->isCustomCode() && $website->agent_token_encrypted) {
            $agentAttempted = true;
            try {
                try {
                    $agent = $this->client->fetchJson($this->publicUrl($website).'/ws-agent', $website->agent_token_encrypted);
                } catch (WebsiteAgentNotConfiguredException $missing) {
                    // ws-config.php has gone from the site: write it again over cPanel when the CRM can, then ask once more
                    if (! $this->restoreCustomSiteConfig($website)) {
                        $errors[] = 'Website connection settings (ws-config.php) are missing.';
                        throw $missing;
                    }
                    $agent = $this->client->fetchJson($this->publicUrl($website).'/ws-agent', $website->agent_token_encrypted);
                }
                if (($agent['platform'] ?? null) !== 'webstamp-cms') {
                    throw new \RuntimeException('The website status endpoint did not identify itself as the Web Stamp CMS.');
                }
                $cms = $this->customSiteMetrics($agent);
                $agentReached = true;
                if (is_string($agent['php_version'] ?? null)) $metrics['php_version'] = mb_substr($agent['php_version'], 0, 50);
                $metrics['site_health_status'] = collect($cms['issues'])->contains('level', 'critical') ? 'critical' : (collect($cms['issues'])->contains('level', 'warning') ? 'attention' : 'good');
                $detailMetrics['agent_endpoint'] = 'ws-agent';
                $detailMetrics['cms'] = $cms;
                $warnings = collect($cms['issues'])->whereIn('level', ['critical', 'warning'])->pluck('message')->values()->all();
            } catch (Throwable) {
                $errors[] = 'Website status endpoint is unavailable.';
            }
        }
        if (in_array($type, ['full', 'manual'], true) && $website->wordpress_enabled && ! $website->isCustomCode() && $website->agent_token_encrypted) {
            $agentAttempted = true;
            foreach ([$this->publicUrl($website).'/wp-json/webstamp/v1/status', $this->publicUrl($website).'/?rest_route=/webstamp/v1/status'] as $index => $agentUrl) {
                try {
                    $agent = $this->client->fetchJson($agentUrl, $website->agent_token_encrypted);
                    if (! is_string($agent['wordpress_version'] ?? null) || trim($agent['wordpress_version']) === '') {
                        throw new \RuntimeException('The website agent response did not contain its WordPress identity.');
                    }
                    $detailMetrics['agent_endpoint'] = $index === 0 ? 'pretty' : 'canonical';
                    $agentReached = true;
                    break;
                } catch (Throwable) {
                    // The canonical rest_route endpoint remains valid when the host cannot serve pretty permalinks.
                }
            }
            if ($agentReached) {
                $allowed = ['wordpress_version', 'php_version', 'plugin_count', 'plugin_updates', 'theme_updates', 'database_size_bytes', 'site_health_status', 'last_successful_backup_at', 'backup_status'];
                $metrics = [...$metrics, ...array_intersect_key($agent, array_flip($allowed))];
                $detailMetrics = [...$detailMetrics, ...array_intersect_key($agent, array_flip(['active_theme', 'active_theme_version', 'active_plugin_count', 'inactive_plugin_count', 'core_updates', 'wp_cron_status', 'maintenance_mode', 'backup_source']))];
                if (array_key_exists('performance_score', $agent)) $detailMetrics['agent_reported_performance_score'] = $agent['performance_score'];
            } else {
                $errors[] = 'WordPress agent status is unavailable.';
            }
        }

        $hostingSynced = false;
        if ($type === 'full' && $website->hosting_enabled && $website->hostingServer) {
            try {
                $hostingMetrics = $this->hosting->for($website->hostingServer)->accountMetrics($website->hostingServer, $website);
                $metrics = [...$metrics, ...array_intersect_key($hostingMetrics, array_flip(['disk_used_bytes', 'disk_limit_bytes', 'bandwidth_used_bytes', 'bandwidth_limit_bytes']))];
                $this->storeHostingMetrics($website, $hostingMetrics); $hostingSynced = true;
            } catch (Throwable) { $errors[] = 'Hosting usage is unavailable.'; }
        }

        $check = WebsiteHealthCheck::create([
            ...$metrics, 'website_id' => $website->id, 'checked_at' => $now, 'availability_checked_at' => $now, 'check_type' => $type,
            'http_status' => $httpStatus, 'response_time_ms' => $responseTime, 'uptime_status' => $availability,
            'ssl_status' => $ssl['status'] ?? 'unknown', 'ssl_expires_at' => $ssl['expires_at'] ?? null, 'ssl_checked_at' => $ssl ? $now : null,
            'ssl_days_remaining' => $ssl['days_remaining'] ?? null, 'ssl_error_reason' => $ssl['error_reason'] ?? null,
            'wordpress_checked_at' => $agentReached ? $now : null,
            'backup_checked_at' => $agentReached && (array_key_exists('backup_status', $metrics) || array_key_exists('last_successful_backup_at', $metrics)) ? $now : null,
            'performance_checked_at' => null,
            'hosting_synced_at' => $hostingSynced ? $now : null, 'overall_status' => 'unknown', 'warnings' => $warnings, 'errors' => $errors, 'metrics' => $detailMetrics,
        ]);
        $agentState = $agentReached
            ? ['agent_last_seen_at' => $now, 'agent_last_failed_at' => null, 'monitoring_enabled' => true]
            : ($agentAttempted ? ['agent_last_failed_at' => $now] : []);
        $website->update(['last_checked_at' => $now, 'consecutive_failures' => $failures, ...$agentState]);
        $website->refresh(); $snapshot = $this->snapshots->for($website);
        $check->update(['overall_status' => $snapshot['overall_status']]); $website->update(['status' => $snapshot['overall_status']]);

        $this->incidents->sync($website, 'website_offline', $availability === 'offline', 'critical', 'Website offline', 'Repeated external monitoring checks could not reach the website.');
        $this->incidents->sync($website, 'ssl_problem', in_array($ssl['status'] ?? null, ['invalid', 'expired'], true), 'critical', 'SSL problem', 'The public HTTPS certificate needs attention.');
        $updates = (($metrics['plugin_updates'] ?? 0) + ($metrics['theme_updates'] ?? 0) + (int) ($detailMetrics['core_updates'] ?? 0)) > 0;
        if ($agentReached && ! $website->isCustomCode()) $this->incidents->sync($website, 'updates_available', $updates, 'warning', 'Updates available', 'WordPress plugins, themes or core need maintenance.');
        if ($agentReached && $website->isCustomCode()) {
            $critical = collect(data_get($detailMetrics, 'cms.issues', []))->where('level', 'critical')->pluck('message')->implode(' ');
            $this->incidents->sync($website, 'site_setup_problem', $critical !== '', 'warning', 'Website setup problem', $critical ?: 'The website reported a setup problem.');
        }
        return $check->fresh();
    }

    /**
     * Writes ws-config.php back onto a custom code site's Krystal hosting when the site says it is missing.
     * At most once every 6 hours per site, so a site whose files live somewhere else isn't rewritten on every check.
     */
    private function restoreCustomSiteConfig(Website $website): bool
    {
        $website->loadMissing(['hostingServer', 'hostingAccount']);
        if (! $website->agent_token_hash || ! $website->hasVerifiedHostingConnection()) return false;
        $recent = WebsiteActivity::where('website_id', $website->id)->where('type', 'site_config_restored')->where('performed_at', '>=', now()->subHours(6))->exists();
        if ($recent) return false;
        try {
            $writer = app(CustomSiteConfigWriter::class);
            $writer->write($website->hostingServer, $website->hostingAccount, $writer->configFor($website));
        } catch (Throwable) {
            return false;
        }
        WebsiteActivity::create(['website_id' => $website->id, 'type' => 'site_config_restored', 'title' => 'Website connection settings restored',
            'description' => 'The website said its ws-config.php was missing, so the CRM wrote it again to the hosting account.', 'performed_at' => now(), 'visible_to_customer' => false]);

        return true;
    }

    /**
     * Keeps only the expected, non-personal fields from a Web Stamp CMS /ws-agent response (counts, dates and yes/no checks).
     */
    private function customSiteMetrics(array $agent): array
    {
        $int = fn ($value) => is_numeric($value) ? max(0, (int) $value) : null;
        $date = fn ($value) => is_string($value) && strtotime($value) ? \Carbon\Carbon::parse($value)->toIso8601String() : null;
        $text = fn ($value, int $max = 100) => is_string($value) ? mb_substr(trim(strip_tags($value)), 0, $max) : null;
        $setupKeys = ['analytics_tracking', 'analytics_stats', 'search_console', 'smtp_email', 'quote_email', 'privacy_policy', 'backups', 'admin_account'];

        return [
            'cms_version' => $text($agent['cms_version'] ?? null, 30),
            'agent_version' => $text($agent['agent_version'] ?? null, 30),
            'php_version' => $text($agent['php_version'] ?? null, 50),
            'site_url' => $text($agent['site_url'] ?? null, 255),
            'environment' => in_array($agent['environment'] ?? null, ['live', 'staging'], true) ? $agent['environment'] : null,
            'indexable' => isset($agent['indexable']) ? (bool) $agent['indexable'] : null,
            'tracking_active' => isset($agent['tracking_active']) ? (bool) $agent['tracking_active'] : null,
            'storage' => [
                'data_bytes' => $int(data_get($agent, 'storage.data_bytes')),
                'uploads_bytes' => $int(data_get($agent, 'storage.uploads_bytes')),
                'disk_free_bytes' => $int(data_get($agent, 'storage.disk_free_bytes')),
            ],
            'content' => [
                'published_pages' => $int(data_get($agent, 'content.published_pages')),
                'last_edited_at' => $date(data_get($agent, 'content.last_edited_at')),
                'last_backup_at' => $date(data_get($agent, 'content.last_backup_at')),
            ],
            'leads' => [
                'total' => $int(data_get($agent, 'leads.total')),
                'last_7_days' => $int(data_get($agent, 'leads.last_7_days')),
                'last_30_days' => $int(data_get($agent, 'leads.last_30_days')),
                'unread' => $int(data_get($agent, 'leads.unread')),
                'email_failures_30_days' => $int(data_get($agent, 'leads.email_failures_30_days')),
                'last_received_at' => $date(data_get($agent, 'leads.last_received_at')),
            ],
            'setup' => collect($setupKeys)->mapWithKeys(fn ($key) => [$key => (bool) data_get($agent, "setup.{$key}", false)])->all(),
            'issues' => collect(is_array($agent['issues'] ?? null) ? $agent['issues'] : [])
                ->filter(fn ($issue) => is_array($issue) && is_string($issue['message'] ?? null))
                ->take(20)
                ->map(fn ($issue) => [
                    'key' => $text($issue['key'] ?? 'issue', 60),
                    'level' => in_array($issue['level'] ?? null, ['critical', 'warning', 'info'], true) ? $issue['level'] : 'info',
                    'message' => $text($issue['message'], 300),
                ])->values()->all(),
        ];
    }

    private function storeHostingMetrics(Website $website, array $hostingMetrics): void
    {
        if (! $website->hostingAccount) return;
        $fields = ['disk_used_bytes', 'disk_limit_bytes', 'bandwidth_used_bytes', 'bandwidth_limit_bytes', 'inode_used', 'inode_limit', 'database_count', 'database_usage_bytes', 'mailbox_count', 'mailbox_usage_bytes', 'php_version', 'ssl_status', 'ssl_issuer', 'ssl_expires_at', 'resource_limits', 'dns'];
        $website->hostingAccount->update([...array_intersect_key($hostingMetrics, array_flip($fields)), 'last_metrics_synced_at' => now()]);
        HostingMetricSnapshot::create(['hosting_account_id' => $website->hostingAccount->id, 'website_id' => $website->id, 'status' => $hostingMetrics['hosting_status'] ?? $website->hostingAccount->status, ...array_intersect_key($hostingMetrics, array_flip(['disk_used_bytes', 'disk_limit_bytes', 'bandwidth_used_bytes', 'bandwidth_limit_bytes', 'inode_used', 'inode_limit'])), 'metrics' => collect($hostingMetrics)->except(['disk_used_bytes', 'disk_limit_bytes', 'bandwidth_used_bytes', 'bandwidth_limit_bytes', 'inode_used', 'inode_limit'])->all(), 'captured_at' => now()]);
    }

    private function publicUrl(Website $website): string
    {
        $loginUrl = trim((string) $website->login_url); $scheme = strtolower((string) parse_url($loginUrl, PHP_URL_SCHEME));
        if (! in_array($scheme, ['http', 'https'], true)) $scheme = 'https';
        $domain = trim((string) $website->domain); $host = parse_url(str_contains($domain, '://') ? $domain : "{$scheme}://{$domain}", PHP_URL_HOST) ?: parse_url($loginUrl, PHP_URL_HOST); $port = parse_url($loginUrl, PHP_URL_PORT);
        return $scheme.'://'.$host.($port ? ':'.$port : '');
    }
}
