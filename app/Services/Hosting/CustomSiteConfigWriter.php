<?php

namespace App\Services\Hosting;

use App\Contracts\CpanelUapiClient;
use App\Models\HostingAccount;
use App\Models\HostingServer;
use App\Models\Website;
use RuntimeException;

/**
 * Writes public_html/ws-config.php for a custom code (Web Stamp CMS) website.
 *
 * The file tells the site its live address, whether it is a development copy (hidden from Google, tracking paused),
 * which old hosts to redirect after launch, and the SHA-256 hash of its CRM token so /ws-agent can authenticate the CRM.
 * It is written through cPanel UAPI (Fileman::save_file_content) over the WHM API, so no SSH access is needed.
 * The plain token never leaves the CRM.
 */
class CustomSiteConfigWriter
{
    public const FILE = 'ws-config.php';

    public function __construct(private readonly CpanelUapiClient $uapi) {}

    /** The settings a website should have right now, from its CRM record. */
    public function configFor(Website $website): array
    {
        $live = $website->environment === 'production';
        $domain = $live ? ($website->production_domain ?: $website->current_domain ?: $website->domain) : ($website->development_domain ?: $website->current_domain ?: $website->domain);
        $redirects = $live && $website->went_live_at && $website->development_domain && $website->development_domain !== $domain ? [$website->development_domain] : [];

        return $this->build((string) $domain, ! $live, $redirects, (string) $website->agent_token_hash);
    }

    public function build(string $domain, bool $staging, array $redirectHosts, string $tokenHash): array
    {
        $domain = $this->domain($domain);
        if (! preg_match('/^[a-f0-9]{64}$/', $tokenHash)) {
            throw new RuntimeException('The website does not have a valid CRM connection token. Regenerate the token, then try again.');
        }

        return [
            'site_url' => 'https://'.$domain,
            'staging' => $staging,
            'redirect_hosts' => array_values(array_unique(array_map(fn ($host) => $this->domain((string) $host), $redirectHosts))),
            'crm_agent_token_hash' => $tokenHash,
        ];
    }

    /** The PHP file contents. var_export only ever emits quoted strings, booleans and arrays here, so the file is safe to require. */
    public function render(array $config): string
    {
        return "<?php\n"
            ."// Managed by the Web Stamp CRM: the live address, development mode and CRM connection for this website.\n"
            ."// The CRM replaces this file when it creates, launches or reconnects the site. Make lasting changes in the CRM.\n"
            .'return '.var_export($config, true).";\n";
    }

    public function write(HostingServer $server, HostingAccount $account, array $config): array
    {
        $home = $this->homeDirectory($server, $account);
        $this->uapi->call($server, $account, 'Fileman', 'save_file_content', [
            'dir' => $home.'/public_html',
            'file' => self::FILE,
            'content' => $this->render($config),
            'from_charset' => 'UTF-8',
            'to_charset' => 'UTF-8',
            'fallback' => 1,
        ]);

        return ['written' => true, 'path' => 'public_html/'.self::FILE, 'site_url' => $config['site_url'], 'staging' => $config['staging'], 'redirect_hosts' => $config['redirect_hosts']];
    }

    private function homeDirectory(HostingServer $server, HostingAccount $account): string
    {
        try {
            $home = (string) data_get($this->uapi->call($server, $account, 'Variables', 'get_user_information', ['name-1' => 'home']), 'result.data.home', '');
        } catch (RuntimeException) {
            $home = '';
        }
        if ($home === '' || ! str_starts_with($home, '/') || str_contains($home, '..')) {
            $home = '/home/'.strtolower($account->username);
        }

        return rtrim($home, '/');
    }

    private function domain(string $value): string
    {
        $value = strtolower(rtrim(trim($value), '.'));
        $host = parse_url(str_contains($value, '://') ? $value : "https://{$value}", PHP_URL_HOST) ?: $value;
        if (! preg_match('/^(?!-)(?:[a-z0-9-]{1,63}\.)+[a-z]{2,63}$/', $host)) {
            throw new RuntimeException('The website address is not a valid domain.');
        }

        return $host;
    }
}
