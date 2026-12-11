<?php
/* Web Stamp CRM status endpoint: GET /ws-agent
   Read-only. Answers only when the request carries the site's CRM token (X-WebStamp-Token or Authorization: Bearer).
   The CRM writes the token's SHA-256 hash into ws-config.php ('crm_agent_token_hash'), so the token itself never sits on the site.
   It never returns names, emails, phone numbers, message text, passwords or API keys: only counts, dates and yes/no checks. */
declare(strict_types=1);

const WS_AGENT_VERSION = '1.0.0';

function crm_agent_respond(): void {
  header('Content-Type: application/json; charset=utf-8');
  header('Cache-Control: no-store');
  header('X-Robots-Tag: noindex, nofollow');

  $hash = strtolower(trim((string)cfg('crm_agent_token_hash')));
  if (!preg_match('/^[a-f0-9]{64}$/', $hash)) { http_response_code(404); echo '{"error":"not_configured"}'; return; }

  $provided = (string)($_SERVER['HTTP_X_WEBSTAMP_TOKEN'] ?? '');
  if ($provided === '') {
    $auth = (string)($_SERVER['HTTP_AUTHORIZATION'] ?? $_SERVER['REDIRECT_HTTP_AUTHORIZATION'] ?? '');
    if (stripos($auth, 'Bearer ') === 0) $provided = trim(substr($auth, 7));
  }
  if ($provided === '' || !hash_equals($hash, hash('sha256', $provided))) {
    usleep(250000); // slow down guessing
    http_response_code(401); echo '{"error":"unauthorised"}'; return;
  }

  echo json_encode(crm_agent_status(), JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
}

function crm_agent_status(): array {
  $staging = is_staging();
  $settings = content()['settings'] ?? [];
  $site = content()['site'] ?? [];
  $integ = function_exists('integ') ? integ() : ['email' => [], 'analytics' => [], 'search' => []];

  /* Leads: quote/contact form copies kept in data/messages (counts and dates only). */
  $now = time(); $week = $now - 7 * 86400; $month = $now - 30 * 86400;
  $leads = ['total' => 0, 'last_7_days' => 0, 'last_30_days' => 0, 'unread' => 0, 'email_failures_30_days' => 0, 'last_received_at' => null];
  $latest = 0;
  foreach (glob(WS_DATA . '/messages/*.json') ?: [] as $f) {
    $m = json_read($f, null);
    if (!is_array($m)) continue;
    $t = strtotime((string)($m['date'] ?? '')) ?: (int)@filemtime($f);
    $leads['total']++;
    if ($t >= $week) $leads['last_7_days']++;
    if ($t >= $month) { $leads['last_30_days']++; if (array_key_exists('emailed', $m) && !$m['emailed']) $leads['email_failures_30_days']++; }
    if (empty($m['read'])) $leads['unread']++;
    if ($t > $latest) $latest = $t;
  }
  if ($latest) $leads['last_received_at'] = date('c', $latest);

  /* Setup checks */
  $email = $integ['email'] ?? [];
  $smtp = ($email['method'] ?? '') === 'smtp2go' && ($email['api_key'] ?? '') !== '' && filter_var($email['sender_email'] ?? '', FILTER_VALIDATE_EMAIL);
  $quoteEmail = (bool)filter_var(trim((string)($site['email'] ?? '')), FILTER_VALIDATE_EMAIL);
  $gaId = trim((string)($settings['analytics_id'] ?? ''));
  $gaStats = trim((string)($integ['analytics']['property_id'] ?? '')) !== '' && !empty($integ['analytics']['service_account']);
  $gsc = !empty($integ['search']['verified']) || trim((string)($integ['search']['site'] ?? '')) !== '';
  $privacy = function_exists('privacy_post') ? privacy_post() !== null : false;
  $backups = glob(WS_DATA . '/backups/content-*.json') ?: [];
  $lastBackup = 0; foreach ($backups as $b) $lastBackup = max($lastBackup, (int)@filemtime($b));
  $adminReady = json_read(WS_DATA . '/users.json', []) !== [];
  $lastEdit = (int)@filemtime(WS_DATA . '/content.json');
  foreach (glob(WS_DATA . '/posts/*.json') ?: [] as $p) $lastEdit = max($lastEdit, (int)@filemtime($p));

  $setup = [
    'analytics_tracking' => $gaId !== '',
    'analytics_stats' => $gaStats,
    'search_console' => $gsc,
    'smtp_email' => (bool)$smtp,
    'quote_email' => $quoteEmail,
    'privacy_policy' => $privacy,
    'backups' => $backups !== [],
    'admin_account' => $adminReady,
  ];

  /* Issues the CRM shows (level: critical | warning | info). Kept short and plain. */
  $issues = [];
  $add = function (string $key, string $level, string $message) use (&$issues) { $issues[] = ['key' => $key, 'level' => $level, 'message' => $message]; };
  if (!$staging && !empty($settings['discourage_search'])) $add('search_discouraged', 'critical', 'Live site is hidden from search engines (General settings → Discourage search engines).');
  if (!$staging && $gaId === '') $add('analytics_missing', 'warning', 'No Google Analytics ID is set, so visits are not being recorded.');
  if (!$quoteEmail) $add('quote_email_missing', 'warning', 'No email address is set for quote requests.');
  if (!$smtp) $add('smtp_missing', 'warning', 'Email is sent with basic server mail; connect SMTP2GO so form emails arrive reliably.');
  if ($leads['email_failures_30_days'] > 0) $add('email_failures', 'warning', $leads['email_failures_30_days'] . ' form email(s) failed to send in the last 30 days.');
  if (!$privacy) $add('privacy_missing', 'warning', 'No published privacy policy is linked in the footer.');
  if (!$staging && !$gsc) $add('search_console_missing', 'info', 'Google Search Console is not connected.');
  if (!$adminReady) $add('admin_not_set_up', 'warning', 'The website admin has not been set up yet (/ws-admin).');

  return [
    'platform' => 'webstamp-cms',
    'agent_version' => WS_AGENT_VERSION,
    'cms_version' => defined('WS_VERSION') ? WS_VERSION : null,
    'php_version' => PHP_VERSION,
    'site_name' => function_exists('site_name') ? site_name() : '',
    'site_url' => (string)cfg('site_url'),
    'environment' => $staging ? 'staging' : 'live',
    'indexable' => !no_index_site(),
    'tracking_active' => function_exists('tracking_on') ? tracking_on() : ($gaId !== '' && !no_index_site()),
    'storage' => [
      'data_bytes' => crm_agent_dir_size(WS_DATA),
      'uploads_bytes' => crm_agent_dir_size(WS_UPLOADS),
      'disk_free_bytes' => ($free = @disk_free_space(WS_ROOT)) === false ? null : (int)$free,
    ],
    'content' => [
      'published_pages' => function_exists('all_posts') ? count(all_posts(true)) : null,
      'last_edited_at' => $lastEdit ? date('c', $lastEdit) : null,
      'last_backup_at' => $lastBackup ? date('c', $lastBackup) : null,
    ],
    'leads' => $leads,
    'setup' => $setup,
    'issues' => $issues,
    'generated_at' => date('c'),
  ];
}

/** Total size of a folder (stops after 20,000 files so a huge uploads folder can't slow the check down). */
function crm_agent_dir_size(string $dir): ?int {
  if (!is_dir($dir)) return null;
  $total = 0; $n = 0;
  try {
    $it = new RecursiveIteratorIterator(new RecursiveDirectoryIterator($dir, FilesystemIterator::SKIP_DOTS));
    foreach ($it as $f) { if ($f->isFile()) $total += $f->getSize(); if (++$n > 20000) break; }
  } catch (Throwable $e) { return null; }
  return $total;
}
