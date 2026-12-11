# Web Stamp CMS: CRM status endpoint

Custom code websites built on the Web Stamp CMS report to the CRM through a read-only, token-protected endpoint, `GET /ws-agent`. Nothing needs installing per site beyond these files, and the CRM writes the connection settings itself.

## Add it to a Web Stamp CMS site

New sites copied from a current CMS build already include it. For an older site:

1. Copy `crm-agent.php` to the site's `inc/` folder.
2. In `inc/bootstrap.php`, after the `config.local.php` line, load the CRM-managed settings:
   ```php
   if (is_file(WS_ROOT . '/ws-config.php') && is_array($crm = require WS_ROOT . '/ws-config.php')) { $WS_CONFIG = array_merge($WS_CONFIG, $crm); unset($crm); }
   ```
   Add `'ws-agent', 'ws-config.php'` to `WS_RESERVED`.
3. In `index.php`, straight after `$path = $clean;`:
   ```php
   if ($path === 'ws-agent') { require __DIR__ . '/inc/crm-agent.php'; crm_agent_respond(); exit; }
   $redirectHosts = array_map('bare_host', (array)(cfg('redirect_hosts') ?? []));
   if ($redirectHosts && in_array(bare_host((string)($_SERVER['HTTP_HOST'] ?? '')), $redirectHosts, true) && empty(cfg('staging'))) {
     header('Location: ' . rtrim((string)cfg('site_url'), '/') . (($uri[0] ?? '/') === '/' ? $uri : '/'), true, 301);
     exit;
   }
   ```
4. In `.htaccess`, after the dot-file rule: `RewriteRule ^ws-config\.php$ - [F,L]`.

The SM Gardening and Roofing site (`Clients/SM Gargen & Roofs/smgr-website`) is the reference copy.

## ws-config.php

Written by the CRM into `public_html/`: on creation (development address, `staging => true`), on Go Live (live address, `staging => false`, the old development host in `redirect_hosts`) and when you choose **Connect monitoring**. It holds only the SHA-256 hash of the CRM token, never the token itself. If the CRM can't reach the hosting, it shows the file contents to upload by hand.

## What the endpoint returns

CMS and PHP versions, live or development mode, search visibility and tracking, storage used, published pages, last edit and backup, lead counts (7 and 30 days, unread, last received, failed form emails), setup checks (Analytics, Search Console, SMTP2GO, quote email, privacy policy, backups, admin account) and a list of issues. It returns no names, emails, phone numbers, message text, passwords or API keys.
