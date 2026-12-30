<!DOCTYPE html>
<html lang="en" data-theme="light" data-font="inter" data-density="compact" data-radius="default" data-sidebar="light" data-nav-labels="on" data-motion="on">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>WebStamp CRM</title>
        <link rel="icon" type="image/x-icon" href="/favicon.ico?v=2">
        <link rel="icon" type="image/png" sizes="60x60" href="/favicon.png?v=2">
        <link rel="apple-touch-icon" href="/favicon.png?v=2">
        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Manrope:wght@400;500;600;700&family=DM+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
        @vite(['resources/css/app.css', 'resources/js/app.js'])
    </head>
    <body data-auth="guest">
        <script>
            try {
                if (localStorage.getItem('auth_token')) document.body.dataset.booting = 'true';
                var storedTheme = localStorage.getItem('theme_preference');
                if (storedTheme) document.documentElement.dataset.theme = storedTheme;
            } catch (e) {}
        </script>
        <div class="app-loader" role="status" aria-live="polite">
            <div class="app-loader-inner">
                <div class="app-loader-spinner" aria-hidden="true"></div>
                <div class="app-loader-text">Loading your account…</div>
            </div>
        </div>
        <div class="ambient-gradient"></div>

        <div class="auth-shell guest-only">
            <div class="auth-card">
                <div class="auth-theme">
                    <button class="btn btn-ghost" type="button" data-theme-toggle>
                        <span class="theme-label">Light</span>
                    </button>
                </div>
                <div class="auth-brand">
                    <div class="logo-dot"></div>
                    <div>
                        <div class="brand-title">WebStamp CRM</div>
                        <div class="brand-subtitle">Client portal & invoicing suite</div>
                    </div>
                </div>

                <div class="auth-panel">
                    <div id="login-intro">
                        <h1>Welcome back</h1>
                        <p>Sign in to manage customers, subscriptions, and invoices.</p>
                    </div>
                    <div id="forgot-password-intro" hidden>
                        <h1>Reset password</h1>
                        <p>Enter your customer portal email and we will send you a reset link.</p>
                    </div>
                    <div id="reset-password-intro" hidden>
                        <h1>Choose a new password</h1>
                        <p>Enter and confirm your new customer portal password.</p>
                    </div>

                    <form id="login-form" class="form-stack">
                        <label class="field">
                            <span>Email</span>
                            <input type="email" name="email" placeholder="you@company.com" required>
                        </label>
                        <label class="field">
                            <span>Password</span>
                            <input type="password" name="password" placeholder="********" required>
                        </label>
                        <button type="button" class="auth-link" id="forgot-password-link">forgotten password?</button>
                        <div id="login-error" class="form-error"></div>
                        <button type="submit" class="btn btn-primary">Sign in</button>
                        <div class="form-hint">
                            Demo: admin@example.com / password
                        </div>
                    </form>

                    <form id="forgot-password-form" class="form-stack" hidden>
                        <label class="field">
                            <span>Email</span>
                            <input type="email" name="email" placeholder="you@company.com" required>
                        </label>
                        <div id="forgot-password-status" class="form-hint"></div>
                        <button type="submit" class="btn btn-primary">Send reset link</button>
                        <button type="button" class="auth-link" id="forgot-password-back">Back to sign in</button>
                    </form>

                    <form id="reset-password-form" class="form-stack" hidden>
                        <input type="hidden" name="token">
                        <label class="field">
                            <span>Email</span>
                            <input type="email" name="email" required>
                        </label>
                        <label class="field">
                            <span>New password</span>
                            <input type="password" name="password" minlength="8" required>
                        </label>
                        <label class="field">
                            <span>Confirm new password</span>
                            <input type="password" name="password_confirmation" minlength="8" required>
                        </label>
                        <div id="reset-password-status" class="form-hint"></div>
                        <button type="submit" class="btn btn-primary">Reset password</button>
                        <button type="button" class="auth-link" id="reset-password-back">Back to sign in</button>
                    </form>
                </div>
            </div>
        </div>

        <div class="app-shell auth-only">
            <aside class="sidebar">
                <div class="sidebar-header">
                    <div class="logo-dot"></div>
                    <div class="sidebar-brand-text">
                        <div class="brand-title">WebStamp</div>
                        <div class="brand-subtitle">CRM Suite</div>
                    </div>
                </div>
                <nav class="nav-stack">
                    <a href="#" class="nav-item active" data-view="dashboard" title="Dashboard"><svg class="nav-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/></svg><span class="nav-label">Dashboard</span></a>
                    <a href="#" class="nav-item staff-only" data-view="tasks" title="Tasks"><svg class="nav-icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="m8 12 3 3 5-6"/></svg><span class="nav-label">Tasks</span></a>
                    <a href="#" class="nav-item staff-member-only" data-view="monthly-tasks" title="Monthly Tasks"><svg class="nav-icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/><path d="m9 16 2 2 4-4"/></svg><span class="nav-label">Monthly Tasks</span></a>
                    <div class="nav-section staff-only">Sales</div>
                    <a href="#" class="nav-item staff-only" data-view="customers" title="Customers"><svg class="nav-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg><span class="nav-label">Customers</span></a>
                    <a href="#" class="nav-item staff-only" data-view="lead-discovery" title="Lead Discovery"><svg class="nav-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/><path d="M11 8v6M8 11h6"/></svg><span class="nav-label">Lead Discovery</span></a>
                    <a href="#" class="nav-item staff-only" data-view="revenue-opportunities" title="Revenue Opportunities"><svg class="nav-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m22 7-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/></svg><span class="nav-label">Revenue Opportunities</span></a>
                    <a href="#" class="nav-item staff-only" data-view="proposals" title="Proposals"><svg class="nav-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h5"/></svg><span class="nav-label">Proposals</span></a>
                    <a href="#" class="nav-item staff-only" data-view="seo-reports" title="SEO Reports"><svg class="nav-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 6-6"/><path d="M15 8h5v5"/></svg><span class="nav-label">SEO Reports</span></a>
                    <a href="#" class="nav-item staff-only" data-view="social-reports" title="Social Reports"><svg class="nav-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.59 13.51 6.83 3.98M15.41 6.51l-6.82 3.98"/></svg><span class="nav-label">Social Reports</span></a>
                    <div class="nav-section staff-only">Delivery</div>
                    <a href="#" class="nav-item staff-only" data-view="jobs" title="Jobs"><svg class="nav-icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/><path d="M2 13h20"/></svg><span class="nav-label">Jobs</span></a>
                    <a href="#" class="nav-item staff-only" data-view="websites" title="Websites"><svg class="nav-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg><span class="nav-label">Websites</span></a>
                    <div class="nav-section staff-only">Finance</div>
                    <a href="#" class="nav-item staff-only" data-view="invoices" title="Invoices"><svg class="nav-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 2v20l3-2 3 2 2-2 2 2 3-2 3 2V2l-3 2-3-2-2 2-2-2-3 2z"/><path d="M8 8h8M8 12h8M8 16h5"/></svg><span class="nav-label">Invoices</span></a>
                    <a href="#" class="nav-item staff-only" data-view="subscriptions" title="Subscriptions"><svg class="nav-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12a9 9 0 0 1-15.5 6.2L3 16"/><path d="M3 21v-5h5"/><path d="M3 12a9 9 0 0 1 15.5-6.2L21 8"/><path d="M21 3v5h-5"/></svg><span class="nav-label">Subscriptions</span></a>
                    <a href="#" class="nav-item staff-only" data-view="costs" title="Costs"><svg class="nav-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/><path d="M21 9h-6a3 3 0 0 0 0 6h6z"/></svg><span class="nav-label">Costs</span></a>
                    <a href="#" class="nav-item admin-only" data-view="monthly-finance" title="Monthly Finance"><svg class="nav-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3v18h18"/><rect x="7" y="12" width="3" height="5"/><rect x="12" y="8" width="3" height="9"/><rect x="17" y="5" width="3" height="12"/></svg><span class="nav-label">Monthly Finance</span></a>
                    <div class="nav-section admin-only">Marketing</div>
                    <a href="#" class="nav-item admin-only" data-view="email-marketing" title="Email Marketing"><svg class="nav-icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg><span class="nav-label">Email Marketing</span></a>
                    <div class="nav-section admin-only">Team</div>
                    <a href="#" class="nav-item admin-only" data-view="staff-tracking" title="Staff"><svg class="nav-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/></svg><span class="nav-label">Staff</span></a>
                    <a href="#" class="nav-item customer-only" data-view="portal" title="My Portal"><svg class="nav-icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/></svg><span class="nav-label">My Portal</span></a>
                    <a href="#" class="nav-item customer-only" data-view="portal-websites" title="Websites"><svg class="nav-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg><span class="nav-label">Websites</span></a>
                    <a href="#" class="nav-item customer-only" data-view="portal-proposals" id="portal-proposals-nav" title="Proposals"><svg class="nav-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h5"/></svg><span class="nav-label">Proposals</span><span class="portal-forms-notification" id="portal-proposals-notification" aria-hidden="true" hidden></span></a>
                    <a href="#" class="nav-item customer-only" data-view="portal-forms" id="portal-forms-nav" title="Forms"><svg class="nav-icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M9 12h6M9 16h4"/></svg><span class="nav-label">Forms</span><span class="portal-forms-notification" id="portal-forms-notification" aria-hidden="true" hidden></span></a>
                    <a href="#" class="nav-item customer-only" data-view="portal-support" title="Support"><svg class="nav-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/><path d="m4.93 4.93 4.24 4.24M14.83 14.83l4.24 4.24M14.83 9.17l4.24-4.24M4.93 19.07l4.24-4.24"/></svg><span class="nav-label">Support</span></a>
                    <div class="nav-divider"></div>
                    <a href="#" class="nav-item staff-only" data-view="admin" title="Admin"><svg class="nav-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg><span class="nav-label">Admin</span></a>
                    <a href="#" class="nav-item customer-only" data-view="portal-admin" title="Admin"><svg class="nav-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg><span class="nav-label">Admin</span></a>
                    <button type="button" class="nav-item nav-logout" id="logout-button-mobile"><svg class="nav-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/></svg><span class="nav-label">Logout</span></button>
                </nav>
                <div class="sidebar-footer">
                    <div class="status-card" title="Sync status">
                        <span class="status-dot" aria-hidden="true"></span>
                        <span class="status-label">Sync</span>
                        <span class="status-value" id="sync-status">Connected</span>
                    </div>
                    <button type="button" class="sidebar-collapse" id="sidebar-collapse-toggle" aria-label="Collapse sidebar" aria-pressed="false" title="Collapse sidebar">
                        <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18"/></svg>
                    </button>
                </div>
            </aside>
            <main class="main">
                <header class="topbar">
                    <div class="topbar-left">
                        <button class="btn btn-ghost menu-toggle" id="mobile-menu-toggle" type="button" aria-label="Toggle menu" aria-expanded="false">
                            <span class="menu-icon" aria-hidden="true">
                                <span></span>
                                <span></span>
                                <span></span>
                            </span>
                            <span class="mobile-menu-notification" id="mobile-menu-notification" aria-hidden="true" hidden></span>
                        </button>
                        <div>
                            <div class="page-title" id="page-title">Dashboard</div>
                            <div class="page-subtitle" id="page-subtitle">Overview and performance snapshots.</div>
                        </div>
                    </div>
                    <div class="topbar-right">
                        <button class="btn btn-ghost" type="button" data-theme-toggle>
                            <span class="theme-label">Light</span>
                        </button>
                        <a href="#" class="logo-slot" data-go-view="admin" aria-label="Open admin settings">
                            <img id="brand-logo" alt="Brand logo" />
                        </a>
                        <div class="user-menu">
                            <div class="user-info">
                                <div class="user-name" id="user-name">User</div>
                                <div class="user-role" id="user-role">Role</div>
                            </div>
                            <button id="logout-button" class="btn btn-outline" type="button">Logout</button>
                        </div>
                    </div>
                </header>

                <section class="view staff-view active" data-view="dashboard">
                    <section class="panel-grid">
                        <div class="card highlight dashboard-tile" id="dashboard-tile-revenue">
                            <div class="card-label">Revenue this month</div>
                            <div class="card-value" id="dashboard-revenue">--</div>
                            <div class="card-meta">Invoices marked paid this month</div>
                        </div>
                        <div class="card dashboard-tile" id="dashboard-tile-costs">
                            <div class="card-label">Costs this month</div>
                            <div class="card-value" id="dashboard-costs">--</div>
                            <div class="card-meta">Total incurred costs this month</div>
                        </div>
                        <div class="card dashboard-tile" id="dashboard-tile-profit">
                            <div class="card-label">Profit this month</div>
                            <div class="card-value" id="dashboard-profit">--</div>
                            <div class="card-meta">Revenue this month minus costs this month</div>
                        </div>
                        <div class="card dashboard-tile" id="dashboard-tile-jobs">
                            <div class="card-label">Jobs</div>
                            <div class="card-value" data-stat="jobs">--</div>
                            <div class="card-meta">Open or invoiced</div>
                        </div>
                        <div class="card dashboard-tile" id="dashboard-tile-subscriptions">
                            <div class="card-label">Subscriptions</div>
                            <div class="card-value" data-stat="subscriptions">--</div>
                            <div class="card-meta">Recurring monthly</div>
                        </div>
                        <div class="card opportunity-metric-card dashboard-tile" id="dashboard-tile-potential-mrr">
                            <div class="card-label">Potential MRR</div>
                            <div class="card-value" id="dashboard-potential-mrr">--</div>
                            <div class="card-meta">Open recurring-revenue opportunities</div>
                        </div>
                        <div class="card opportunity-metric-card dashboard-tile" id="dashboard-tile-pipeline-value">
                            <div class="card-label">Pipeline value</div>
                            <div class="card-value" id="dashboard-opportunity-value">--</div>
                            <div class="card-meta">Potential project revenue</div>
                        </div>
                        <div class="card opportunity-metric-card dashboard-tile" id="dashboard-tile-open-opportunities">
                            <div class="card-label">Open opportunities</div>
                            <div class="card-value" id="dashboard-opportunity-count">--</div>
                            <div class="card-meta">Hosting, SEO, care plans and upsells</div>
                        </div>
                    </section>

                    <section class="content-grid">
                        <div class="card wide today-card">
                            <div class="card-header"><div><div class="card-title">Today</div><div class="card-subtitle">Your prioritised sales, delivery and finance actions</div></div><button class="btn btn-outline" id="today-refresh" type="button">Refresh</button></div>
                            <div id="today-action-feed" class="today-action-feed" aria-live="polite"><div class="table-empty">Loading today’s actions…</div></div>
                        </div>
                        <div class="card dashboard-chart-card">
                            <div class="card-header">
                                <div>
                                    <div class="card-title" id="dashboard-profit-chart-title">Weekly profit</div>
                                    <div class="card-subtitle" id="dashboard-profit-chart-range">Hover or tap the chart to see each week</div>
                                </div>
                                <div class="card-header-actions chart-controls">
                                    <div class="chart-metric-toggle" role="group" aria-label="Choose what the chart shows">
                                        <button type="button" class="active" aria-pressed="true" data-profit-metric="profit">Profit</button>
                                        <button type="button" aria-pressed="false" data-profit-metric="revenue">Revenue</button>
                                        <button type="button" aria-pressed="false" data-profit-metric="costs">Costs</button>
                                    </div>
                                    <div class="chart-year-nav" role="group" aria-label="Choose year">
                                        <button type="button" id="dashboard-profit-year-prev" aria-label="Previous year">&lsaquo;</button>
                                        <span id="dashboard-profit-year-label">{{ now()->year }}</span>
                                        <button type="button" id="dashboard-profit-year-next" aria-label="Next year">&rsaquo;</button>
                                    </div>
                                </div>
                            </div>
                            <div class="chart-stats" id="dashboard-profit-summary"></div>
                            <div id="dashboard-profit-chart" class="profit-chart">
                                <div class="ichart-empty">Loading weekly profit…</div>
                            </div>
                        </div>

                        <div class="card dashboard-chart-card" id="dashboard-website-card">
                            <div class="card-header">
                                <div>
                                    <div class="card-title" id="dashboard-website-title">Website traffic</div>
                                    <div class="card-subtitle" id="dashboard-website-subtitle">Loading…</div>
                                </div>
                                <div class="card-header-actions chart-controls">
                                    <div class="chart-metric-toggle" id="dashboard-website-range" role="group" aria-label="Choose period" hidden>
                                        <button type="button" class="active" aria-pressed="true" data-dashboard-website-range="28d">28 days</button>
                                        <button type="button" aria-pressed="false" data-dashboard-website-range="90d">90 days</button>
                                        <button type="button" aria-pressed="false" data-dashboard-website-range="month">This month</button>
                                        <button type="button" aria-pressed="false" data-dashboard-website-range="last_month">Last month</button>
                                    </div>
                                    <button class="btn btn-outline btn-small" id="dashboard-website-open" type="button" hidden>Open website</button>
                                    <button class="btn btn-outline btn-small" id="dashboard-website-change" type="button" aria-expanded="false" aria-controls="dashboard-website-picker">Change website</button>
                                </div>
                            </div>
                            <div class="dashboard-website-picker" id="dashboard-website-picker" hidden>
                                <label class="field">
                                    <span>Website to show on the dashboard</span>
                                    <select id="dashboard-website-select"><option value="">Loading websites…</option></select>
                                </label>
                            </div>
                            <div id="dashboard-website-body">
                                <div class="ichart-empty">Loading website traffic…</div>
                            </div>
                        </div>

                        <div class="card wide">
                            <div class="card-header">
                                <div>
                                    <div class="card-title">Recent invoices</div>
                                    <div class="card-subtitle">Latest billing activity</div>
                                </div>
                                <button class="btn btn-outline" data-go-view="invoices">Create invoice</button>
                            </div>
                            <div class="table" id="recent-invoices">
                                <div class="table-row table-header">
                                    <span>Invoice</span>
                                    <span>Status</span>
                                    <span>Amount</span>
                                    <span>Due</span>
                                </div>
                                <div class="table-row table-empty">
                                    <span>Loading invoices...</span>
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                </div>
                            </div>
                        </div>

                        <div class="card staff-only">
                            <div class="card-header">
                                <div>
                                    <div class="card-title">Quick actions</div>
                                    <div class="card-subtitle">Stay on top of work</div>
                                </div>
                            </div>
                            <div class="stack">
                                <button class="btn btn-primary" data-go-view="customers">Add customer</button>
                                <button class="btn btn-outline" data-go-view="jobs">Create job</button>
                                <button class="btn btn-outline" data-go-view="subscriptions">Start subscription</button>
                            </div>
                        </div>
                    </section>

                    <div class="dashboard-settings">
                        <button class="btn btn-outline" id="dashboard-settings-toggle" type="button" aria-expanded="false">Settings</button>
                        <div class="dashboard-settings-popover" id="dashboard-settings-popover" hidden>
                            <div class="dashboard-settings-title">Show tiles</div>
                            <label class="dashboard-settings-option"><input type="checkbox" id="dashboard-toggle-revenue" checked><span>Revenue</span></label>
                            <label class="dashboard-settings-option"><input type="checkbox" id="dashboard-toggle-costs" checked><span>Costs</span></label>
                            <label class="dashboard-settings-option"><input type="checkbox" id="dashboard-toggle-profit" checked><span>Profit</span></label>
                            <label class="dashboard-settings-option"><input type="checkbox" id="dashboard-toggle-jobs" checked><span>Jobs</span></label>
                            <label class="dashboard-settings-option"><input type="checkbox" id="dashboard-toggle-subscriptions" checked><span>Subscriptions</span></label>
                            <label class="dashboard-settings-option"><input type="checkbox" id="dashboard-toggle-potential-mrr" checked><span>Potential MRR</span></label>
                            <label class="dashboard-settings-option"><input type="checkbox" id="dashboard-toggle-pipeline-value" checked><span>Pipeline value</span></label>
                            <label class="dashboard-settings-option"><input type="checkbox" id="dashboard-toggle-open-opportunities" checked><span>Open opportunities</span></label>
                        </div>
                    </div>
                </section>

                <section class="view staff-view" data-view="lead-discovery">
                    <section class="content-grid lead-discovery-layout">
                        <div class="card">
                            <div class="card-header"><div><div class="card-title">Discover businesses</div><div class="card-subtitle">Search Google Places and import businesses as CRM leads.</div></div></div>
                            <form id="lead-discovery-form" class="form-stack">
                                <label class="field"><span>Business type or search</span><input name="query" placeholder="e.g. plumbers, restaurants, accountants" maxlength="200" required></label>
                                <label class="field"><span>Location</span><input name="location" placeholder="e.g. Norwich, Norfolk" maxlength="200" required></label>
                                <label class="field"><span>Maximum results</span><select name="limit"><option value="10">10</option><option value="20" selected>20</option><option value="40">40</option><option value="60">60</option></select></label>
                                <label class="check-row"><input type="checkbox" name="auto_audit" checked><span>Queue website audits automatically</span></label>
                                <div id="lead-discovery-status" class="form-hint"></div>
                                <button class="btn btn-primary" type="submit">Discover new leads</button>
                            </form>
                        </div>
                        <div class="card wide discovered-leads-card">
                            <div class="card-header"><div><div class="card-title" id="discovered-leads-title">Discovered leads</div><div class="card-subtitle" id="discovered-leads-subtitle">External businesses ready for review and conversion.</div></div><div class="card-header-actions"><button class="btn btn-outline" id="lead-discovery-contacted" type="button">Contacted</button><button class="btn btn-outline" id="lead-discovery-refresh" type="button">Refresh</button></div></div>
                            <div class="filters lead-contacted-filters" id="lead-contacted-filters" hidden>
                                <label class="field">
                                    <span>Contacted by</span>
                                    <select id="lead-contacted-user-filter">
                                        <option value="all">All users</option>
                                    </select>
                                </label>
                            </div>
                            <div class="table" id="discovered-leads-table">
                                <div class="table-row table-header discovered-leads"><span>Business</span><span>Website</span><span>Google</span><span>Contacted</span><span>Actions</span></div>
                                <div class="table-row table-empty discovered-leads"><span>No leads loaded.</span><span></span><span></span><span></span><span></span></div>
                            </div>
                        </div>
                        <div class="card wide discovery-runs-card">
                            <div class="card-header"><div><div class="card-title">Discovery activity</div><div class="card-subtitle">Queued searches and import results.</div></div></div>
                            <div class="table" id="lead-discovery-runs">
                                <div class="table-row table-header discovery-runs"><span>Search</span><span>Status</span><span>Found</span><span>New</span><span>Updated</span><span>Started</span><span>Actions</span></div>
                            </div>
                        </div>
                    </section>
                </section>

                <section class="view staff-view" data-view="lead-detail">
                    <section class="detail-grid lead-detail-grid">
                        <div class="card wide lead-detail-hero">
                            <div class="card-header">
                                <div><div class="card-title" id="lead-detail-title">Lead</div><div class="card-subtitle" id="lead-detail-category">Business intelligence</div></div>
                                <div class="card-header-actions">
                                    <button class="btn btn-outline" id="lead-detail-contacted" type="button">Mark contacted</button>
                                    <button class="btn btn-primary" id="lead-detail-convert" type="button">Convert to customer</button>
                                    <button class="btn btn-outline" id="lead-detail-audit" type="button">Re-run audit</button>
                                    <button class="btn btn-outline opportunity-delete" id="lead-detail-delete" type="button">Delete</button>
                                    <button class="btn btn-outline" id="lead-detail-back" type="button">Back to leads</button>
                                </div>
                            </div>
                            <div class="lead-detail-meta">
                                <div><div class="meta-label">Website</div><div class="meta-value" id="lead-detail-website">--</div></div>
                                <div><div class="meta-label">Phone</div><div class="meta-value" id="lead-detail-phone">--</div></div>
                                <div><div class="meta-label">Address</div><div class="meta-value" id="lead-detail-address">--</div></div>
                                <div><div class="meta-label">Google presence</div><div class="meta-value" id="lead-detail-google">--</div></div>
                            </div>
                        </div>

                        <div class="panel-grid lead-score-grid" id="lead-detail-scores">
                            <div class="card"><div class="card-label">Overall health</div><div class="card-value" data-score="overall">--</div><div class="card-meta">Latest website audit</div></div>
                            <div class="card"><div class="card-label">SEO</div><div class="card-value" data-score="seo">--</div><div class="card-meta">Search visibility</div></div>
                            <div class="card"><div class="card-label">Performance</div><div class="card-value" data-score="performance">--</div><div class="card-meta">Speed and page weight</div></div>
                            <div class="card"><div class="card-label">Accessibility</div><div class="card-value" data-score="accessibility">--</div><div class="card-meta">Usability and inclusion</div></div>
                            <div class="card"><div class="card-label">Security</div><div class="card-value" data-score="security">--</div><div class="card-meta">HTTPS and protection</div></div>
                        </div>

                        <div class="card wide" id="lead-detail-audit-summary">
                            <div class="card-header"><div><div class="card-title">Website audit overview</div><div class="card-subtitle" id="lead-detail-audit-date">No audit available</div></div></div>
                            <div class="lead-audit-facts" id="lead-detail-facts"></div>
                        </div>

                        <div class="card wide">
                            <div class="card-header"><div><div class="card-title">Issues and recommendations</div><div class="card-subtitle">What is wrong, why it matters, and how it could be improved.</div></div></div>
                            <div class="lead-findings" id="lead-detail-findings"><div class="table-empty">No audit findings available.</div></div>
                        </div>

                        <div class="card wide">
                            <div class="card-header"><div><div class="card-title">Audit history</div><div class="card-subtitle">Website health over time.</div></div></div>
                            <div class="table" id="lead-detail-history">
                                <div class="table-row table-header lead-audit-history"><span>Date</span><span>Status</span><span>Overall</span><span>SEO</span><span>Performance</span><span>Accessibility</span><span>Security</span></div>
                            </div>
                        </div>
                    </section>
                </section>

                <section class="view staff-view" data-view="revenue-opportunities">
                    <section class="panel-grid opportunity-summary-grid">
                        <div class="card highlight"><div class="card-label">Potential MRR</div><div class="card-value" id="opportunity-potential-mrr">--</div><div class="card-meta">Open monthly revenue</div></div>
                        <div class="card"><div class="card-label">Weighted MRR</div><div class="card-value" id="opportunity-weighted-mrr">--</div><div class="card-meta">Adjusted by confidence</div></div>
                        <div class="card"><div class="card-label">Project pipeline</div><div class="card-value" id="opportunity-project-value">--</div><div class="card-meta">Potential one-off work</div></div>
                        <div class="card"><div class="card-label">Renewals due</div><div class="card-value" id="opportunity-renewals">--</div><div class="card-meta">Next 30 days</div></div>
                    </section>
                    <section class="content-grid opportunity-layout">
                        <div class="card wide">
                            <div class="card-header">
                                <div><div class="card-title">Revenue opportunities</div><div class="card-subtitle">Turn customer needs into recurring and project revenue.</div></div>
                                <div class="card-header-actions">
                                    <button class="btn btn-danger opportunity-bulk-delete" id="opportunities-bulk-delete" type="button" hidden>Delete selected (0)</button>
                                    <button class="btn btn-outline" id="opportunities-bulk-edit" type="button">Bulk Edit</button>
                                    <button class="btn btn-outline admin-inline-only" id="opportunities-recommend" type="button">Find opportunities</button>
                                    <button class="btn btn-outline" id="opportunities-refresh" type="button">Refresh</button>
                                </div>
                            </div>
                            <div class="filters opportunity-filters">
                                <label class="field"><span>Status</span><select id="opportunities-filter-status"><option value="all">All open</option><option value="identified">Identified</option><option value="qualified">Qualified</option><option value="proposed">Proposed</option><option value="won">Won</option><option value="lost">Lost</option><option value="deferred">Deferred</option></select></label>
                                <label class="field"><span>Service</span><select id="opportunities-filter-type"><option value="all">All services</option><option value="hosting">Hosting</option><option value="seo">SEO</option><option value="care_plan">Care plan</option><option value="website_management">Website management</option><option value="new_website">New website</option><option value="upsell">Upsell</option><option value="retention">Retention</option></select></label>
                            </div>
                            <div class="table" id="opportunities-table">
                                <div class="table-row table-header opportunities"><span>Customer</span><span>Opportunity</span><span>Status</span><span>Project</span><span>MRR</span><span>Next action</span><span>Actions</span></div>
                                <div class="table-row table-empty opportunities"><span>Loading opportunities...</span><span></span><span></span><span></span><span></span><span></span><span></span></div>
                            </div>
                        </div>
                        <div class="card">
                            <div class="card-header"><div><div class="card-title" id="opportunity-form-title">New opportunity</div><div class="card-subtitle">Record a growth or retention opportunity.</div></div></div>
                            <form id="opportunity-form" class="form-stack">
                                <label class="field"><span>Customer</span><select name="customer_id" id="opportunity-customer-select" required></select></label>
                                <label class="field"><span>Service</span><select name="type" required><option value="hosting">Website Hosting</option><option value="seo">SEO Package</option><option value="care_plan">Website Care Plan</option><option value="website_management">Website Management</option><option value="new_website">New Website Build</option><option value="upsell">Upsell</option><option value="retention">Customer Retention</option></select></label>
                                <label class="field"><span>Title</span><input name="title" maxlength="200" required></label>
                                <div class="form-grid"><label class="field"><span>Project value</span><input name="estimated_project_value" type="number" min="0" step="0.01" value="0"></label><label class="field"><span>Monthly revenue</span><input name="estimated_monthly_revenue" type="number" min="0" step="0.01" value="0"></label></div>
                                <div class="form-grid"><label class="field"><span>Confidence</span><input name="confidence" type="number" min="0" max="100" value="50"></label><label class="field"><span>Status</span><select name="status"><option value="identified">Identified</option><option value="qualified">Qualified</option><option value="proposed">Proposed</option><option value="won">Won</option><option value="lost">Lost</option><option value="deferred">Deferred</option></select></label></div>
                                <label class="field"><span>Next action</span><input name="next_action_at" type="date"></label>
                                <label class="field"><span>Recommendation</span><textarea name="recommendation" rows="3"></textarea></label>
                                <label class="field"><span>Notes</span><textarea name="notes" rows="3"></textarea></label>
                                <div id="opportunity-form-status" class="form-hint"></div>
                                <div class="row-actions"><button class="btn btn-primary" type="submit">Save opportunity</button><button class="btn btn-outline" id="opportunity-form-cancel" type="button">Cancel</button></div>
                            </form>
                        </div>
                    </section>
                </section>

                <section class="view staff-view admin-only-view" data-view="monthly-finance">
                    <section class="content-grid monthly-finance-layout">
                        <div class="card">
                            <div class="card-header">
                                <div>
                                    <div class="card-title">Months</div>
                                    <div class="card-subtitle">From March to the current month.</div>
                                    <div class="monthly-finance-selected-month" id="monthly-finance-selected-month">--</div>
                                </div>
                                <button class="btn btn-outline" id="monthly-finance-refresh" type="button">Refresh</button>
                            </div>
                            <div id="monthly-finance-months" class="monthly-finance-months">
                                <div class="monthly-finance-empty">Loading months...</div>
                            </div>
                        </div>

                        <div class="monthly-finance-right">
                            <div class="monthly-finance-metrics">
                                <div class="card monthly-finance-card" id="monthly-finance-card-revenue">
                                    <div class="card-label">Revenue</div>
                                    <div class="card-value" id="monthly-finance-revenue">--</div>
                                    <div class="card-meta" id="monthly-finance-revenue-meta">Invoices marked paid this month</div>
                                </div>
                                <div class="card monthly-finance-card" id="monthly-finance-card-costs">
                                    <div class="card-label">Costs</div>
                                    <div class="card-value" id="monthly-finance-costs">--</div>
                                    <div class="card-meta" id="monthly-finance-costs-meta">Incurred and recurring costs</div>
                                </div>
                                <div class="card monthly-finance-card" id="monthly-finance-card-profit">
                                    <div class="card-label">Profit</div>
                                    <div class="card-value" id="monthly-finance-profit">--</div>
                                    <div class="card-meta" id="monthly-finance-profit-meta">Revenue minus costs</div>
                                </div>
                                <div class="card monthly-finance-card" id="monthly-finance-card-tax">
                                    <div class="card-label">Tax</div>
                                    <div class="card-value" id="monthly-finance-tax">--</div>
                                    <div class="card-meta" id="monthly-finance-tax-meta">20% of Profit</div>
                                </div>
                                <div class="card monthly-finance-card" id="monthly-finance-card-owed">
                                    <div class="card-label">Owed</div>
                                    <div class="card-value" id="monthly-finance-owed">--</div>
                                    <div class="card-meta" id="monthly-finance-owed-meta">Overdue unpaid invoices</div>
                                </div>
                            </div>
                            <div class="monthly-finance-settings">
                                <button class="btn btn-outline" id="monthly-finance-settings-toggle" type="button">Settings</button>
                                <div class="monthly-finance-settings-popover" id="monthly-finance-settings-popover" hidden>
                                    <div class="monthly-finance-settings-title">Show boxes</div>
                                    <label class="monthly-finance-settings-option">
                                        <input type="checkbox" id="monthly-finance-toggle-revenue" checked>
                                        <span>Revenue</span>
                                    </label>
                                    <label class="monthly-finance-settings-option">
                                        <input type="checkbox" id="monthly-finance-toggle-costs" checked>
                                        <span>Costs</span>
                                    </label>
                                    <label class="monthly-finance-settings-option">
                                        <input type="checkbox" id="monthly-finance-toggle-profit" checked>
                                        <span>Profit</span>
                                    </label>
                                    <label class="monthly-finance-settings-option">
                                        <input type="checkbox" id="monthly-finance-toggle-tax" checked>
                                        <span>Tax</span>
                                    </label>
                                    <label class="monthly-finance-settings-option">
                                        <input type="checkbox" id="monthly-finance-toggle-owed" checked>
                                        <span>Owed</span>
                                    </label>
                                </div>
                            </div>

                            <div class="card wide finance-range-card">
                                <div class="card-header">
                                    <div><div class="card-title">Finance by date range</div><div class="card-subtitle">Pick any dates and choose what to look at: revenue, costs, profit, tax or money owed.</div></div>
                                    <button class="btn btn-primary" id="finance-range-export" type="button" data-finance-export disabled>Export spreadsheet</button>
                                </div>
                                <form class="costs-range-controls" id="finance-range-form">
                                    <label class="field"><span>From</span><input type="date" id="finance-range-from" required></label>
                                    <label class="field"><span>To</span><input type="date" id="finance-range-to" required></label>
                                    <button class="btn btn-outline" type="submit">Show</button>
                                </form>
                                <div class="costs-range-presets" id="finance-range-presets">
                                    <button type="button" class="btn btn-outline btn-small" data-range-preset="this-month">This month</button>
                                    <button type="button" class="btn btn-outline btn-small" data-range-preset="last-month">Last month</button>
                                    <button type="button" class="btn btn-outline btn-small" data-range-preset="last-3-months">Last 3 months</button>
                                    <button type="button" class="btn btn-outline btn-small" data-range-preset="tax-year">This tax year</button>
                                    <button type="button" class="btn btn-outline btn-small" data-range-preset="last-tax-year">Last tax year</button>
                                </div>
                                <div class="finance-range-metric-row">
                                    <span class="finance-range-metric-label">Showing</span>
                                    <div class="segmented" role="radiogroup" aria-label="Finance figure to show" id="finance-range-metric">
                                        <label><input type="radio" name="finance-range-metric" value="revenue"><span>Revenue</span></label>
                                        <label><input type="radio" name="finance-range-metric" value="costs"><span>Costs</span></label>
                                        <label><input type="radio" name="finance-range-metric" value="profit" checked><span>Profit</span></label>
                                        <label><input type="radio" name="finance-range-metric" value="tax"><span>Tax</span></label>
                                        <label><input type="radio" name="finance-range-metric" value="owed"><span>Owed</span></label>
                                    </div>
                                </div>
                                <div class="costs-range-summary finance-range-summary" id="finance-range-summary">
                                    <button type="button" data-finance-metric="revenue"><span>Revenue</span><strong id="finance-range-revenue">--</strong></button>
                                    <button type="button" data-finance-metric="costs"><span>Costs</span><strong id="finance-range-costs">--</strong></button>
                                    <button type="button" data-finance-metric="profit"><span>Profit</span><strong id="finance-range-profit">--</strong></button>
                                    <button type="button" data-finance-metric="tax"><span>Tax (20% of profit)</span><strong id="finance-range-tax">--</strong></button>
                                    <button type="button" data-finance-metric="owed"><span>Owed</span><strong id="finance-range-owed">--</strong></button>
                                </div>
                                <div id="finance-range-status" class="form-hint"></div>

                                <div class="finance-range-section-title" id="finance-range-months-title">Month by month</div>
                                <div class="table" id="finance-range-months">
                                    <div class="table-row table-header finance-range-months"><span>Month</span><span>Amount</span><span></span></div>
                                    <div class="table-row table-empty finance-range-months"><span>Choose dates to see figures.</span><span></span><span></span></div>
                                </div>

                                <div class="finance-range-section-title" id="finance-range-items-title">Transactions</div>
                                <div class="table" id="finance-range-items">
                                    <div class="table-row table-header finance-range-items"><span>Date</span><span>Item</span><span>Detail</span><span>Amount</span></div>
                                    <div class="table-row table-empty finance-range-items"><span>Choose dates to see transactions.</span><span></span><span></span><span></span></div>
                                </div>
                                <div class="finance-range-footer">
                                    <span class="form-hint">Includes the totals, month-by-month figures and the transactions shown above.</span>
                                    <button class="btn btn-primary" id="finance-range-export-bottom" type="button" data-finance-export disabled>Export spreadsheet</button>
                                </div>
                            </div>
                        </div>
                    </section>
                </section>

                <section class="view staff-view" data-view="websites">
                    <section class="content-grid websites-workspace">
                        <div class="card wide websites-directory-card">
                            <div class="card-header"><div><div class="card-title">Your websites</div><div class="card-subtitle" id="websites-list-subtitle">Hosting, WordPress and monitoring shown as one clear website record.</div></div><div class="card-header-actions"><button class="btn btn-primary admin-only" id="manual-website-toggle" type="button">Create new website</button><button class="btn btn-outline admin-only" id="krystal-import-open" type="button">Connect existing Krystal site</button><button class="btn btn-outline" id="websites-unlinked-toggle" type="button">Needs attention</button><button class="btn btn-outline" id="websites-refresh" type="button">Refresh</button></div></div>
                            <div class="stats-grid" id="website-summary"><div class="stat-card"><span>Total</span><strong>—</strong></div><div class="stat-card"><span>Healthy</span><strong>—</strong></div><div class="stat-card"><span>Needs attention</span><strong>—</strong></div><div class="stat-card"><span>Offline</span><strong>—</strong></div></div>
                            <div class="filters"><label class="field"><span>Search</span><input id="websites-search" placeholder="Name or domain"></label><label class="field"><span>Status</span><select id="websites-status"><option value="">All statuses</option><option>healthy</option><option>attention</option><option>critical</option><option>unknown</option><option>paused</option></select></label></div>
                            <div class="site-card" id="website-agent-token-panel" hidden><div><div class="site-name" id="website-agent-token-title">Monitoring connection</div><div class="site-url" id="website-agent-token-site">Copy this token into WordPress → Settings → WebStamp Agent.</div><input id="website-agent-token-value" type="text" readonly aria-label="Website agent token"><textarea id="website-agent-config-value" rows="9" readonly hidden aria-label="ws-config.php contents" spellcheck="false" style="font-family:monospace;font-size:12px;width:100%;margin-top:8px"></textarea></div><div class="site-actions"><button class="btn btn-primary btn-small" id="website-agent-token-copy" type="button">Copy token</button><button class="btn btn-outline btn-small" id="website-agent-token-close" type="button">Close</button></div></div>
                            <div class="stack" id="websites-list"><div class="site-card"><div><div class="site-name">Loading websites…</div></div></div></div>
                        </div>

                        <div class="card wide admin-only krystal-import-card" id="krystal-import-panel" hidden>
                            <div class="card-header"><div><div class="card-title">Import websites from Krystal</div><div class="card-subtitle">We find the domains. You only choose the customer where a match is not already available.</div></div><div class="card-header-actions"><span class="connection-badge" id="krystal-connection-summary">Checking connection…</span><button class="btn btn-primary" id="hosting-sync" type="button">Scan Krystal</button><button class="btn btn-outline" id="krystal-import-close" type="button">Close</button></div></div>
                            <div class="website-setup-steps" aria-label="Website import steps"><div><span>1</span><strong>Scan Krystal</strong><small>Primary and addon domains</small></div><div><span>2</span><strong>Choose customer</strong><small>Only when we cannot match one</small></div><div><span>3</span><strong>Connect</strong><small>Hosting details are mapped automatically</small></div></div>
                            <div class="form-hint" id="krystal-import-summary">Select Scan Krystal to find websites.</div>
                            <div class="stack krystal-import-list" id="krystal-import-list"><div class="table-empty">No scan has been run yet.</div></div>
                            <details class="integration-settings">
                                <summary>Krystal connection settings</summary>
                                <div class="integration-settings-body">
                                    <div class="card-header"><div><div class="card-title">Krystal WHM connection</div><div class="card-subtitle">These settings apply once to the whole Websites section.</div></div><button class="btn btn-outline" id="hosting-test" type="button">Test connection</button></div>
                                    <form id="hosting-server-form" class="form-grid"><input name="id" type="hidden"><label class="field"><span>Connection name</span><input name="name" value="Krystal Trinity" required></label><label class="field"><span>WHM hostname</span><input name="hostname" placeholder="server.example.com" required></label><label class="field"><span>WHM reseller username</span><input name="username" autocomplete="off" required></label><label class="field"><span>WHM API token</span><input name="token" type="password" autocomplete="new-password" placeholder="Leave blank to keep saved token"></label><label class="field"><span>Development base domain</span><input name="development_base_domain" autocomplete="off" spellcheck="false" value="dev.web-stamp.co.uk" placeholder="dev.web-stamp.co.uk"><small>New development websites receive a unique subdomain here.</small></label><label class="field form-grid-wide"><span>SSH host fingerprint</span><input name="ssh_host_fingerprint" autocomplete="off" spellcheck="false" placeholder="SHA256:…"><small>Paste the verified SHA256 fingerprint for this Krystal server. This protects provisioning from connecting to an impersonated SSH server.</small></label><div class="form-hint form-grid-wide" id="hosting-server-status">Checking Krystal settings…</div><div class="form-grid-wide"><button class="btn btn-primary" type="submit">Save connection</button></div></form>
                                </div>
                            </details>
                        </div>

                        <div class="card wide" id="manual-website-panel" hidden>
                            <div class="card-header"><div><div class="card-title">Create a new website</div><div class="card-subtitle">Creates the CRM record and, after confirmation, runs the resumable Krystal setup pipeline.</div></div><button class="btn btn-outline" id="manual-website-close" type="button">Close</button></div>
                            <form id="managed-website-form" class="form-stack">
                                <label class="field"><span>Customer</span><select name="customer_id" id="managed-website-customer" required><option value="">Select customer</option></select></label>
                                <label class="field"><span>Website name</span><input name="name" required></label>
                                <label class="field"><span>Domain</span><input name="login_url" type="text" inputmode="url" autocapitalize="none" spellcheck="false" placeholder="example.co.uk" required></label>
                                <label class="field"><span>Environment</span><select name="environment"><option>production</option><option>staging</option><option>development</option></select></label>
                                <label class="field"><span>Hosting provider</span><select name="hosting_server_id" id="managed-website-server"><option value="">No hosting provisioning</option></select></label>
                                <label class="field"><span>Hosting package</span><select name="hosting_package_id" id="managed-website-package"><option value="">Select package</option></select></label>
                                <label class="field"><span>Website type</span><select name="website_type"><option value="wordpress">WordPress</option><option value="custom">Custom code (Web Stamp CMS)</option><option value="blank">Blank hosting</option></select></label>
                                <label class="field"><span>Provisioning profile</span><select name="wordpress_profile_id" id="managed-website-profile"><option value="">No profile</option></select></label>
                                <label class="check-row admin-only"><input name="create_cpanel_account" type="checkbox"><span>Create cPanel account (confirmation required)</span></label>
                                <label class="field"><span>GA4 Property ID</span><input name="google_analytics_property_id" placeholder="123456789"></label>
                                <label class="field"><span>Google Analytics dashboard URL</span><input name="google_analytics_dashboard_url" type="url" placeholder="https://analytics.google.com/..."></label>
                                <label class="field"><span>Website platform</span><select name="platform"><option value="">Not set</option><option value="wordpress">WordPress — monitoring plugin</option><option value="custom">Custom code (Web Stamp CMS) — built-in status endpoint</option><option value="other">Other — uptime and SSL only</option></select></label><label class="check-row"><input name="management_enabled" type="checkbox" checked><span>Managed by us</span></label><label class="check-row"><input name="hosting_enabled" type="checkbox"><span>Hosted by us</span></label>
                                <label class="field"><span>Internal notes</span><textarea name="notes" rows="3"></textarea></label>
                                <div class="form-hint" id="managed-website-status"></div><button class="btn btn-primary" type="submit">Save website</button>
                            </form>
                        </div>
                    </section>
                </section>

                <section class="view staff-view" data-view="website-detail">
                    <section class="content-grid website-detail-layout">
                        <div class="website-detail-toolbar">
                            <nav class="website-detail-tabs" aria-label="Website details"><button class="btn btn-primary" data-website-tab="overview">Overview</button><button class="btn btn-outline" data-website-tab="hosting">Hosting</button><button class="btn btn-outline" data-website-tab="wordpress" id="website-detail-platform-tab">WordPress</button><button class="btn btn-outline" data-website-tab="analytics">Analytics</button><button class="btn btn-outline" data-website-tab="issues">Issues <span class="website-tab-count" id="website-detail-issue-count" hidden></span></button><button class="btn btn-outline" data-website-tab="activity">Activity</button><button class="btn btn-outline" data-website-tab="settings">Settings</button></nav>
                            <button class="btn btn-ghost" id="website-detail-back" type="button">Back</button>
                        </div>
                        <div class="card website-hero">
                            <div class="website-hero-main">
                                <div class="website-hero-title"><h2 id="website-detail-title">Website</h2><span id="website-detail-environment"></span></div>
                                <div class="website-hero-links" id="website-detail-domain">Loading details…</div>
                                <div class="website-hero-status" id="website-detail-status" aria-live="polite"></div>
                            </div>
                            <div class="website-hero-actions"><span class="website-hero-links-actions" id="website-detail-actions"></span><button class="btn btn-outline admin-inline-only" id="website-go-live-open" type="button" hidden>Go Live</button><button class="btn btn-primary" id="website-detail-check" type="button">Check now</button></div>
                        </div>
                        <div class="website-overview" data-website-tab-panel="overview" id="website-detail-overview"></div>
                        <div class="card wide" data-website-tab-panel="analytics" hidden><div class="card-header"><div><div class="card-title">Traffic</div><div class="card-subtitle">Google Analytics 4 data, refreshed nightly.</div></div><div class="card-header-actions"><div class="analytics-range" id="website-analytics-range"><button class="btn btn-primary btn-small" type="button" data-analytics-range="28d">28 days</button><button class="btn btn-outline btn-small" type="button" data-analytics-range="90d">90 days</button><button class="btn btn-outline btn-small" type="button" data-analytics-range="month">This month</button><button class="btn btn-outline btn-small" type="button" data-analytics-range="last_month">Last month</button></div><button class="btn btn-outline btn-small" id="website-analytics-sync" type="button">Sync now</button><button class="btn btn-outline btn-small" id="website-analytics-backfill" type="button">Rebuild history</button></div></div><div id="website-analytics-panel-status" class="form-hint"></div><div class="analytics-tiles" id="website-analytics-tiles"></div><div class="analytics-chart" id="website-analytics-chart"></div><div class="analytics-breakdowns" id="website-analytics-breakdowns"></div></div>
                        <div class="card wide" data-website-tab-panel="hosting" hidden><div class="card-header"><div><div class="card-title">Hosting account</div><div class="card-subtitle">Cached Krystal account usage and limits. Refreshing the page never triggers a hosting action.</div></div></div><div class="detail-grid" id="website-detail-hosting"></div></div>
                        <div class="card wide" data-website-tab-panel="wordpress" hidden><div class="card-header"><div><div class="card-title" id="website-detail-platform-title">WordPress</div><div class="card-subtitle" id="website-detail-platform-subtitle">Core, plugin, theme and Site Agent information.</div></div><div class="card-header-actions"><button class="btn btn-outline admin-inline-only" id="website-monitoring-reset" type="button" hidden title="Create a new connection token and set up the WebStamp Site Agent plugin again">Reset</button></div></div><div class="site-card" id="website-monitoring-reset-panel" hidden><div><div class="site-name">Set up monitoring again</div><ol class="site-url" style="margin:6px 0 10px;padding-left:18px;line-height:1.6"><li>In WordPress, go to <b>Plugins</b> and check <b>WebStamp Site Agent</b> is installed, active and up to date.</li><li>Go to <b>Settings → WebStamp Agent</b>, paste the new token below and select <b>Save Changes</b>.</li><li>Come back here and select <b>Check connection</b>.</li></ol><input id="website-monitoring-reset-token" type="text" readonly aria-label="New WebStamp Site Agent token"><div class="site-url" id="website-monitoring-reset-status" aria-live="polite" style="margin-top:8px"></div></div><div class="site-actions"><button class="btn btn-outline btn-small" id="website-monitoring-reset-copy" type="button">Copy token</button><button class="btn btn-primary btn-small" id="website-monitoring-reset-check" type="button">Check connection</button><button class="btn btn-ghost btn-small" id="website-monitoring-reset-close" type="button">Close</button></div></div><div class="detail-grid" id="website-detail-wordpress"></div></div>
                        <div class="card" data-website-tab-panel="settings" hidden><div class="card-header"><div><div class="card-title">Google Analytics</div><div class="card-subtitle">Link this website to its GA4 property. Saving checks that the reporting service account can read it.</div></div></div><form id="website-analytics-form" class="form-stack"><label class="field"><span>GA4 Property ID</span><input name="google_analytics_property_id" placeholder="123456789"></label><label class="field"><span>Dashboard URL</span><input name="google_analytics_dashboard_url" type="url" placeholder="https://analytics.google.com/..."></label><div id="website-analytics-status" class="form-hint"></div><div class="form-actions"><button class="btn btn-primary" type="submit">Save &amp; verify</button><button class="btn btn-outline" id="website-analytics-disconnect" type="button" hidden>Disconnect</button><a class="btn btn-outline" id="website-analytics-open" href="#" target="_blank" rel="noopener" hidden>Open Analytics</a></div></form></div>
                        <div class="card wide" data-website-tab-panel="issues" hidden><div class="card-header"><div><div class="card-title">Needs attention</div><div class="card-subtitle">Everything open on this website, most serious first.</div></div></div><div class="website-issues" id="website-detail-open-issues"></div></div>
                        <div class="card wide" data-website-tab-panel="issues" hidden><div class="card-header"><div><div class="card-title">Incident history</div><div class="card-subtitle">Problems found by monitoring, including resolved ones.</div></div></div><div class="stack" id="website-detail-incidents"></div></div>
                        <div class="card wide" data-website-tab-panel="issues" hidden><div class="card-header"><div><div class="card-title">Health history</div><div class="card-subtitle">Latest monitoring results and response times.</div></div></div><div class="stack" id="website-detail-health"></div></div>
                        <div class="card" data-website-tab-panel="activity" hidden><div class="card-header"><div><div class="card-title">Activity</div><div class="card-subtitle">Website changes and incidents, newest first.</div></div></div><div class="stack" id="website-detail-activities"></div></div>
                        <div class="card wide" data-website-tab-panel="wordpress" hidden><div class="card-header"><div><div class="card-title">Provisioning</div><div class="card-subtitle">A resumable record of every hosting and WordPress setup step.</div></div></div><div class="stack" id="website-detail-provisioning"></div></div>
                        <div class="card wide" data-website-tab-panel="settings" hidden><div class="card-header"><div><div class="card-title">Data sources</div><div class="card-subtitle">Shows which integrations are current and why a customer metric may be unavailable.</div></div></div><div class="detail-grid" id="website-detail-data-sources"></div></div>
                        <div class="card wide danger-zone admin-only" data-website-tab-panel="settings" hidden><div class="card-header"><div><div class="card-title">Danger zone</div><div class="card-subtitle">Deletion is audited. Hosting is only removed after strict ownership and shared-account checks.</div></div><button class="btn btn-danger" id="website-delete-open" type="button">Delete website</button></div></div>
                    </section>
                </section>

                <section class="view staff-view" data-view="customers">
                    <section class="content-grid">
                        <div class="card wide">
                            <div class="card-header">
                                <div>
                                    <div class="card-title">Customers</div>
                                    <div class="card-subtitle">Manage customer profiles and portal access.</div>
                                </div>
                                <div class="card-header-actions">
                                    <button class="btn btn-outline" id="customers-archived-toggle" type="button">Archived customers</button>
                                    <button class="btn btn-outline" id="customers-refresh" type="button">Refresh</button>
                                </div>
                            </div>
                            <div class="filters">
                                <label class="field">
                                    <span>Search customers</span>
                                    <input type="text" id="customers-search" placeholder="Search by name, email or phone">
                                </label>
                                <button class="btn btn-ghost" id="customers-clear" type="button">Clear</button>
                            </div>
                            <div class="table" id="customers-table">
                                <div class="table-row table-header customers">
                                    <span>Name</span>
                                    <span>Email</span>
                                    <span>Phone</span>
                                    <span>Billing</span>
                                    <span>Totals</span>
                                    <span>Actions</span>
                                </div>
                                <div class="table-row table-empty customers">
                                    <span>Loading customers...</span>
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                </div>
                            </div>
                            <div class="table-actions" style="margin-top: 20px;">
                                <button class="btn btn-ghost" id="customers-load-more" type="button">Load more</button>
                            </div>
                        </div>

                        <div class="card">
                            <div class="card-header">
                                <div>
                                    <div class="card-title" id="customer-form-title">New customer</div>
                                    <div class="card-subtitle">Create or update customer details.</div>
                                </div>
                            </div>
                            <form id="customer-form" class="form-stack">
                                <input type="hidden" name="id">
                                <label class="field">
                                    <span>Name</span>
                                    <input type="text" name="name" required>
                                </label>
                                <label class="field">
                                    <span>Email</span>
                                    <input type="email" name="email" required>
                                </label>
                                <label class="field">
                                    <span>Phone number</span>
                                    <input type="tel" name="phone" autocomplete="tel" maxlength="50">
                                </label>
                                <label class="field">
                                    <span>Billing address</span>
                                    <textarea name="billing_address" rows="3" required></textarea>
                                </label>
                                <label class="field">
                                    <span>Notes</span>
                                    <textarea name="notes" rows="3"></textarea>
                                </label>
                                <div class="form-hint">Portal login is auto-created using this email. Default password: WebStamp123</div>
                                <div id="customer-form-status" class="form-hint"></div>
                                <div class="form-actions">
                                    <button type="submit" class="btn btn-primary">Save customer</button>
                                    <button type="button" class="btn btn-outline" id="customer-form-cancel">Cancel</button>
                                </div>
                            </form>
                        </div>
                    </section>
                </section>

                <section class="view staff-view" data-view="customer-detail">
                    <section class="detail-grid">
                        <div class="card wide">
                            <div class="card-header">
                                <div>
                                    <div class="card-title" id="customer-detail-title">Customer</div>
                                    <div class="card-subtitle" id="customer-detail-email">Email</div>
                                    <div class="card-subtitle" id="customer-detail-phone">Phone</div>
                                </div>
                                <div class="card-header-actions">
                                    <button class="btn btn-outline admin-inline-only" id="customer-detail-archive" type="button">Archive</button>
                                    <button class="btn btn-outline" id="customer-detail-back" type="button">Back to customers</button>
                                </div>
                            </div>
                            <div class="detail-meta">
                                <div>
                                    <div class="meta-label">Billing address</div>
                                    <div class="meta-value" id="customer-detail-billing">--</div>
                                </div>
                                <div>
                                    <div class="meta-label">Notes</div>
                                    <div class="meta-value" id="customer-detail-notes">--</div>
                                </div>
                            </div>
                        </div>

                        <div class="panel-grid">
                            <div class="card">
                                <div class="card-label">Total spent</div>
                                <div class="card-value" id="customer-total-spent">£0.00</div>
                                <div class="card-meta">Sum of paid invoices</div>
                            </div>
                            <div class="card">
                                <div class="card-label">Monthly recurring revenue</div>
                                <div class="card-value" id="customer-mrr">£0.00</div>
                                <div class="card-meta">Subscriptions per month</div>
                            </div>
                            <div class="card">
                                <div class="card-label">Active subscriptions</div>
                                <div class="card-value" id="customer-subscription-count">0</div>
                                <div class="card-meta">Currently active</div>
                            </div>
                        </div>

                        <div class="card wide">
                            <div class="card-header">
                                <div>
                                    <div class="card-title">Customer Forms</div>
                                    <div class="card-subtitle">Send forms to the customer and review submitted answers.</div>
                                </div>
                            </div>
                            <form id="customer-form-request-form" class="filters customer-form-send-controls">
                                <label class="field">
                                    <span>Form template</span>
                                    <select id="customer-form-template" name="template_slug" required>
                                        <option value="">Select a form</option>
                                    </select>
                                </label>
                                <button class="btn btn-primary" type="submit">Send Form</button>
                            </form>
                            <div id="customer-form-request-status" class="form-hint"></div>
                            <div class="table" id="customer-forms-table">
                                <div class="table-row table-header customer-forms">
                                    <span>Form</span><span>Status</span><span>Sent</span><span>Completed</span><span>Actions</span>
                                </div>
                                <div class="table-row table-empty customer-forms">
                                    <span>No forms sent yet.</span><span></span><span></span><span></span><span></span>
                                </div>
                            </div>
                            <div class="customer-form-review" id="customer-form-review" hidden></div>
                        </div>

                        <div class="content-grid">
                            <div class="card wide">
                                <div class="card-header">
                                    <div>
                                        <div class="card-title">Jobs</div>
                                        <div class="card-subtitle">Work history for this customer.</div>
                                    </div>
                                </div>
                            <div class="table" id="customer-jobs-table">
                                <div class="table-row table-header jobs-detail">
                                    <span>Billable ID</span>
                                    <span>Description</span>
                                    <span>Cost</span>
                                    <span>Status</span>
                                    <span>Completed</span>
                                </div>
                                <div class="table-row table-empty jobs-detail">
                                    <span>Loading jobs...</span>
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                </div>
                            </div>
                            </div>

                            <div class="card">
                                <div class="card-header">
                                    <div>
                                        <div class="card-title">Subscriptions</div>
                                        <div class="card-subtitle">Recurring services.</div>
                                    </div>
                                </div>
                            <div class="table" id="customer-subscriptions-table">
                                <div class="table-row table-header subscriptions-detail">
                                    <span>Billable ID</span>
                                    <span>Description</span>
                                    <span>Monthly</span>
                                    <span>Status</span>
                                    <span>Next invoice</span>
                                </div>
                                <div class="table-row table-empty subscriptions-detail">
                                    <span>Loading subscriptions...</span>
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                </div>
                            </div>
                            </div>
                        </div>

                        <div class="content-grid">
                            <div class="card wide">
                                <div class="card-header">
                                    <div>
                                        <div class="card-title">Websites</div>
                                        <div class="card-subtitle">Websites connected to this customer, Krystal hosting and monitoring.</div>
                                    </div>
                                    <button class="btn btn-primary admin-inline-only" id="customer-website-add" type="button">Add website</button>
                                </div>
                                <div class="stack" id="customer-websites-list">
                                    <div class="site-card">
                                        <div>
                                            <div class="site-name">No websites yet</div>
                                            <div class="site-url">Select Add website to connect one.</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                </section>

                <section class="view staff-view" data-view="jobs">
                    <section class="content-grid">
                        <div class="card wide">
                            <div class="card-header">
                                <div>
                                    <div class="card-title">Jobs</div>
                                    <div class="card-subtitle">Track one-off work and invoice status.</div>
                                </div>
                                <div class="card-header-actions">
                                    <button class="btn btn-outline" id="jobs-archived-toggle" type="button">Archived jobs</button>
                                    <button class="btn btn-outline" id="jobs-refresh">Refresh</button>
                                </div>
                            </div>
                            <div class="filters">
                                <label class="field">
                                    <span>Status</span>
                                    <select id="jobs-filter-status">
                                        <option value="all">All</option>
                                        <option value="draft">Draft</option>
                                        <option value="completed">Completed</option>
                                        <option value="invoiced">Invoiced</option>
                                    </select>
                                </label>
                                <label class="field">
                                    <span>Customer</span>
                                    <select id="jobs-filter-customer"></select>
                                </label>
                                <button class="btn btn-ghost" id="jobs-clear" type="button">Clear</button>
                            </div>
                            <div class="table" id="jobs-table">
                                <div class="table-row table-header jobs">
                                    <span>Billable ID</span>
                                    <span>Description</span>
                                    <span>Customer</span>
                                    <span>Cost</span>
                                    <span>Status</span>
                                    <span>Actions</span>
                                </div>
                                <div class="table-row table-empty jobs">
                                    <span>Loading jobs...</span>
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                </div>
                            </div>
                            <div class="table-actions" style="margin-top: 20px;">
                                <button class="btn btn-ghost" id="jobs-load-more" type="button">Load more</button>
                            </div>
                        </div>

                        <div class="card">
                            <div class="card-header">
                                <div>
                                    <div class="card-title" id="job-form-title">New job</div>
                                    <div class="card-subtitle">Capture work requests and status.</div>
                                </div>
                            </div>
                            <form id="job-form" class="form-stack">
                                <input type="hidden" name="id">
                                <label class="field">
                                    <span>Customer</span>
                                    <select name="customer_id" id="job-customer-select" required></select>
                                </label>
                                <label class="field">
                                    <span>Description</span>
                                    <input type="text" name="description" required>
                                </label>
                                <label class="field">
                                    <span>Notes</span>
                                    <textarea name="notes" rows="3" placeholder="Detailed notes for this job (shown on invoice)"></textarea>
                                </label>
                                <label class="field">
                                    <span>Cost</span>
                                    <input type="number" name="cost" min="0" step="0.01" required>
                                </label>
                                <label class="field">
                                    <span>Status</span>
                                    <select name="status">
                                        <option value="draft">Draft</option>
                                        <option value="completed">Completed</option>
                                        <option value="invoiced">Invoiced</option>
                                    </select>
                                </label>
                                <div id="job-form-status" class="form-hint"></div>
                                <div class="form-actions">
                                    <button type="submit" class="btn btn-primary">Save job</button>
                                    <button type="button" class="btn btn-outline" id="job-form-cancel">Cancel</button>
                                </div>
                            </form>
                        </div>

                        <div class="card wide jobs-photos-card">
                            <div class="card-header">
                                <div>
                                    <div class="card-title">Job photos</div>
                                    <div class="card-subtitle">Upload and download multiple images per job.</div>
                                </div>
                                <div class="row-actions">
                                    <button class="btn btn-outline" id="job-photos-refresh" type="button">Refresh</button>
                                    <button class="btn btn-outline" id="job-photos-download-all" type="button">Download all</button>
                                </div>
                            </div>

                            <div class="filters">
                                <label class="field">
                                    <span>Job</span>
                                    <select id="job-photo-job-select"></select>
                                </label>
                            </div>

                            <div class="table" id="job-photos-table">
                                <div class="table-row table-header job-photos">
                                    <span>Uploaded</span>
                                    <span>Filename</span>
                                    <span>Size</span>
                                    <span>Actions</span>
                                </div>
                                <div class="table-row table-empty job-photos">
                                    <span>Choose a job to load photos.</span>
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                </div>
                            </div>

                            <form id="job-photo-upload-form" class="form-stack" style="margin-top: 16px;">
                                <label class="field">
                                    <span>Upload images</span>
                                    <input type="file" name="photos[]" id="job-photo-files" accept=".png,.jpg,.jpeg,.webp,.gif,image/*" multiple required>
                                </label>
                                <div id="job-photo-upload-status" class="form-hint"></div>
                                <div class="form-actions">
                                    <button type="submit" class="btn btn-primary">Upload photos</button>
                                </div>
                            </form>
                        </div>
                    </section>
                </section>

                <section class="view staff-view" data-view="tasks">
                    <section class="content-grid tasks-layout">
                        <div class="card wide">
                            <div class="card-header">
                                <div>
                                    <div class="card-title">Tasks</div>
                                    <div class="card-subtitle">Assigned work and completion tracking.</div>
                                </div>
                                <div class="card-header-actions">
                                    <button class="btn btn-outline" id="tasks-completed-toggle" type="button">Completed</button>
                                    <button class="btn btn-outline" id="tasks-refresh" type="button">Refresh</button>
                                </div>
                            </div>
                            <div class="filters">
                                <label class="field">
                                    <span>Status</span>
                                    <select id="tasks-filter-status">
                                        <option value="all">All</option>
                                        <option value="pending">Pending</option>
                                        <option value="in_progress">In progress</option>
                                    </select>
                                </label>
                                <label class="field staff-only">
                                    <span>Staff</span>
                                    <select id="tasks-filter-staff"></select>
                                </label>
                                <button class="btn btn-ghost" id="tasks-clear" type="button">Clear</button>
                            </div>
                            <div class="table" id="tasks-table">
                                <div class="table-row table-header tasks">
                                    <span>Task</span>
                                    <span>Staff</span>
                                    <span>Priority</span>
                                    <span>Status</span>
                                    <span>Due</span>
                                    <span>Job</span>
                                    <span>Time</span>
                                    <span>Actions</span>
                                </div>
                                <div class="table-row table-empty tasks">
                                    <span>Loading tasks...</span>
                                    <span></span><span></span><span></span><span></span><span></span><span></span><span></span>
                                </div>
                            </div>
                        </div>

                        <div class="card">
                            <div class="card-header">
                                <div>
                                    <div class="card-title" id="task-form-title">New task</div>
                                    <div class="card-subtitle">Create, edit, and update task progress.</div>
                                </div>
                            </div>
                            <form id="task-form" class="form-stack">
                                <input type="hidden" name="id">
                                <label class="field staff-only">
                                    <span>Title</span>
                                    <input type="text" name="title">
                                </label>
                                <label class="field staff-only">
                                    <span>Description</span>
                                    <textarea name="description" rows="3"></textarea>
                                </label>
                                <label class="field staff-only">
                                    <span>Assign to</span>
                                    <select name="assigned_to_user_id" id="task-staff-select"></select>
                                </label>
                                <label class="field staff-only">
                                    <span>Linked job (optional)</span>
                                    <select name="job_id" id="task-job-select"></select>
                                </label>
                                <label class="field staff-only">
                                    <span>Priority</span>
                                    <select name="priority">
                                        <option value="low">Low</option>
                                        <option value="normal" selected>Normal</option>
                                        <option value="high">High</option>
                                        <option value="urgent">Urgent</option>
                                    </select>
                                </label>
                                <label class="field staff-only">
                                    <span>Due date</span>
                                    <input type="date" name="due_date">
                                </label>
                                <label class="field">
                                    <span>Status</span>
                                    <select name="status">
                                        <option value="pending">Pending</option>
                                        <option value="in_progress">In progress</option>
                                        <option value="completed">Completed</option>
                                    </select>
                                </label>
                                <div class="line-item">
                                    <label class="field">
                                        <span>Hours</span>
                                        <input type="number" name="hours" min="0" step="1" value="0">
                                    </label>
                                    <label class="field">
                                        <span>Minutes</span>
                                        <select name="minutes">
                                            <option value="0">00</option>
                                            <option value="15">15</option>
                                            <option value="30">30</option>
                                            <option value="45">45</option>
                                        </select>
                                    </label>
                                </div>
                                <label class="field">
                                    <span>Notes</span>
                                    <textarea name="staff_notes" rows="3"></textarea>
                                </label>
                                <div id="task-form-status" class="form-hint"></div>
                                <div class="form-actions">
                                    <button type="submit" class="btn btn-primary">Save task</button>
                                    <button type="button" class="btn btn-outline" id="task-form-cancel">Cancel</button>
                                </div>
                            </form>
                        </div>
                    </section>
                </section>

                <section class="view staff-view staff-member-only-view" data-view="monthly-tasks">
                    <section class="content-grid monthly-finance-layout">
                        <div class="card">
                            <div class="card-header">
                                <div>
                                    <div class="card-title">Monthly Tasks</div>
                                    <div class="card-subtitle">Completed task and hour totals.</div>
                                    <div class="monthly-finance-selected-month" id="monthly-tasks-selected-month">--</div>
                                </div>
                                <button class="btn btn-outline" id="monthly-tasks-refresh" type="button">Refresh</button>
                            </div>
                            <div id="monthly-tasks-months" class="monthly-finance-months">
                                <div class="monthly-finance-empty">Loading months...</div>
                            </div>
                        </div>

                        <div class="monthly-finance-right">
                            <div class="monthly-finance-metrics">
                                <div class="card monthly-finance-card">
                                    <div class="card-label">Tasks completed</div>
                                    <div class="card-value" id="monthly-tasks-completed">--</div>
                                    <div class="card-meta">Completed in selected month</div>
                                </div>
                                <div class="card monthly-finance-card">
                                    <div class="card-label">Hours done</div>
                                    <div class="card-value" id="monthly-tasks-hours">--</div>
                                    <div class="card-meta">Logged hours in selected month</div>
                                </div>
                                <div class="card monthly-finance-card" id="monthly-tasks-card-task-change">
                                    <div class="card-label">Task change</div>
                                    <div class="card-value" id="monthly-tasks-task-change">--</div>
                                    <div class="card-meta">Compared with previous month</div>
                                </div>
                                <div class="card monthly-finance-card" id="monthly-tasks-card-hour-change">
                                    <div class="card-label">Hour change</div>
                                    <div class="card-value" id="monthly-tasks-hour-change">--</div>
                                    <div class="card-meta">Compared with previous month</div>
                                </div>
                            </div>
                        </div>
                    </section>
                </section>

                <section class="view staff-view admin-only-view" data-view="staff-tracking">
                    <section class="content-grid">
                        <div class="card wide">
                            <div class="card-header">
                                <div>
                                    <div class="card-title">Staff</div>
                                    <div class="card-subtitle">Track pending tasks, completed tasks, and logged hours by staff member.</div>
                                </div>
                                <button class="btn btn-outline" id="staff-tracking-refresh" type="button">Refresh</button>
                            </div>
                            <div class="table" id="staff-tracking-table">
                                <div class="table-row table-header staff-tracking">
                                    <span>Staff</span>
                                    <span>Pending</span>
                                    <span>Completed this month</span>
                                    <span>Hours this month</span>
                                    <span>Total completed</span>
                                    <span>Total hours</span>
                                </div>
                                <div class="table-row table-empty staff-tracking">
                                    <span>Loading staff tracking...</span>
                                    <span></span><span></span><span></span><span></span><span></span>
                                </div>
                            </div>
                        </div>

                        <div class="card wide admin-only">
                            <div class="card-header">
                                <div>
                                    <div class="card-title">Staff users</div>
                                    <div class="card-subtitle">Create staff accounts with full CRM access (no admin controls).</div>
                                </div>
                                <button class="btn btn-outline" id="staff-users-refresh" type="button">Refresh</button>
                            </div>
                            <form id="staff-user-form" class="form-stack">
                                <label class="field">
                                    <span>Name</span>
                                    <input type="text" name="name" required>
                                </label>
                                <label class="field">
                                    <span>Email</span>
                                    <input type="email" name="email" required>
                                </label>
                                <label class="field">
                                    <span>Password</span>
                                    <input type="password" name="password" minlength="8" required>
                                </label>
                                <div id="staff-user-form-status" class="form-hint"></div>
                                <button type="submit" class="btn btn-primary">Create staff user</button>
                            </form>
                            <div class="table" id="staff-users-table" style="margin-top: 14px;">
                                <div class="table-row table-header staff-users">
                                    <span>Name</span>
                                    <span>Email</span>
                                    <span>Created</span>
                                    <span>Actions</span>
                                </div>
                                <div class="table-row table-empty staff-users">
                                    <span>Loading staff users...</span>
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                </div>
                            </div>
                        </div>
                    </section>
                </section>

                <section class="view staff-view" data-view="subscriptions">
                    <section class="content-grid">
                        <div class="card wide">
                            <div class="card-header">
                                <div>
                                    <div class="card-title">Subscriptions</div>
                                    <div class="card-subtitle">Monthly recurring billing plans.</div>
                                </div>
                                <button class="btn btn-outline" id="subscriptions-refresh">Refresh</button>
                            </div>
                            <div class="filters">
                                <label class="field">
                                    <span>Status</span>
                                    <select id="subscriptions-filter-status">
                                        <option value="all">All</option>
                                        <option value="active">Active</option>
                                        <option value="paused">Paused</option>
                                    </select>
                                </label>
                                <label class="field">
                                    <span>Customer</span>
                                    <select id="subscriptions-filter-customer"></select>
                                </label>
                                <button class="btn btn-ghost" id="subscriptions-clear" type="button">Clear</button>
                            </div>
                            <div class="table" id="subscriptions-table">
                                <div class="table-row table-header subscriptions">
                                    <span>Billable ID</span>
                                    <span>Description</span>
                                    <span>Customer</span>
                                    <span>Monthly</span>
                                    <span>Status</span>
                                    <span>Next invoice</span>
                                    <span>Actions</span>
                                </div>
                                <div class="table-row table-empty subscriptions">
                                    <span>Loading subscriptions...</span>
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                </div>
                            </div>
                            <div class="table-actions" style="margin-top: 20px;">
                                <button class="btn btn-ghost" id="subscriptions-load-more" type="button">Load more</button>
                            </div>
                        </div>

                        <div class="card">
                            <div class="card-header">
                                <div>
                                    <div class="card-title" id="subscription-form-title">New subscription</div>
                                    <div class="card-subtitle">Set recurring services and pricing.</div>
                                </div>
                            </div>
                            <form id="subscription-form" class="form-stack">
                                <input type="hidden" name="id">
                                <label class="field">
                                    <span>Customer</span>
                                    <select name="customer_id" id="subscription-customer-select" required></select>
                                </label>
                                <label class="field">
                                    <span>Description</span>
                                    <textarea name="description" rows="3" required></textarea>
                                </label>
                                <label class="field">
                                    <span>Monthly cost</span>
                                    <input type="number" name="monthly_cost" min="0" step="0.01" required>
                                </label>
                                <label class="field">
                                    <span>Start date</span>
                                    <input type="date" name="start_date" required>
                                </label>
                                <label class="field">
                                    <span>Status</span>
                                    <select name="status">
                                        <option value="active">Active</option>
                                        <option value="paused">Paused</option>
                                    </select>
                                </label>
                                <div id="subscription-form-status" class="form-hint"></div>
                                <div class="form-actions">
                                    <button type="submit" class="btn btn-primary">Save subscription</button>
                                    <button type="button" class="btn btn-outline" id="subscription-form-cancel">Cancel</button>
                                </div>
                            </form>

                            <div class="card-header" style="margin-top: 24px;">
                                <div>
                                    <div class="card-title">Monthly tracking</div>
                                    <div class="card-subtitle">Track status and paid/unpaid by month.</div>
                                </div>
                                <button class="btn btn-outline" id="subscription-months-refresh" type="button">Refresh</button>
                            </div>
                            <div id="subscription-months-status" class="form-hint"></div>
                            <div class="table" id="subscription-months-table">
                                <div class="table-row table-header subscription-months">
                                    <span>Month</span>
                                    <span>Status</span>
                                    <span>Payment</span>
                                    <span>Actions</span>
                                </div>
                                <div class="table-row table-empty subscription-months">
                                    <span>Select a subscription to track months.</span>
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                </div>
                            </div>
                        </div>
                    </section>
                </section>

                <section class="view staff-view" data-view="costs">
                    <section class="content-grid monthly-finance-layout">
                        <div class="card monthly-finance-sidebar">
                            <div class="card-header">
                                <div>
                                    <div class="card-title">Cost months</div>
                                    <div class="monthly-finance-selected-month" id="costs-selected-month">--</div>
                                </div>
                                <button class="btn btn-outline" id="costs-refresh">Refresh</button>
                            </div>
                            <div class="costs-all-months-total">
                                <span>Total for all months</span>
                                <strong id="costs-all-months-total">--</strong>
                            </div>
                            <div id="costs-months" class="monthly-finance-months"><div class="monthly-finance-empty">Loading months...</div></div>
                        </div>

                        <div class="monthly-finance-right">
                            <div class="monthly-finance-metrics">
                                <div class="card monthly-finance-card"><div class="card-label">Total costs</div><div class="card-value" id="costs-month-total">--</div><div class="card-meta">For the selected month</div></div>
                                <div class="card monthly-finance-card"><div class="card-label">Recurring</div><div class="card-value" id="costs-recurring-total">--</div><div class="card-meta">Scheduled payments</div></div>
                                <div class="card monthly-finance-card"><div class="card-label">One-off</div><div class="card-value" id="costs-one-off-total">--</div><div class="card-meta">Individual expenses</div></div>
                            </div>
                            <div class="content-grid costs-entry-grid">
                        <div class="card">
                            <div class="card-header">
                                <div>
                                    <div class="card-title" id="cost-form-title">New one-off cost</div>
                                    <div class="card-subtitle">Log an individual expense in the selected month.</div>
                                </div>
                            </div>
                            <form id="cost-form" class="form-stack">
                                <input type="hidden" name="id">
                                <label class="field">
                                    <span>Description</span>
                                    <textarea name="description" rows="3" required></textarea>
                                </label>
                                <label class="field">
                                    <span>Amount</span>
                                    <input type="number" name="amount" min="0" step="0.01" required>
                                </label>
                                <label class="field">
                                    <span>Incurred on</span>
                                    <input type="date" name="incurred_on" required>
                                </label>
                                <label class="field">
                                    <span>Notes</span>
                                    <textarea name="notes" rows="3"></textarea>
                                </label>
                                <label class="field">
                                    <span>Receipt (image or PDF)</span>
                                    <input type="file" name="receipt" accept="image/*,application/pdf">
                                </label>
                                <div id="cost-form-status" class="form-hint"></div>
                                <div class="form-actions">
                                    <button type="submit" class="btn btn-primary">Save cost</button>
                                    <button type="button" class="btn btn-outline" id="cost-form-cancel">Cancel</button>
                                </div>
                            </form>
                        </div>
                        <div class="card">
                            <div class="card-header"><div><div class="card-title" id="recurring-cost-form-title">New recurring cost</div><div class="card-subtitle">Price changes apply from a chosen month without rewriting previous months.</div></div></div>
                            <form id="recurring-cost-form" class="form-stack">
                                <input type="hidden" name="id">
                                <label class="field"><span>Description</span><input name="description" required></label>
                                <label class="field"><span>Amount</span><input type="number" name="amount" min="0" step="0.01" required></label>
                                <label class="field" id="recurring-cost-start-field"><span>First payment date</span><input type="date" name="starts_on" required></label>
                                <label class="field" id="recurring-cost-effective-field" hidden><span>New price starts from</span><input type="month" name="effective_from"></label>
                                <label class="field"><span>Frequency</span><select name="frequency"><option value="monthly">Monthly</option><option value="annual">Annual</option></select></label>
                                <label class="field"><span>Notes</span><textarea name="notes" rows="3"></textarea></label>
                                <div id="recurring-cost-form-status" class="form-hint"></div>
                                <div class="form-actions"><button class="btn btn-primary" type="submit">Save recurring cost</button><button class="btn btn-outline" id="recurring-cost-form-cancel" type="button">Cancel</button></div>
                            </form>
                        </div>
                            </div>

                            <div class="card wide">
                                <div class="card-header"><div><div class="card-title">Monthly costs</div><div class="card-subtitle">One-off and recurring payments logged for this month.</div></div></div>
                                <div class="table" id="costs-table">
                                <div class="table-row table-header costs">
                                    <span>Date</span>
                                    <span>Description</span>
                                    <span>Amount</span>
                                    <span>Type</span>
                                    <span>Receipt</span>
                                    <span>Actions</span>
                                </div>
                                <div class="table-row table-empty costs">
                                    <span>Loading costs...</span>
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                </div>
                            </div>
                            </div>

                            <div class="card wide costs-range-card">
                                <div class="card-header">
                                    <div><div class="card-title">Costs by date range</div><div class="card-subtitle">See every one-off and recurring cost between two dates, then export it as a spreadsheet.</div></div>
                                    <button class="btn btn-primary" id="costs-range-export" type="button" disabled>Export spreadsheet</button>
                                </div>
                                <form class="costs-range-controls" id="costs-range-form">
                                    <label class="field"><span>From</span><input type="date" id="costs-range-from" required></label>
                                    <label class="field"><span>To</span><input type="date" id="costs-range-to" required></label>
                                    <button class="btn btn-outline" type="submit">Show costs</button>
                                </form>
                                <div class="costs-range-presets" id="costs-range-presets">
                                    <button type="button" class="btn btn-outline btn-small" data-range-preset="this-month">This month</button>
                                    <button type="button" class="btn btn-outline btn-small" data-range-preset="last-month">Last month</button>
                                    <button type="button" class="btn btn-outline btn-small" data-range-preset="last-3-months">Last 3 months</button>
                                    <button type="button" class="btn btn-outline btn-small" data-range-preset="tax-year">This tax year</button>
                                    <button type="button" class="btn btn-outline btn-small" data-range-preset="last-tax-year">Last tax year</button>
                                </div>
                                <div class="costs-range-summary">
                                    <div><span>Total</span><strong id="costs-range-total">--</strong></div>
                                    <div><span>Recurring</span><strong id="costs-range-recurring">--</strong></div>
                                    <div><span>One-off</span><strong id="costs-range-one-off">--</strong></div>
                                    <div><span>Entries</span><strong id="costs-range-count">--</strong></div>
                                </div>
                                <div id="costs-range-status" class="form-hint"></div>
                                <div class="table" id="costs-range-table">
                                    <div class="table-row table-header costs-range">
                                        <span>Date</span>
                                        <span>Description</span>
                                        <span>Type</span>
                                        <span>Amount</span>
                                        <span>Receipt</span>
                                    </div>
                                    <div class="table-row table-empty costs-range"><span>Choose dates to see costs.</span><span></span><span></span><span></span><span></span></div>
                                </div>
                            </div>
                            <div class="card wide"><div class="card-header"><div><div class="card-title">Recurring cost schedules</div><div class="card-subtitle">Change a schedule's price from this or a future month. To change a single month only, use Edit on that month in the Monthly costs table.</div></div></div><div class="stack" id="recurring-costs-list"><div class="form-hint">Loading recurring costs...</div></div></div>
                        </div>
                    </section>
                </section>

                <section class="view staff-view" data-view="proposals">
                    <section class="content-grid proposals-layout">
                        <div class="card">
                            <div class="card-header">
                                <div>
                                    <div class="card-title" id="proposal-form-title">New proposal</div>
                                    <div class="card-subtitle">Complete a proposal form and build a detailed price.</div>
                                </div>
                            </div>
                            <form id="proposal-form" class="form-stack">
                                <input type="hidden" name="id">
                                <label class="field">
                                    <span>Customer</span>
                                    <select name="customer_id" id="proposal-customer-select" required></select>
                                </label>
                                <label class="field">
                                    <span>Proposal type</span>
                                    <select name="proposal_type" id="proposal-type-select" required></select>
                                </label>
                                <label class="field">
                                    <span>Title</span>
                                    <input type="text" name="title" id="proposal-title" placeholder="Website amendments proposal" required>
                                </label>
                                <label class="field">
                                    <span>Issue date</span>
                                    <input type="date" name="issue_date" required>
                                </label>
                                <label class="field">
                                    <span>Expiry date</span>
                                    <input type="date" name="expiry_date" required>
                                </label>
                                <div id="proposal-form-answers" class="form-stack"></div>
                                <div class="line-items proposal-line-items-section">
                                    <div class="line-items-header">
                                        <span>Price breakdown</span>
                                        <button type="button" class="btn btn-ghost" id="proposal-add-line-item">Add line item</button>
                                    </div>
                                    <div id="proposal-line-items"></div>
                                    <div class="proposal-price-total">
                                        <span>Total</span>
                                        <strong id="proposal-price-total">£0.00</strong>
                                    </div>
                                </div>
                                <label class="field">
                                    <span>Status</span>
                                    <select name="status">
                                        <option value="draft">Draft</option>
                                        <option value="pending">Send now / Pending</option>
                                    </select>
                                </label>
                                <label class="field">
                                    <span>Brief</span>
                                    <textarea name="notes" rows="3" placeholder="Scope, assumptions, and delivery details"></textarea>
                                </label>
                                <label class="field">
                                    <span>Terms</span>
                                    <textarea name="terms" rows="3" placeholder="Payment terms, validity, and conditions"></textarea>
                                </label>
                                <div id="proposal-form-status" class="form-hint"></div>
                                <div class="form-actions">
                                    <button type="submit" class="btn btn-primary">Save proposal</button>
                                    <button type="button" class="btn btn-outline" id="proposal-form-cancel">Cancel</button>
                                </div>
                            </form>
                        </div>

                        <div class="card wide">
                            <div class="card-header">
                                <div>
                                    <div class="card-title">Proposals</div>
                                    <div class="card-subtitle">Create, send, and download proposals.</div>
                                </div>
                                <button class="btn btn-outline" id="proposals-refresh">Refresh</button>
                            </div>
                            <div class="filters">
                                <label class="field">
                                    <span>Status</span>
                                    <select id="proposals-filter-status">
                                        <option value="all">All</option>
                                        <option value="draft">Draft</option>
                                        <option value="pending">Pending</option>
                                        <option value="approved">Approved</option>
                                        <option value="declined">Declined</option>
                                        <option value="expired">Expired</option>
                                    </select>
                                </label>
                                <label class="field">
                                    <span>Customer</span>
                                    <select id="proposals-filter-customer"></select>
                                </label>
                                <button class="btn btn-ghost" id="proposals-clear" type="button">Clear</button>
                            </div>
                            <div class="table" id="proposals-table">
                                <div class="table-row table-header proposals">
                                    <span>Proposal</span>
                                    <span>Version</span>
                                    <span>Customer</span>
                                    <span>Type</span>
                                    <span>Total</span>
                                    <span>Status</span>
                                    <span>Expires</span>
                                    <span>Actions</span>
                                </div>
                                <div class="table-row table-empty proposals">
                                    <span>Loading proposals...</span>
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                </div>
                            </div>
                            <div class="table-actions" style="margin-top: 20px;">
                                <button class="btn btn-ghost" id="proposals-load-more" type="button">Load more</button>
                            </div>
                        </div>
                    </section>
                </section>

                <section class="view staff-view" data-view="seo-reports">
                    <section class="content-grid proposals-layout">
                        <div class="card wide">
                            <div class="card-header">
                                <div>
                                    <div class="card-title">SEO reports</div>
                                    <div class="card-subtitle">Monthly 6-page SEO performance reports for customers.</div>
                                </div>
                                <div class="card-header-actions">
                                    <button class="btn btn-primary" id="seo-report-new" type="button">New report</button>
                                </div>
                            </div>
                            <div class="filters">
                                <label class="field">
                                    <span>Customer</span>
                                    <select id="seo-reports-filter-customer"></select>
                                </label>
                            </div>
                            <div class="table" id="seo-reports-table">
                                <div class="table-row table-header seo-reports">
                                    <span>Report</span>
                                    <span>Customer</span>
                                    <span>Month</span>
                                    <span>Website</span>
                                    <span>Issued</span>
                                    <span>Actions</span>
                                </div>
                                <div class="table-row table-empty seo-reports">
                                    <span>Loading SEO reports...</span>
                                    <span></span><span></span><span></span><span></span><span></span>
                                </div>
                            </div>
                            <div class="table-actions">
                                <button class="btn btn-ghost" id="seo-reports-load-more" type="button">Load more</button>
                            </div>
                        </div>

                        <div class="card" id="seo-report-editor" hidden>
                            <div class="card-header">
                                <div>
                                    <div class="card-title" id="seo-report-form-title">New SEO report</div>
                                    <div class="card-subtitle">Each section below fills one page of the PDF. Leave a section blank to hide it.</div>
                                </div>
                            </div>
                            <form id="seo-report-form" class="form-stack" novalidate>
                                <div class="seo-pull">
                                    <label class="field">
                                        <span>Fill in from Google Analytics</span>
                                        <select id="seo-report-pull-website"><option value="">Loading websites…</option></select>
                                    </label>
                                    <button type="button" class="btn btn-primary" id="seo-report-pull">Pull Data</button>
                                    <div class="form-hint" id="seo-report-pull-status" role="status"></div>
                                </div>
                                <div class="seo-report-section">
                                    <div class="seo-report-section-title"><span>1</span>Cover</div>
                                    <div class="form-grid">
                                        <label class="field">
                                            <span>Customer</span>
                                            <select name="customer_id" id="seo-report-customer-select" required></select>
                                        </label>
                                        <label class="field">
                                            <span>Website</span>
                                            <input type="text" name="website_domain" placeholder="harbourside-kitchens.co.uk" maxlength="255" required>
                                        </label>
                                        <label class="field">
                                            <span>Report month</span>
                                            <input type="month" name="report_month" required>
                                        </label>
                                        <label class="field">
                                            <span>Issue date</span>
                                            <input type="date" name="issue_date" required>
                                        </label>
                                        <label class="field">
                                            <span>Report number</span>
                                            <input type="text" name="report_number" maxlength="50" placeholder="Leave blank to auto-number, e.g. SEO-HK-1026">
                                        </label>
                                    </div>
                                    <div class="form-grid" id="seo-report-cover-fields"></div>
                                </div>
                                <div id="seo-report-sections"></div>
                                <div id="seo-report-form-status" class="form-hint"></div>
                                <div class="form-actions">
                                    <button type="submit" class="btn btn-primary">Save report</button>
                                    <button type="button" class="btn btn-outline" id="seo-report-preview">Preview PDF</button>
                                    <button type="button" class="btn btn-ghost" id="seo-report-cancel">Cancel</button>
                                </div>
                            </form>
                        </div>
                    </section>
                </section>

                <section class="view staff-view" data-view="social-reports">
                    <section class="content-grid proposals-layout">
                        <div class="card wide">
                            <div class="card-header">
                                <div>
                                    <div class="card-title">Social media reports</div>
                                    <div class="card-subtitle">Monthly social media growth reports, with one page for each channel.</div>
                                </div>
                                <div class="card-header-actions">
                                    <button class="btn btn-primary" id="social-report-new" type="button">New report</button>
                                </div>
                            </div>
                            <div class="filters">
                                <label class="field">
                                    <span>Customer</span>
                                    <select id="social-reports-filter-customer"></select>
                                </label>
                            </div>
                            <div class="table" id="social-reports-table">
                                <div class="table-row table-header social-reports">
                                    <span>Report</span>
                                    <span>Customer</span>
                                    <span>Month</span>
                                    <span>Channels</span>
                                    <span>Issued</span>
                                    <span>Actions</span>
                                </div>
                                <div class="table-row table-empty social-reports">
                                    <span>Loading social media reports...</span>
                                    <span></span><span></span><span></span><span></span><span></span>
                                </div>
                            </div>
                            <div class="table-actions">
                                <button class="btn btn-ghost" id="social-reports-load-more" type="button">Load more</button>
                            </div>
                        </div>

                        <div class="card" id="social-report-editor" hidden>
                            <div class="card-header">
                                <div>
                                    <div class="card-title" id="social-report-form-title">New social media report</div>
                                    <div class="card-subtitle">Tick the channels to include. Each ticked channel gets its own page in the PDF.</div>
                                </div>
                            </div>
                            <form id="social-report-form" class="form-stack" novalidate>
                                <div class="seo-report-section">
                                    <div class="seo-report-section-title"><span>1</span>Cover</div>
                                    <div class="form-grid">
                                        <label class="field">
                                            <span>Customer</span>
                                            <select name="customer_id" id="social-report-customer-select" required></select>
                                        </label>
                                        <label class="field">
                                            <span>Report month</span>
                                            <input type="month" name="report_month" required>
                                        </label>
                                        <label class="field">
                                            <span>Issue date</span>
                                            <input type="date" name="issue_date" required>
                                        </label>
                                        <label class="field">
                                            <span>Report number</span>
                                            <input type="text" name="report_number" maxlength="50" placeholder="Leave blank to auto-number, e.g. SM-HK-1026">
                                        </label>
                                    </div>
                                    <div class="form-grid" id="social-report-cover-fields"></div>
                                    <div class="seo-rows-title">Channels in this report</div>
                                    <div class="social-channel-picker" id="social-report-channels"></div>
                                </div>
                                <div id="social-report-sections"></div>
                                <div id="social-report-form-status" class="form-hint"></div>
                                <div class="form-actions">
                                    <button type="submit" class="btn btn-primary">Save report</button>
                                    <button type="button" class="btn btn-outline" id="social-report-preview">Preview PDF</button>
                                    <button type="button" class="btn btn-ghost" id="social-report-cancel">Cancel</button>
                                </div>
                            </form>
                        </div>
                    </section>
                </section>

                <section class="view staff-view admin-only-view" data-view="email-marketing">
                    <div class="email-tabs">
                        <div class="segmented" role="radiogroup" aria-label="Email marketing section">
                            <label><input type="radio" name="email-marketing-tab" value="campaigns" checked><span>Campaigns</span></label>
                            <label><input type="radio" name="email-marketing-tab" value="lists"><span>Lists</span></label>
                        </div>
                    </div>

                    <section class="content-grid proposals-layout" data-email-panel="campaigns">
                        <div class="card wide">
                            <div class="card-header">
                                <div>
                                    <div class="card-title">Campaigns</div>
                                    <div class="card-subtitle">Marketing emails sent to your lists. Each person gets their own copy with an unsubscribe link.</div>
                                </div>
                                <div class="card-header-actions">
                                    <button class="btn btn-primary" id="email-campaign-new" type="button">New campaign</button>
                                </div>
                            </div>
                            <div class="filters email-filters">
                                <label class="field">
                                    <span>Search</span>
                                    <input type="search" id="email-campaigns-search" placeholder="Name or subject">
                                </label>
                                <label class="field">
                                    <span>Status</span>
                                    <select id="email-campaigns-status">
                                        <option value="all">All statuses</option>
                                        <option value="draft">Draft</option>
                                        <option value="scheduled">Scheduled</option>
                                        <option value="sending">Sending</option>
                                        <option value="sent">Sent</option>
                                    </select>
                                </label>
                            </div>
                            <div class="table" id="email-campaigns-table">
                                <div class="table-row table-header email-campaigns">
                                    <span>Campaign</span>
                                    <span>Subject</span>
                                    <span>Lists</span>
                                    <span>Status</span>
                                    <span>Sent</span>
                                    <span>Recipients</span>
                                    <span>Actions</span>
                                </div>
                                <div class="table-row table-empty email-campaigns">
                                    <span>Loading campaigns...</span>
                                    <span></span><span></span><span></span><span></span><span></span><span></span>
                                </div>
                            </div>
                            <div class="table-actions">
                                <button class="btn btn-ghost" id="email-campaigns-load-more" type="button">Load more</button>
                            </div>
                        </div>
                    </section>

                    <section class="content-grid proposals-layout" data-email-panel="lists" hidden>
                        <div class="card wide">
                            <div class="card-header">
                                <div>
                                    <div class="card-title">Email lists</div>
                                    <div class="card-subtitle">Mailing lists for marketing emails. These are separate from CRM customers.</div>
                                </div>
                                <div class="card-header-actions">
                                    <button class="btn btn-primary" id="email-list-new" type="button">New list</button>
                                </div>
                            </div>
                            <div class="filters email-filters">
                                <label class="field">
                                    <span>Search</span>
                                    <input type="search" id="email-lists-search" placeholder="List name">
                                </label>
                            </div>
                            <div class="table" id="email-lists-table">
                                <div class="table-row table-header email-lists">
                                    <span>List</span>
                                    <span>Description</span>
                                    <span>Subscribers</span>
                                    <span>Created</span>
                                    <span>Actions</span>
                                </div>
                                <div class="table-row table-empty email-lists">
                                    <span>Loading lists...</span>
                                    <span></span><span></span><span></span><span></span>
                                </div>
                            </div>
                            <div class="table-actions">
                                <button class="btn btn-ghost" id="email-lists-load-more" type="button">Load more</button>
                            </div>
                        </div>

                        <div class="card" id="email-list-editor" hidden>
                            <div class="card-header">
                                <div>
                                    <div class="card-title" id="email-list-form-title">New list</div>
                                    <div class="card-subtitle">Give the list a name you'll recognise when choosing who to send a campaign to.</div>
                                </div>
                            </div>
                            <form id="email-list-form" class="form-stack" novalidate>
                                <label class="field">
                                    <span>Name</span>
                                    <input type="text" name="name" maxlength="255" placeholder="Monthly newsletter" required>
                                </label>
                                <label class="field">
                                    <span>Description</span>
                                    <textarea name="description" rows="3" maxlength="2000" placeholder="Who is on this list and what they signed up for"></textarea>
                                </label>
                                <div id="email-list-form-status" class="form-hint"></div>
                                <div class="form-actions">
                                    <button type="submit" class="btn btn-primary">Save list</button>
                                    <button type="button" class="btn btn-ghost" id="email-list-cancel">Cancel</button>
                                </div>
                            </form>
                        </div>
                    </section>
                </section>

                <section class="view staff-view admin-only-view" data-view="email-campaign">
                    <section class="detail-grid">
                        <div class="card wide">
                            <div class="card-header">
                                <div>
                                    <div class="card-title" id="email-campaign-title">New campaign</div>
                                    <div class="card-subtitle" id="email-campaign-subtitle">Draft</div>
                                </div>
                                <div class="card-header-actions">
                                    <button class="btn btn-outline" id="email-campaign-duplicate" type="button" hidden>Duplicate</button>
                                    <button class="btn btn-outline" id="email-campaign-back" type="button">Back to campaigns</button>
                                </div>
                            </div>
                        </div>

                        <div class="card wide email-schedule-card" id="email-campaign-schedule" hidden>
                            <div class="card-header">
                                <div>
                                    <div class="card-title" id="email-campaign-schedule-title"></div>
                                    <div class="card-subtitle" id="email-campaign-schedule-subtitle"></div>
                                </div>
                                <div class="card-header-actions">
                                    <button class="btn btn-outline" id="email-campaign-unschedule" type="button" hidden>Cancel schedule</button>
                                </div>
                            </div>
                        </div>

                        <div class="card wide" id="email-campaign-progress" hidden>
                            <div class="card-header">
                                <div>
                                    <div class="card-title" id="email-campaign-progress-title">Sending</div>
                                    <div class="card-subtitle" id="email-campaign-progress-subtitle"></div>
                                </div>
                                <div class="card-header-actions">
                                    <button class="btn btn-outline" id="email-campaign-retry" type="button" hidden>Retry failed</button>
                                </div>
                            </div>
                            <div class="email-progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" id="email-campaign-progress-bar"><span></span></div>
                            <div class="panel-grid email-stats">
                                <div class="card"><div class="card-label">Sent</div><div class="card-value" data-email-stat="sent">0</div><div class="card-meta">Delivered to the provider</div></div>
                                <div class="card"><div class="card-label">Failed</div><div class="card-value" data-email-stat="failed">0</div><div class="card-meta">Couldn't be sent</div></div>
                                <div class="card"><div class="card-label">Unsubscribed</div><div class="card-value" data-email-stat="unsubscribed">0</div><div class="card-meta">Used this email's link</div></div>
                                <div class="card"><div class="card-label">Skipped</div><div class="card-value" data-email-stat="skipped">0</div><div class="card-meta">Left before it was sent</div></div>
                            </div>
                            <div class="filters email-filters">
                                <label class="field">
                                    <span>Delivery log</span>
                                    <select id="email-campaign-log-status">
                                        <option value="all">Everyone</option>
                                        <option value="sent">Sent</option>
                                        <option value="failed">Failed</option>
                                        <option value="unsubscribed">Unsubscribed</option>
                                        <option value="skipped">Skipped</option>
                                        <option value="pending">Waiting to send</option>
                                    </select>
                                </label>
                                <label class="field">
                                    <span>Search</span>
                                    <input type="search" id="email-campaign-log-search" placeholder="Email address">
                                </label>
                            </div>
                            <div class="table" id="email-campaign-log">
                                <div class="table-row table-header email-campaign-log">
                                    <span>Email</span><span>Status</span><span>Sent</span><span>Details</span>
                                </div>
                            </div>
                            <div class="table-actions">
                                <button class="btn btn-ghost" id="email-campaign-log-more" type="button">Load more</button>
                            </div>
                        </div>

                        <div class="email-campaign-layout">
                            <div class="stack">
                                <form id="email-campaign-form" class="stack" novalidate>
                                    <div class="card">
                                        <div class="card-header">
                                            <div>
                                                <div class="card-title">Details</div>
                                                <div class="card-subtitle">What recipients see in their inbox.</div>
                                            </div>
                                        </div>
                                        <div class="form-stack">
                                            <label class="field">
                                                <span>Campaign name</span>
                                                <input type="text" name="name" maxlength="255" placeholder="November SEO audit offer" required>
                                            </label>
                                            <label class="field">
                                                <span>Subject line</span>
                                                <input type="text" name="subject" maxlength="255" placeholder="Can customers find you on Google?">
                                            </label>
                                            <label class="field">
                                                <span>Preview text</span>
                                                <input type="text" name="preview_text" maxlength="255" placeholder="Leave blank if your HTML already has a preheader">
                                            </label>
                                            <div class="form-grid">
                                                <label class="field">
                                                    <span>From name</span>
                                                    <input type="text" name="from_name" maxlength="255">
                                                </label>
                                                <label class="field">
                                                    <span>From email</span>
                                                    <input type="email" name="from_email" maxlength="255">
                                                </label>
                                                <label class="field form-grid-wide">
                                                    <span>Reply-to (optional)</span>
                                                    <input type="email" name="reply_to" maxlength="255" placeholder="Where replies should go, if different">
                                                </label>
                                            </div>
                                            <div class="form-hint" id="email-campaign-from-hint"></div>
                                        </div>
                                    </div>

                                    <div class="card">
                                        <div class="card-header">
                                            <div>
                                                <div class="card-title">Send to</div>
                                                <div class="card-subtitle" id="email-campaign-recipient-count">Choose one or more lists.</div>
                                            </div>
                                        </div>
                                        <div class="email-campaign-lists" id="email-campaign-lists"></div>
                                    </div>

                                    <div class="card">
                                        <div class="card-header">
                                            <div>
                                                <div class="card-title">Email HTML</div>
                                                <div class="card-subtitle">Paste your full HTML email or upload the file. It's sent exactly as written.</div>
                                            </div>
                                            <div class="card-header-actions">
                                                <input type="file" id="email-campaign-html-file" accept=".html,.htm,text/html" hidden>
                                                <button class="btn btn-outline" id="email-campaign-html-upload" type="button">Upload .html file</button>
                                            </div>
                                        </div>
                                        <label class="field">
                                            <span class="email-visually-hidden">HTML</span>
                                            <textarea name="html_body" class="email-html-editor" rows="18" spellcheck="false" wrap="off" placeholder="&lt;!DOCTYPE html&gt;…"></textarea>
                                        </label>
                                        <div class="email-html-meta">
                                            <span id="email-campaign-unsubscribe-check"></span>
                                            <span id="email-campaign-html-size" class="form-hint"></span>
                                        </div>
                                        <div class="form-hint">
                                            Merge tags: <code>@{{first_name}}</code> <code>@{{last_name}}</code> <code>@{{email}}</code> <code>@{{unsubscribe_url}}</code> <code>@{{view_in_browser_url}}</code>.
                                            Add a fallback for empty names, e.g. <code>@{{first_name|there}}</code>.
                                        </div>
                                    </div>

                                    <div class="card">
                                        <div class="card-header">
                                            <div>
                                                <div class="card-title">Ready to send?</div>
                                                <div class="card-subtitle">Checked each time you save.</div>
                                            </div>
                                        </div>
                                        <ul class="email-checks" id="email-campaign-checks"></ul>
                                        <div id="email-campaign-form-status" class="form-hint"></div>
                                        <div class="form-actions">
                                            <button type="submit" class="btn btn-outline" id="email-campaign-save">Save draft</button>
                                            <button type="button" class="btn btn-primary" id="email-campaign-send" disabled>Send campaign…</button>
                                        </div>
                                    </div>
                                </form>

                                <form class="card" id="email-campaign-test-form" novalidate>
                                    <div class="card-header">
                                        <div>
                                            <div class="card-title">Send a test</div>
                                            <div class="card-subtitle">Saves the draft, then sends it with "[Test]" in the subject. Up to 5 addresses.</div>
                                        </div>
                                    </div>
                                    <div class="email-test-row">
                                        <label class="field">
                                            <span class="email-visually-hidden">Test email addresses</span>
                                            <input type="text" name="emails" placeholder="you@web-stamp.co.uk, colleague@web-stamp.co.uk">
                                        </label>
                                        <button class="btn btn-outline" type="submit" id="email-campaign-test-submit">Send test</button>
                                    </div>
                                    <div id="email-campaign-test-status" class="form-hint"></div>
                                </form>
                            </div>

                            <div class="card email-preview-card">
                                <div class="card-header">
                                    <div>
                                        <div class="card-title">Preview</div>
                                        <div class="card-subtitle">Merge tags show sample values.</div>
                                    </div>
                                    <div class="segmented" role="radiogroup" aria-label="Preview size">
                                        <label><input type="radio" name="email-preview-mode" value="desktop" checked><span>Desktop</span></label>
                                        <label><input type="radio" name="email-preview-mode" value="mobile"><span>Mobile</span></label>
                                        <label><input type="radio" name="email-preview-mode" value="text"><span>Plain text</span></label>
                                    </div>
                                </div>
                                <div class="email-preview-frame-wrap" id="email-preview-wrap">
                                    <iframe id="email-preview-frame" title="Email preview" sandbox="allow-popups allow-popups-to-escape-sandbox"></iframe>
                                    <div class="email-preview-empty" id="email-preview-empty">Paste or upload your HTML to see a preview.</div>
                                </div>
                                <pre class="email-preview-text" id="email-preview-text" hidden></pre>
                            </div>
                        </div>
                    </section>

                    <div class="crm-modal-backdrop" id="email-send-modal" hidden>
                        <section class="crm-modal customer-form-modal" role="dialog" aria-modal="true" aria-labelledby="email-send-modal-title">
                            <div class="crm-modal-header">
                                <div>
                                    <div class="card-title" id="email-send-modal-title">Send campaign</div>
                                    <div class="card-subtitle" id="email-send-modal-subtitle">Check everything below. Once it starts, it can't be stopped or changed.</div>
                                </div>
                                <button class="crm-modal-close" type="button" data-email-modal-close aria-label="Close">×</button>
                            </div>
                            <form id="email-send-form" class="form-stack" novalidate>
                                <div class="email-send-summary" id="email-send-summary"></div>
                                <div class="segmented" role="radiogroup" aria-label="When to send">
                                    <label><input type="radio" name="send_when" value="now" checked><span>Send now</span></label>
                                    <label><input type="radio" name="send_when" value="later"><span>Schedule for later</span></label>
                                </div>
                                <label class="field" id="email-send-at-field" hidden>
                                    <span>Send on</span>
                                    <input type="datetime-local" name="scheduled_at">
                                    <small class="form-hint">Your local time. Recipients are worked out when it sends, so anyone who joins or leaves the lists before then is included or left out.</small>
                                </label>
                                <label class="check-row email-check-row"><input type="checkbox" name="confirmed"><span id="email-send-confirm-label">I'm ready to send this campaign.</span></label>
                                <div id="email-send-form-status" class="form-hint"></div>
                                <div class="form-actions">
                                    <button type="submit" class="btn btn-primary" id="email-send-submit">Send now</button>
                                    <button type="button" class="btn btn-ghost" data-email-modal-close>Cancel</button>
                                </div>
                            </form>
                        </section>
                    </div>
                </section>

                <section class="view staff-view admin-only-view" data-view="email-list-detail">
                    <section class="detail-grid">
                        <div class="card wide">
                            <div class="card-header">
                                <div>
                                    <div class="card-title" id="email-list-detail-title">List</div>
                                    <div class="card-subtitle" id="email-list-detail-description"></div>
                                </div>
                                <div class="card-header-actions">
                                    <button class="btn btn-outline" id="email-list-detail-edit" type="button">Edit list</button>
                                    <button class="btn btn-outline" id="email-list-detail-back" type="button">Back to lists</button>
                                </div>
                            </div>
                        </div>

                        <div class="panel-grid">
                            <div class="card">
                                <div class="card-label">Subscribed</div>
                                <div class="card-value" id="email-list-subscribed-count">0</div>
                                <div class="card-meta">Will receive campaigns</div>
                            </div>
                            <div class="card">
                                <div class="card-label">Unsubscribed</div>
                                <div class="card-value" id="email-list-unsubscribed-count">0</div>
                                <div class="card-meta">Never emailed again, from any list</div>
                            </div>
                            <div class="card">
                                <div class="card-label">Bounced</div>
                                <div class="card-value" id="email-list-bounced-count">0</div>
                                <div class="card-meta">Address doesn't accept email</div>
                            </div>
                        </div>

                        <div class="card wide">
                            <div class="card-header">
                                <div>
                                    <div class="card-title">Subscribers</div>
                                    <div class="card-subtitle">Each email address appears once, however many lists it's on.</div>
                                </div>
                                <div class="card-header-actions">
                                    <button class="btn btn-outline" id="email-subscriber-import" type="button">Import CSV</button>
                                    <button class="btn btn-primary" id="email-subscriber-new" type="button">Add subscriber</button>
                                </div>
                            </div>
                            <div class="filters email-filters">
                                <label class="field">
                                    <span>Search</span>
                                    <input type="search" id="email-subscribers-search" placeholder="Email or name">
                                </label>
                                <label class="field">
                                    <span>Status</span>
                                    <select id="email-subscribers-status">
                                        <option value="all">All statuses</option>
                                        <option value="subscribed">Subscribed</option>
                                        <option value="unsubscribed">Unsubscribed</option>
                                        <option value="bounced">Bounced</option>
                                    </select>
                                </label>
                            </div>
                            <div class="table" id="email-subscribers-table">
                                <div class="table-row table-header email-subscribers">
                                    <span>Subscriber</span>
                                    <span>Status</span>
                                    <span>Consent</span>
                                    <span>Added</span>
                                    <span>Actions</span>
                                </div>
                                <div class="table-row table-empty email-subscribers">
                                    <span>Loading subscribers...</span>
                                    <span></span><span></span><span></span><span></span>
                                </div>
                            </div>
                            <div class="table-actions">
                                <button class="btn btn-ghost" id="email-subscribers-load-more" type="button">Load more</button>
                            </div>
                        </div>
                    </section>

                    <div class="crm-modal-backdrop" id="email-subscriber-modal" hidden>
                        <section class="crm-modal customer-form-modal" role="dialog" aria-modal="true" aria-labelledby="email-subscriber-modal-title">
                            <div class="crm-modal-header">
                                <div>
                                    <div class="card-title" id="email-subscriber-modal-title">Add subscriber</div>
                                    <div class="card-subtitle" id="email-subscriber-modal-subtitle">Only add people who have agreed to receive marketing emails.</div>
                                </div>
                                <button class="crm-modal-close" type="button" data-email-modal-close aria-label="Close">×</button>
                            </div>
                            <form id="email-subscriber-form" class="form-stack" novalidate>
                                <label class="field">
                                    <span>Email</span>
                                    <input type="email" name="email" maxlength="254" placeholder="name@example.com" required>
                                </label>
                                <div class="form-grid">
                                    <label class="field">
                                        <span>First name</span>
                                        <input type="text" name="first_name" maxlength="255">
                                    </label>
                                    <label class="field">
                                        <span>Last name</span>
                                        <input type="text" name="last_name" maxlength="255">
                                    </label>
                                </div>
                                <label class="field" data-email-new-only>
                                    <span>How did they give consent?</span>
                                    <select name="consent_source" data-email-consent-select required></select>
                                </label>
                                <label class="field">
                                    <span>Consent note</span>
                                    <textarea name="consent_note" rows="2" maxlength="2000" placeholder="e.g. Signed up on the website contact form, 3 Nov 2026"></textarea>
                                </label>
                                <div class="form-hint" id="email-subscriber-consent-record" hidden></div>
                                <div id="email-subscriber-form-status" class="form-hint"></div>
                                <div class="form-actions">
                                    <button type="submit" class="btn btn-primary" id="email-subscriber-submit">Add subscriber</button>
                                    <button type="button" class="btn btn-ghost" data-email-modal-close>Cancel</button>
                                </div>
                            </form>
                        </section>
                    </div>

                    <div class="crm-modal-backdrop" id="email-status-modal" hidden>
                        <section class="crm-modal customer-form-modal" role="dialog" aria-modal="true" aria-labelledby="email-status-modal-title">
                            <div class="crm-modal-header">
                                <div>
                                    <div class="card-title" id="email-status-modal-title">Unsubscribe</div>
                                    <div class="card-subtitle" id="email-status-modal-subtitle"></div>
                                </div>
                                <button class="crm-modal-close" type="button" data-email-modal-close aria-label="Close">×</button>
                            </div>
                            <form id="email-status-form" class="form-stack" novalidate>
                                <label class="field" id="email-status-reason-field">
                                    <span>Reason</span>
                                    <select name="reason">
                                        <option value="unsubscribed">They asked to unsubscribe</option>
                                        <option value="bounced">The address bounces</option>
                                    </select>
                                </label>
                                <label class="field">
                                    <span id="email-status-note-label">Note</span>
                                    <textarea name="note" rows="3" maxlength="2000"></textarea>
                                </label>
                                <div id="email-status-form-status" class="form-hint"></div>
                                <div class="form-actions">
                                    <button type="submit" class="btn btn-primary" id="email-status-submit">Unsubscribe</button>
                                    <button type="button" class="btn btn-ghost" data-email-modal-close>Cancel</button>
                                </div>
                            </form>
                        </section>
                    </div>

                    <div class="crm-modal-backdrop" id="email-import-modal" hidden>
                        <section class="crm-modal customer-form-modal email-import-modal" role="dialog" aria-modal="true" aria-labelledby="email-import-modal-title">
                            <div class="crm-modal-header">
                                <div>
                                    <div class="card-title" id="email-import-modal-title">Import subscribers</div>
                                    <div class="card-subtitle" id="email-import-modal-subtitle">Upload a CSV file with one person per row.</div>
                                </div>
                                <button class="crm-modal-close" type="button" data-email-modal-close aria-label="Close">×</button>
                            </div>

                            <form id="email-import-upload" class="form-stack" novalidate>
                                <label class="field">
                                    <span>CSV file</span>
                                    <input type="file" name="file" accept=".csv,text/csv" required>
                                </label>
                                <div class="form-hint">Needs a column of email addresses. First and last name columns are optional. Up to 5 MB.</div>
                                <div id="email-import-upload-status" class="form-hint"></div>
                                <div class="form-actions">
                                    <button type="submit" class="btn btn-primary">Next: match columns</button>
                                    <button type="button" class="btn btn-ghost" data-email-modal-close>Cancel</button>
                                </div>
                            </form>

                            <form id="email-import-mapping" class="form-stack" novalidate hidden>
                                <div class="form-grid">
                                    <label class="field">
                                        <span>Email column</span>
                                        <select name="map_email" data-email-column-select required></select>
                                    </label>
                                    <label class="field">
                                        <span>First name column</span>
                                        <select name="map_first_name" data-email-column-select data-optional></select>
                                    </label>
                                    <label class="field">
                                        <span>Last name column</span>
                                        <select name="map_last_name" data-email-column-select data-optional></select>
                                    </label>
                                    <label class="check-row email-check-row"><input type="checkbox" name="has_header" checked><span>The first row contains column names</span></label>
                                </div>
                                <div class="table email-import-sample" id="email-import-sample"></div>
                                <label class="field">
                                    <span>How did these people give consent?</span>
                                    <select name="consent_source" data-email-consent-select required></select>
                                </label>
                                <label class="field">
                                    <span>Consent note</span>
                                    <textarea name="consent_note" rows="2" maxlength="2000" placeholder="e.g. Newsletter sign-ups from the website, Jan to Oct 2026"></textarea>
                                </label>
                                <label class="check-row email-check-row"><input type="checkbox" name="consent_confirmed"><span>I confirm everyone in this file has agreed to receive marketing emails from us.</span></label>
                                <div id="email-import-mapping-status" class="form-hint"></div>
                                <div class="form-actions">
                                    <button type="submit" class="btn btn-primary" id="email-import-submit">Import</button>
                                    <button type="button" class="btn btn-ghost" id="email-import-back">Choose a different file</button>
                                </div>
                            </form>

                            <div id="email-import-summary" class="form-stack" hidden>
                                <div class="email-import-totals" id="email-import-totals"></div>
                                <div class="table" id="email-import-details"></div>
                                <div class="form-actions">
                                    <button type="button" class="btn btn-primary" data-email-modal-close>Done</button>
                                </div>
                            </div>
                        </section>
                    </div>
                </section>

                <section class="view staff-view" data-view="invoices">
                    <section class="content-grid invoices-layout">
                        <div class="card">
                            <div class="card-header">
                                <div>
                                    <div class="card-title" id="invoice-form-title">New invoice</div>
                                    <div class="card-subtitle">Add line items and set due dates.</div>
                                </div>
                            </div>
                            <form id="invoice-form" class="form-stack">
                                <input type="hidden" name="id">
                                <label class="field">
                                    <span>Customer</span>
                                    <select name="customer_id" id="invoice-customer-select" required></select>
                                </label>
                                <label class="field">
                                    <span>Issue date</span>
                                    <input type="date" name="issue_date" required>
                                </label>
                                <label class="field">
                                    <span>Due date</span>
                                    <input type="date" name="due_date" required>
                                </label>
                                <label class="field">
                                    <span>Tax amount</span>
                                    <input type="number" name="tax_amount" min="0" step="0.01">
                                </label>
                                <label class="field">
                                    <span>Status</span>
                                    <select name="status">
                                        <option value="draft">Draft</option>
                                        <option value="sent">Sent</option>
                                        <option value="paid">Paid</option>
                                        <option value="overdue">Overdue</option>
                                    </select>
                                </label>
                                <label class="field">
                                    <span>Payment Link</span>
                                    <input type="url" name="payment_link" inputmode="url" autocomplete="off" placeholder="https://pay.monzo.com/…">
                                    <small>Optional payment URL included in the invoice email. This will not be printed on the invoice.</small>
                                </label>

                                <div class="line-items">
                                    <div class="line-items-header">
                                        <span>Line items</span>
                                        <button type="button" class="btn btn-ghost" id="invoice-add-line-item">Add line item</button>
                                    </div>
                                    <div id="invoice-line-items"></div>
                                    <div class="form-hint">Use the Billable ID shown in the Jobs and Subscriptions tables.</div>
                                </div>

                                <div id="invoice-form-status" class="form-hint"></div>
                                <div class="form-actions">
                                    <button type="submit" class="btn btn-primary">Save invoice</button>
                                    <button type="button" class="btn btn-outline" id="invoice-form-cancel">Cancel</button>
                                </div>
                            </form>
                        </div>

                        <div class="card wide">
                            <div class="card-header">
                                <div>
                                    <div class="card-title">Invoices</div>
                                    <div class="card-subtitle">Create, send, and download invoices.</div>
                                </div>
                                <div class="card-header-actions">
                                    <button class="btn btn-outline" id="invoices-paid-toggle" type="button">Paid invoices</button>
                                    <button class="btn btn-outline" id="invoices-refresh">Refresh</button>
                                </div>
                            </div>
                            <div class="filters">
                                <label class="field">
                                    <span>Status</span>
                                    <select id="invoices-filter-status">
                                        <option value="all">All</option>
                                        <option value="draft">Draft</option>
                                        <option value="sent">Sent</option>
                                        <option value="overdue">Overdue</option>
                                    </select>
                                </label>
                                <label class="field">
                                    <span>Customer</span>
                                    <select id="invoices-filter-customer"></select>
                                </label>
                                <button class="btn btn-ghost" id="invoices-clear" type="button">Clear</button>
                            </div>
                            <div class="table" id="invoices-table">
                                <div class="table-row table-header invoices">
                                    <span>Invoice</span>
                                    <span>Customer</span>
                                    <span>Total</span>
                                    <span>Status</span>
                                    <span>Due</span>
                                    <span>Actions</span>
                                </div>
                                <div class="table-row table-empty invoices">
                                    <span>Loading invoices...</span>
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                </div>
                            </div>
                            <div class="table-actions" style="margin-top: 20px;">
                                <button class="btn btn-ghost" id="invoices-load-more" type="button">Load more</button>
                            </div>
                        </div>
                    </section>
                </section>

                <section class="view staff-view admin-view" data-view="admin">
                    <form id="organisation-settings-form" class="admin-only" hidden></form>
                    <div class="settings-layout">
                        <nav class="settings-nav" id="settings-nav" aria-label="Settings sections"><div class="settings-nav-group admin-only"><div class="settings-nav-heading">Organisation</div><a href="#settings-appearance" class="settings-nav-link" data-settings-target="settings-appearance">Appearance</a><a href="#settings-company" class="settings-nav-link" data-settings-target="settings-company">Company & branding</a><a href="#settings-regional" class="settings-nav-link" data-settings-target="settings-regional">Regional</a><a href="#settings-documents" class="settings-nav-link" data-settings-target="settings-documents">Invoices & proposals</a><a href="#settings-email-templates" class="settings-nav-link" data-settings-target="settings-email-templates">Email templates</a><a href="#settings-portal" class="settings-nav-link" data-settings-target="settings-portal">Customer portal</a><a href="#settings-dashboard" class="settings-nav-link" data-settings-target="settings-dashboard">Dashboard & security</a></div><div class="settings-nav-group admin-only"><div class="settings-nav-heading">Integrations</div><a href="#settings-email-delivery" class="settings-nav-link" data-settings-target="settings-email-delivery">Email delivery</a><a href="#settings-payment" class="settings-nav-link" data-settings-target="settings-payment">Payment details</a></div><div class="settings-nav-group admin-only"><div class="settings-nav-heading">Forms</div><a href="#settings-proposal-forms" class="settings-nav-link" data-settings-target="settings-proposal-forms">Proposal forms</a><a href="#settings-customer-forms" class="settings-nav-link" data-settings-target="settings-customer-forms">Customer forms</a></div><div class="settings-nav-group "><div class="settings-nav-heading">Account</div><a href="#settings-profile" class="settings-nav-link" data-settings-target="settings-profile">Profile</a><a href="#settings-password" class="settings-nav-link" data-settings-target="settings-password">Password</a></div></nav>
                        <div class="settings-content">
                        <section class="settings-section admin-only" id="settings-appearance">
                            <div class="settings-section-header"><div><h2 class="settings-section-title">Appearance</h2><p class="settings-section-subtitle">Colours, typography, density and navigation style for everyone using this CRM.</p></div></div>
                            <div class="settings-section-body"><div class="appearance-grid"><div class="appearance-controls"><div class="settings-row"><div class="settings-row-label"><div class="settings-row-title">Colour preset</div><div class="settings-row-hint">Start from a preset, then fine-tune below.</div></div><div class="settings-row-control"><div class="preset-grid"><button type="button" class="preset-swatch" data-preset-primary="#35b8ef" data-preset-accent="#1477a8"><span class="preset-chip" style="background:linear-gradient(135deg,#35b8ef 0 50%,#1477a8 50% 100%)"></span>Web Stamp</button><button type="button" class="preset-swatch" data-preset-primary="#f6821f" data-preset-accent="#c2410c"><span class="preset-chip" style="background:linear-gradient(135deg,#f6821f 0 50%,#c2410c 50% 100%)"></span>Ember</button><button type="button" class="preset-swatch" data-preset-primary="#10b981" data-preset-accent="#047857"><span class="preset-chip" style="background:linear-gradient(135deg,#10b981 0 50%,#047857 50% 100%)"></span>Emerald</button><button type="button" class="preset-swatch" data-preset-primary="#8b5cf6" data-preset-accent="#6d28d9"><span class="preset-chip" style="background:linear-gradient(135deg,#8b5cf6 0 50%,#6d28d9 50% 100%)"></span>Violet</button><button type="button" class="preset-swatch" data-preset-primary="#f43f5e" data-preset-accent="#be123c"><span class="preset-chip" style="background:linear-gradient(135deg,#f43f5e 0 50%,#be123c 50% 100%)"></span>Rose</button><button type="button" class="preset-swatch" data-preset-primary="#475569" data-preset-accent="#1e293b"><span class="preset-chip" style="background:linear-gradient(135deg,#475569 0 50%,#1e293b 50% 100%)"></span>Graphite</button></div></div></div><div class="settings-row"><div class="settings-row-label"><div class="settings-row-title">Brand colours</div><div class="settings-row-hint">Primary is used for buttons, links and highlights.</div></div><div class="settings-row-control"><div class="colour-fields"><label class="colour-field"><input form="organisation-settings-form" name="primary_colour" type="color"><span>Primary</span><code data-colour-value="primary_colour"></code></label><label class="colour-field"><input form="organisation-settings-form" name="accent_colour" type="color"><span>Accent</span><code data-colour-value="accent_colour"></code></label></div></div></div><div class="settings-row"><div class="settings-row-label"><div class="settings-row-title">Font</div><div class="settings-row-hint">Typeface used across the CRM.</div></div><div class="settings-row-control"><div class="segmented" role="radiogroup"><label><input form="organisation-settings-form" type="radio" name="ui_font" value="inter"><span>Inter</span></label><label><input form="organisation-settings-form" type="radio" name="ui_font" value="manrope"><span>Manrope</span></label><label><input form="organisation-settings-form" type="radio" name="ui_font" value="dm-sans"><span>DM Sans</span></label><label><input form="organisation-settings-form" type="radio" name="ui_font" value="system"><span>System</span></label></div></div></div><div class="settings-row"><div class="settings-row-label"><div class="settings-row-title">Density</div><div class="settings-row-hint">Compact fits more information on screen.</div></div><div class="settings-row-control"><div class="segmented" role="radiogroup"><label><input form="organisation-settings-form" type="radio" name="ui_density" value="compact"><span>Compact</span></label><label><input form="organisation-settings-form" type="radio" name="ui_density" value="comfortable"><span>Comfortable</span></label></div></div></div><div class="settings-row"><div class="settings-row-label"><div class="settings-row-title">Corners</div><div class="settings-row-hint">Roundness of cards, buttons and inputs.</div></div><div class="settings-row-control"><div class="segmented" role="radiogroup"><label><input form="organisation-settings-form" type="radio" name="ui_radius" value="sharp"><span>Sharp</span></label><label><input form="organisation-settings-form" type="radio" name="ui_radius" value="default"><span>Default</span></label><label><input form="organisation-settings-form" type="radio" name="ui_radius" value="rounded"><span>Rounded</span></label></div></div></div><div class="settings-row"><div class="settings-row-label"><div class="settings-row-title">Sidebar</div><div class="settings-row-hint">Background style of the main navigation.</div></div><div class="settings-row-control"><div class="segmented" role="radiogroup"><label><input form="organisation-settings-form" type="radio" name="ui_sidebar_style" value="light"><span>Light</span></label><label><input form="organisation-settings-form" type="radio" name="ui_sidebar_style" value="dark"><span>Dark</span></label><label><input form="organisation-settings-form" type="radio" name="ui_sidebar_style" value="brand"><span>Brand</span></label></div></div></div><div class="settings-row"><div class="settings-row-label"><div class="settings-row-title">Navigation</div><div class="settings-row-hint">Extra display options.</div></div><div class="settings-row-control"><div class="settings-checks"><label class="switch-row"><input form="organisation-settings-form" type="checkbox" name="ui_nav_labels"><span>Show section headings</span></label><label class="switch-row"><input form="organisation-settings-form" type="checkbox" name="ui_animations"><span>Enable animations</span></label></div></div></div><div class="settings-row"><div class="settings-row-label"><div class="settings-row-title">Backgrounds</div><div class="settings-row-hint">Page and card colours for each theme.</div></div><div class="settings-row-control"><div class="colour-fields"><label class="colour-field"><input form="organisation-settings-form" name="background_colour" type="color"><span>Light page</span><code data-colour-value="background_colour"></code></label><label class="colour-field"><input form="organisation-settings-form" name="surface_colour" type="color"><span>Light card</span><code data-colour-value="surface_colour"></code></label><label class="colour-field"><input form="organisation-settings-form" name="dark_background_colour" type="color"><span>Dark page</span><code data-colour-value="dark_background_colour"></code></label><label class="colour-field"><input form="organisation-settings-form" name="dark_surface_colour" type="color"><span>Dark card</span><code data-colour-value="dark_surface_colour"></code></label></div></div></div></div><div class="appearance-preview-wrap"><div class="settings-row-title">Live preview</div><div class="appearance-preview" aria-hidden="true"><div class="ap-sidebar"><span class="ap-logo"></span><span class="ap-nav active"></span><span class="ap-nav"></span><span class="ap-nav"></span><span class="ap-nav"></span></div><div class="ap-main"><div class="ap-top"><span></span></div><div class="ap-cards"><div class="ap-card"><i></i><b></b></div><div class="ap-card"><i></i><b></b></div></div><div class="ap-table"><span></span><span></span><span></span></div><div class="ap-btn">Save</div></div></div><div class="settings-row-hint">Changes preview instantly across the CRM. Save to keep them.</div></div></div></div>
                        </section>
                        <section class="settings-section admin-only" id="settings-company">
                            <div class="settings-section-header"><div><h2 class="settings-section-title">Company & branding</h2><p class="settings-section-subtitle">Business details used on documents, emails and the login screen.</p></div></div>
                            <div class="settings-section-body"><div class="settings-fields">
                                    <label class="field"><span>Company name</span><input form="organisation-settings-form" name="company_name" required maxlength="120"></label>
                                    <label class="field"><span>Trading name</span><input form="organisation-settings-form" name="trading_name" maxlength="120"></label>
                                    <label class="field"><span>Business email</span><input form="organisation-settings-form" name="business_email" type="email"></label>
                                    <label class="field"><span>Phone</span><input form="organisation-settings-form" name="business_phone"></label>
                                    <label class="field"><span>Website</span><input form="organisation-settings-form" name="website_url" type="url"></label>
                                    <label class="field"><span>Company number</span><input form="organisation-settings-form" name="company_number"></label>
                                    <label class="field"><span>VAT number</span><input form="organisation-settings-form" name="vat_number"></label>
                                    <label class="field"><span>Login title</span><input form="organisation-settings-form" name="login_title" required></label>
                                    <label class="field settings-field-wide"><span>Business address</span><textarea form="organisation-settings-form" name="business_address" rows="3"></textarea></label>
                                    <label class="field settings-field-wide"><span>Footer text</span><input form="organisation-settings-form" name="footer_text" maxlength="500"></label>
                                </div><div class="settings-subsection"><div class="settings-row-title">Logo</div><div class="settings-row-hint">Shown in the top navigation. PNG, JPG or SVG.</div><form id="logo-upload-form" class="form-stack">
                                <label class="field">
                                    <span>Logo file (PNG, JPG, SVG)</span>
                                    <input type="file" name="logo" accept=".png,.jpg,.jpeg,.svg" required>
                                </label>
                                <div id="logo-upload-status" class="form-hint"></div>
                                <button type="submit" class="btn btn-primary">Upload logo</button>
                            </form></div></div>
                        </section>
                        <section class="settings-section admin-only" id="settings-regional">
                            <div class="settings-section-header"><div><h2 class="settings-section-title">Regional & financial</h2><p class="settings-section-subtitle">Currency, dates and the start of your financial year.</p></div></div>
                            <div class="settings-section-body"><div class="settings-fields">
                                    <label class="field"><span>Currency</span><select form="organisation-settings-form" name="currency"><option>GBP</option><option>EUR</option><option>USD</option></select></label>
                                    <label class="field"><span>Timezone</span><select form="organisation-settings-form" name="timezone"><option>Europe/London</option><option>Europe/Dublin</option><option>America/New_York</option><option>America/Los_Angeles</option><option>UTC</option></select></label>
                                    <label class="field"><span>Date format</span><select form="organisation-settings-form" name="date_format"><option value="d/m/Y">DD/MM/YYYY</option><option value="m/d/Y">MM/DD/YYYY</option><option value="Y-m-d">YYYY-MM-DD</option></select></label>
                                    <label class="field"><span>Financial year starts</span><select form="organisation-settings-form" name="financial_year_start_month"><option value="1">January</option><option value="4">April</option><option value="7">July</option><option value="10">October</option></select></label>
                                </div></div>
                        </section>
                        <section class="settings-section admin-only" id="settings-documents">
                            <div class="settings-section-header"><div><h2 class="settings-section-title">Invoices & proposals</h2><p class="settings-section-subtitle">Numbering, terms and default wording for new documents.</p></div></div>
                            <div class="settings-section-body"><div class="settings-fields">
                                    <label class="field"><span>Invoice prefix</span><input form="organisation-settings-form" name="invoice_prefix" required></label><label class="field"><span>Payment terms (days)</span><input form="organisation-settings-form" name="invoice_payment_terms_days" type="number" min="0"></label>
                                    <label class="field"><span>Default tax rate (%)</span><input form="organisation-settings-form" name="default_tax_rate" type="number" min="0" max="100" step="0.01"></label><label class="field"><span>Proposal prefix</span><input form="organisation-settings-form" name="proposal_prefix" required></label>
                                    <label class="field"><span>Proposal validity (days)</span><input form="organisation-settings-form" name="proposal_validity_days" type="number" min="1"></label>
                                    <label class="field settings-field-wide"><span>Default invoice notes</span><textarea form="organisation-settings-form" name="invoice_notes" rows="3"></textarea></label>
                                    <label class="field settings-field-wide"><span>Invoice footer</span><textarea form="organisation-settings-form" name="invoice_footer" rows="2"></textarea></label>
                                    <label class="field settings-field-wide"><span>Default proposal terms</span><textarea form="organisation-settings-form" name="proposal_terms" rows="4"></textarea></label>
                                </div></div>
                        </section>
                        <section class="settings-section admin-only" id="settings-email-templates">
                            <div class="settings-section-header"><div><h2 class="settings-section-title">Email templates</h2><p class="settings-section-subtitle">Sender details and the default wording of outgoing emails.</p></div></div>
                            <div class="settings-section-body"><div class="settings-fields">
                                    <label class="field"><span>Sender name</span><input form="organisation-settings-form" name="sender_name" required></label><label class="field"><span>Reply-to email</span><input form="organisation-settings-form" name="reply_to_email" type="email"></label>
                                    <label class="field settings-field-wide"><span>Email signature</span><textarea form="organisation-settings-form" name="email_signature" rows="3"></textarea></label>
                                    <label class="field settings-field-wide"><span>Invoice email template</span><textarea form="organisation-settings-form" name="invoice_email_template" rows="4" placeholder="Use placeholders such as @{{customer_name}} and @{{invoice_number}}"></textarea></label>
                                    <label class="field settings-field-wide"><span>Proposal email template</span><textarea form="organisation-settings-form" name="proposal_email_template" rows="4"></textarea></label>
                                    <label class="field settings-field-wide"><span>Reminder email template</span><textarea form="organisation-settings-form" name="reminder_email_template" rows="4"></textarea></label>
                                </div></div>
                        </section>
                        <section class="settings-section admin-only" id="settings-portal">
                            <div class="settings-section-header"><div><h2 class="settings-section-title">Customer portal</h2><p class="settings-section-subtitle">What customers can see and do when they sign in.</p></div></div>
                            <div class="settings-section-body"><div class="settings-fields">
                                    <label class="field settings-field-wide"><span>Welcome message</span><textarea form="organisation-settings-form" name="portal_welcome_message" rows="3"></textarea></label><label class="field"><span>Support email</span><input form="organisation-settings-form" name="portal_support_email" type="email"></label>
                                    <div class="settings-checks settings-field-wide"><label class="check-row"><input form="organisation-settings-form" type="checkbox" name="portal_show_jobs"><span>Show jobs</span></label><label class="check-row"><input form="organisation-settings-form" type="checkbox" name="portal_show_invoices"><span>Show invoices</span></label><label class="check-row"><input form="organisation-settings-form" type="checkbox" name="portal_show_proposals"><span>Show proposals</span></label><label class="check-row"><input form="organisation-settings-form" type="checkbox" name="portal_show_subscriptions"><span>Show subscriptions</span></label><label class="check-row"><input form="organisation-settings-form" type="checkbox" name="portal_allow_invoice_payment"><span>Allow invoice payment updates</span></label><label class="check-row"><input form="organisation-settings-form" type="checkbox" name="portal_allow_proposal_approval"><span>Allow proposal approval</span></label></div>
                                </div></div>
                        </section>
                        <section class="settings-section admin-only" id="settings-dashboard">
                            <div class="settings-section-header"><div><h2 class="settings-section-title">Dashboard & security</h2><p class="settings-section-subtitle">Targets, warnings and session defaults.</p></div></div>
                            <div class="settings-section-body"><div class="settings-fields">
                                    <label class="field"><span>Session timeout (minutes)</span><input form="organisation-settings-form" name="session_timeout_minutes" type="number" min="15"></label><label class="field"><span>Default reporting period</span><select form="organisation-settings-form" name="default_dashboard_period"><option value="week">Week</option><option value="month">Month</option><option value="quarter">Quarter</option><option value="year">Year</option></select></label>
                                    <label class="field"><span>MRR target</span><input form="organisation-settings-form" name="mrr_target" type="number" min="0" step="0.01"></label><label class="field"><span>Revenue target</span><input form="organisation-settings-form" name="revenue_target" type="number" min="0" step="0.01"></label>
                                    <label class="field"><span>Overdue warning (days)</span><input form="organisation-settings-form" name="overdue_warning_days" type="number" min="0"></label><label class="field"><span>Lead inactivity warning (days)</span><input form="organisation-settings-form" name="lead_inactivity_days" type="number" min="1"></label>
                                    <div class="settings-checks settings-field-wide"><label class="check-row"><input form="organisation-settings-form" type="checkbox" name="show_today_overdue"><span>Show overdue actions in Today</span></label><label class="check-row"><input form="organisation-settings-form" type="checkbox" name="show_today_upcoming"><span>Show upcoming actions</span></label><label class="check-row"><input form="organisation-settings-form" type="checkbox" name="show_today_invoices"><span>Show invoices</span></label><label class="check-row"><input form="organisation-settings-form" type="checkbox" name="show_today_proposals"><span>Show proposals</span></label></div>
                                </div></div>
                        </section>
                        <div class="settings-savebar admin-only">
                            <div id="organisation-settings-status" class="form-hint" aria-live="polite"></div>
                            <button class="btn btn-primary" type="submit" form="organisation-settings-form">Save changes</button>
                        </div>
                        <section class="settings-section admin-only" id="settings-email-delivery">
                            <div class="settings-section-header"><div><h2 class="settings-section-title">Email delivery</h2><p class="settings-section-subtitle">Choose how invoices and notifications are sent.</p></div></div>
                            <div class="settings-section-body"><form id="smtp2go-settings-form" class="form-stack">
                                <label class="field">
                                    <span>Provider</span>
                                    <select name="smtp2go_enabled" id="smtp2go-enabled">
                                        <option value="0">Default server</option>
                                        <option value="1">SMTP2GO API</option>
                                    </select>
                                </label>
                                <label class="field">
                                    <span>SMTP2GO API key</span>
                                    <input type="password" name="smtp2go_api_key" id="smtp2go-api-key" placeholder="Paste key to save or rotate">
                                </label>
                                <div class="form-hint" id="smtp2go-api-key-mask"></div>
                                <div id="smtp2go-settings-status" class="form-hint"></div>
                                <button type="submit" class="btn btn-primary">Save mail settings</button>
                            </form></div>
                        </section>
                        <section class="settings-section admin-only" id="settings-payment">
                            <div class="settings-section-header"><div><h2 class="settings-section-title">Payment details</h2><p class="settings-section-subtitle">Bank details shown on generated invoice PDFs.</p></div></div>
                            <div class="settings-section-body"><form id="invoice-settings-form" class="form-stack">
                                <label class="field">
                                    <span>Account Name</span>
                                    <input type="text" name="account_name" id="invoice-account-name" required>
                                </label>
                                <label class="field">
                                    <span>Sort Code</span>
                                    <input type="text" name="sort_code" id="invoice-sort-code" required>
                                </label>
                                <label class="field">
                                    <span>Account Number</span>
                                    <input type="text" name="account_number" id="invoice-account-number" required>
                                </label>
                                <div id="invoice-settings-status" class="form-hint"></div>
                                <button type="submit" class="btn btn-primary">Save payment settings</button>
                            </form></div>
                        </section>
                        <section class="settings-section admin-only" id="settings-proposal-forms">
                            <div class="settings-section-header"><div><h2 class="settings-section-title">Proposal forms</h2><p class="settings-section-subtitle">Choose a proposal form to edit its questions.</p></div><button class="btn btn-outline btn-small" id="proposal-forms-add-type" type="button">Add type</button></div>
                            <div class="settings-section-body"><div id="proposal-forms-editor" class="form-stack"></div>
                            <div id="proposal-forms-settings-status" class="form-hint"></div></div>
                        </section>
                        <section class="settings-section admin-only" id="settings-customer-forms">
                            <div class="settings-section-header"><div><h2 class="settings-section-title">Customer forms</h2><p class="settings-section-subtitle">Forms that can be sent from a customer's page.</p></div><button class="btn btn-outline btn-small" id="customer-forms-add-type" type="button">Add form</button></div>
                            <div class="settings-section-body"><div id="customer-forms-editor" class="form-stack"></div>
                            <div id="customer-forms-settings-status" class="form-hint"></div></div>
                        </section>
                        <section class="settings-section " id="settings-profile">
                            <div class="settings-section-header"><div><h2 class="settings-section-title">Profile</h2><p class="settings-section-subtitle">Your account contact details.</p></div></div>
                            <div class="settings-section-body"><form id="profile-form" class="form-stack">
                                <label class="field">
                                    <span>Name</span>
                                    <input type="text" name="name" id="profile-name" required>
                                </label>
                                <label class="field">
                                    <span>Email</span>
                                    <input type="email" name="email" id="profile-email" required>
                                </label>
                                <label class="field">
                                    <span>Phone</span>
                                    <input type="tel" name="phone" id="profile-phone" maxlength="50" autocomplete="tel" placeholder="01271 442096">
                                    <small class="form-hint">Used as the “prepared by” phone number on new SEO and social reports.</small>
                                </label>
                                <div id="profile-form-status" class="form-hint"></div>
                                <button type="submit" class="btn btn-primary">Save profile</button>
                            </form></div>
                        </section>
                        <section class="settings-section " id="settings-password">
                            <div class="settings-section-header"><div><h2 class="settings-section-title">Password</h2><p class="settings-section-subtitle">Choose a new account password.</p></div></div>
                            <div class="settings-section-body"><form id="password-form" class="form-stack">
                                <label class="field">
                                    <span>Current password</span>
                                    <input type="password" name="current_password" id="current-password" required>
                                </label>
                                <label class="field">
                                    <span>New password</span>
                                    <input type="password" name="password" id="new-password" required>
                                </label>
                                <label class="field">
                                    <span>Confirm new password</span>
                                    <input type="password" name="password_confirmation" id="new-password-confirmation" required>
                                </label>
                                <div id="password-form-status" class="form-hint"></div>
                                <button type="submit" class="btn btn-primary">Update password</button>
                            </form></div>
                        </section>
                        </div>
                    </div>
                </section>

                <section class="view staff-view admin-only-view" data-view="proposal-form-edit">
                    <section class="content-grid">
                        <div class="card wide admin-only">
                            <div class="card-header">
                                <div>
                                    <div class="card-title" id="proposal-form-edit-title">Edit proposal form</div>
                                    <div class="card-subtitle">Update the form name and questions shown when creating this proposal type.</div>
                                </div>
                                <button class="btn btn-outline" id="proposal-form-edit-back" type="button">Back to Admin</button>
                            </div>
                            <form id="proposal-forms-settings-form" class="form-stack">
                                <label class="field">
                                    <span>Proposal type name</span>
                                    <input type="text" id="proposal-form-edit-label" required>
                                </label>
                                <div id="proposal-form-edit-editor" class="form-stack"></div>
                                <div id="proposal-form-edit-status" class="form-hint"></div>
                                <div class="form-actions">
                                    <button type="button" class="btn btn-outline" id="proposal-form-edit-add-question">Add question</button>
                                    <button type="submit" class="btn btn-primary">Save form</button>
                                    <button type="button" class="btn btn-ghost" id="proposal-form-edit-delete">Delete form</button>
                                </div>
                            </form>
                        </div>
                    </section>
                </section>

                <section class="view staff-view admin-only-view" data-view="customer-form-edit">
                    <section class="content-grid">
                        <div class="card wide admin-only">
                            <div class="card-header">
                                <div>
                                    <div class="card-title" id="customer-form-edit-title">Edit customer form</div>
                                    <div class="card-subtitle">Update the form name and questions shown to customers in their portal.</div>
                                </div>
                                <button class="btn btn-outline" id="customer-form-edit-back" type="button">Back to Admin</button>
                            </div>
                            <form id="customer-forms-settings-form" class="form-stack">
                                <label class="field">
                                    <span>Form name</span>
                                    <input type="text" id="customer-form-edit-label" required>
                                </label>
                                <div id="customer-form-edit-editor" class="form-stack"></div>
                                <div id="customer-form-edit-status" class="form-hint"></div>
                                <div class="form-actions">
                                    <button type="button" class="btn btn-outline" id="customer-form-edit-add-question">Add question</button>
                                    <button type="submit" class="btn btn-primary">Save form</button>
                                    <button type="button" class="btn btn-ghost" id="customer-form-edit-delete">Delete form</button>
                                </div>
                            </form>
                        </div>
                    </section>
                </section>

                <section class="view portal-view" data-view="portal">
                    <section class="content-grid">
                        <div class="card wide">
                            <div class="card-header">
                                <div>
                                    <div class="card-title">Your invoices</div>
                                    <div class="card-subtitle">Download or review billing history</div>
                                </div>
                                <button class="btn btn-outline" id="portal-download-latest">Download latest PDF</button>
                            </div>
                            <div class="table" id="portal-invoices">
                                <div class="table-row table-header portal-invoices">
                                    <span>Invoice</span>
                                    <span>Status</span>
                                    <span>Amount</span>
                                    <span>Due</span>
                                    <span>Actions</span>
                                </div>
                                <div class="table-row table-empty portal-invoices">
                                    <span>Loading invoices...</span>
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                </div>
                            </div>
                        </div>

                        <div class="card">
                            <div class="card-header">
                                <div>
                                    <div class="card-title">Your websites</div>
                                    <div class="card-subtitle">Quick login links</div>
                                </div>
                            </div>
                            <div class="stack" id="portal-websites">
                                <div class="site-card">
                                    <div>
                                        <div class="site-name">Loading websites...</div>
                                        <div class="site-url">Please wait.</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    <section class="content-grid">
                        <div class="card wide">
                            <div class="card-header">
                                <div>
                                    <div class="card-title">Your jobs</div>
                                    <div class="card-subtitle">All one-off jobs on your account</div>
                                </div>
                            </div>
                            <div class="table" id="portal-jobs">
                                <div class="table-row table-header portal-jobs">
                                    <span>Description</span>
                                    <span>Cost</span>
                                    <span>Status</span>
                                    <span>Completed</span>
                                </div>
                                <div class="table-row table-empty portal-jobs">
                                    <span>Loading jobs...</span>
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                </div>
                            </div>
                        </div>

                        <div class="card">
                            <div class="card-header">
                                <div>
                                    <div class="card-title">Your subscriptions</div>
                                    <div class="card-subtitle">All recurring services</div>
                                </div>
                            </div>
                            <div class="table" id="portal-subscriptions">
                                <div class="table-row table-header portal-subscriptions">
                                    <span>Description</span>
                                    <span>Monthly</span>
                                    <span>Status</span>
                                    <span>Next invoice</span>
                                </div>
                                <div class="table-row table-empty portal-subscriptions">
                                    <span>Loading subscriptions...</span>
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                </div>
                            </div>
                        </div>
                    </section>
                </section>

                <section class="view portal-view" data-view="portal-websites">
                    <section class="content-grid"><div class="card wide"><div class="card-header"><div><div class="card-title">Your websites</div><div class="card-subtitle">Current availability, maintenance and service information.</div></div><button class="btn btn-outline" id="portal-websites-refresh" type="button">Refresh</button></div><div class="stack" id="portal-websites-detail"><div class="site-card"><div><div class="site-name">Loading websites…</div></div></div></div></div>
                        <div class="card wide">
                            <div class="card-header">
                                <div>
                                    <div class="card-title">Your SEO reports</div>
                                    <div class="card-subtitle">Monthly reports on how your website is performing in Google.</div>
                                </div>
                            </div>
                            <div class="table" id="portal-seo-reports">
                                <div class="table-row table-header portal-seo-reports">
                                    <span>Report</span>
                                    <span>Month</span>
                                    <span>Website</span>
                                    <span>Issued</span>
                                    <span>Actions</span>
                                </div>
                                <div class="table-row table-empty portal-seo-reports">
                                    <span>Loading SEO reports...</span>
                                    <span></span><span></span><span></span><span></span>
                                </div>
                            </div>
                        </div>
                        <div class="card wide">
                            <div class="card-header">
                                <div>
                                    <div class="card-title">Your social media reports</div>
                                    <div class="card-subtitle">Monthly reports on how your social media channels are growing.</div>
                                </div>
                            </div>
                            <div class="table" id="portal-social-reports">
                                <div class="table-row table-header portal-seo-reports">
                                    <span>Report</span>
                                    <span>Month</span>
                                    <span>Channels</span>
                                    <span>Issued</span>
                                    <span>Actions</span>
                                </div>
                                <div class="table-row table-empty portal-seo-reports">
                                    <span>Loading social media reports...</span>
                                    <span></span><span></span><span></span><span></span>
                                </div>
                            </div>
                        </div>
                    </section>
                </section>

                <section class="view portal-view" data-view="portal-website-detail">
                    <section class="content-grid portal-website-layout">
                        <div class="card wide">
                            <div class="card-header"><div><div class="card-title" id="portal-website-detail-title">Website</div><div class="card-subtitle" id="portal-website-detail-domain">Loading details…</div></div><div class="card-header-actions"><a class="btn btn-primary" id="portal-website-visit" href="#" target="_blank" rel="noopener">Visit website</a><button class="btn btn-outline" id="portal-website-detail-back" type="button">Back</button></div></div>
                            <p class="portal-site-headline" id="portal-website-headline"></p>
                        </div>
                        <div class="card wide"><div class="card-header"><div><div class="card-title">How your website is doing</div><div class="card-subtitle">A live check of uptime, security, maintenance and speed.</div></div></div><div class="health-band" id="portal-website-health"></div></div>
                        <div class="card wide" id="portal-website-detail-analytics-card" hidden><div class="card-header"><div><div class="card-title">Visitors</div><div class="card-subtitle" id="portal-website-analytics-subtitle">Traffic to your website.</div></div></div><div class="analytics-tiles" id="portal-website-analytics-tiles"></div><div class="analytics-chart" id="portal-website-analytics-chart"></div><div class="analytics-breakdowns" id="portal-website-analytics-breakdowns"></div></div>
                        <div class="card wide" id="portal-website-extras-card" hidden><div class="card-header"><div><div class="card-title">Good to know</div><div class="card-subtitle">Extra details about your website and hosting.</div></div></div><div class="detail-grid" id="portal-website-detail-care"></div></div>
                    </section>
                </section>

                <section class="view portal-view" data-view="portal-proposals">
                    <section class="content-grid">
                        <div class="card wide">
                            <div class="card-header">
                                <div>
                                    <div class="card-title">Your proposals</div>
                                    <div class="card-subtitle">Review, approve, decline, and download proposal PDFs</div>
                                </div>
                                <button class="btn btn-outline" id="portal-proposals-refresh" type="button">Refresh</button>
                            </div>
                            <div class="table" id="portal-proposals">
                                <div class="table-row table-header portal-proposals">
                                    <span>Proposal</span>
                                    <span>Title</span>
                                    <span>Total</span>
                                    <span>Status</span>
                                    <span>Expires</span>
                                    <span>Actions</span>
                                </div>
                                <div class="table-row table-empty portal-proposals">
                                    <span>Loading proposals...</span>
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                </div>
                            </div>
                        </div>
                    </section>
                </section>

                <section class="view portal-view" data-view="portal-forms">
                    <section class="content-grid">
                        <div class="card wide">
                            <div class="card-header">
                                <div>
                                    <div class="card-title">Forms</div>
                                    <div class="card-subtitle">Complete forms requested by WebStamp and review previous submissions.</div>
                                </div>
                                <button class="btn btn-outline" id="portal-forms-refresh" type="button">Refresh</button>
                            </div>
                            <div class="table" id="portal-forms-table">
                                <div class="table-row table-header portal-forms">
                                    <span>Form</span><span>Status</span><span>Sent</span><span>Completed</span><span>Actions</span>
                                </div>
                                <div class="table-row table-empty portal-forms">
                                    <span>No forms available.</span><span></span><span></span><span></span><span></span>
                                </div>
                            </div>
                        </div>

                        <div class="crm-modal-backdrop" id="portal-form-panel" hidden>
                            <section class="crm-modal customer-form-modal" role="dialog" aria-modal="true" aria-labelledby="portal-form-title">
                            <div class="crm-modal-header">
                                <div>
                                    <div class="card-title" id="portal-form-title">Customer form</div>
                                    <div class="card-subtitle" id="portal-form-subtitle"></div>
                                </div>
                                <button class="crm-modal-close" id="portal-form-close" type="button" aria-label="Close">×</button>
                            </div>
                            <form id="portal-customer-form" class="form-stack">
                                <div id="portal-form-fields" class="form-stack"></div>
                                <div id="portal-form-status" class="form-hint"></div>
                                <button class="btn btn-primary" id="portal-form-submit" type="submit">Submit Form</button>
                            </form>
                            </section>
                        </div>
                    </section>
                </section>

                <section class="view portal-view" data-view="portal-support">
                    <section class="content-grid">
                        <div class="card wide">
                            <div class="card-header">
                                <div>
                                    <div class="card-title">Support</div>
                                    <div class="card-subtitle">Send us details so we can troubleshoot quickly.</div>
                                </div>
                            </div>
                            <form id="portal-support-form" class="form-stack" enctype="multipart/form-data">
                                <label class="field">
                                    <span>What's the problem?</span>
                                    <input type="text" name="problem" id="portal-support-problem" required>
                                </label>
                                <label class="field">
                                    <span>Tell us about this issue</span>
                                    <textarea name="message" id="portal-support-message" rows="6" required></textarea>
                                </label>
                                <label class="field">
                                    <span>Upload a screenshot of the issue to help us troubleshoot</span>
                                    <input type="file" name="screenshot" id="portal-support-screenshot" accept="image/*,application/pdf">
                                </label>
                                <div id="portal-support-status" class="form-hint"></div>
                                <button type="submit" class="btn btn-primary">Send support request</button>
                            </form>
                        </div>
                    </section>
                </section>

                <section class="view portal-view" data-view="portal-admin">
                    <section class="content-grid">
                        <div class="card wide">
                            <div class="card-header">
                                <div>
                                    <div class="card-title">Account settings</div>
                                    <div class="card-subtitle">Update your portal details and password</div>
                                </div>
                            </div>
                            <form id="portal-profile-form" class="form-stack">
                                <label class="field">
                                    <span>Name</span>
                                    <input type="text" name="name" id="portal-profile-name" required>
                                </label>
                                <label class="field">
                                    <span>Email</span>
                                    <input type="email" name="email" id="portal-profile-email" required>
                                </label>
                                <label class="field">
                                    <span>Phone number</span>
                                    <input type="tel" name="phone" id="portal-profile-phone" autocomplete="tel" maxlength="50">
                                </label>
                                <label class="field">
                                    <span>Billing address</span>
                                    <textarea name="billing_address" id="portal-profile-billing-address" rows="3" required></textarea>
                                </label>
                                <div id="portal-profile-status" class="form-hint"></div>
                                <button type="submit" class="btn btn-primary">Save details</button>
                            </form>

                            <hr style="margin: 22px 0; border: 0; border-top: 1px solid var(--border);">

                            <form id="portal-password-form" class="form-stack">
                                <label class="field">
                                    <span>Current password</span>
                                    <input type="password" name="current_password" required>
                                </label>
                                <label class="field">
                                    <span>New password</span>
                                    <input type="password" name="password" required>
                                </label>
                                <label class="field">
                                    <span>Confirm new password</span>
                                    <input type="password" name="password_confirmation" required>
                                </label>
                                <div id="portal-password-status" class="form-hint"></div>
                                <button type="submit" class="btn btn-primary">Update password</button>
                            </form>
                        </div>
                    </section>
                </section>
            </main>
        </div>

        <div class="crm-modal-backdrop proposal-viewer-backdrop" id="portal-proposal-viewer" hidden>
            <section class="proposal-viewer" role="dialog" aria-modal="true" aria-labelledby="portal-proposal-viewer-title">
                <header class="proposal-viewer-header">
                    <div class="proposal-viewer-heading">
                        <div class="card-title" id="portal-proposal-viewer-title">Proposal</div>
                        <div class="card-subtitle" id="portal-proposal-viewer-subtitle"></div>
                    </div>
                    <span class="pill" id="portal-proposal-viewer-status"></span>
                    <button class="proposal-viewer-close" id="portal-proposal-viewer-close" type="button" aria-label="Close">×</button>
                </header>
                <div class="proposal-viewer-body">
                    <div class="proposal-viewer-message" id="portal-proposal-viewer-message">Loading proposal…</div>
                    <iframe class="proposal-viewer-frame" id="portal-proposal-viewer-frame" title="Proposal PDF" hidden></iframe>
                </div>
                <footer class="proposal-viewer-footer">
                    <button class="btn btn-outline" id="portal-proposal-viewer-download" type="button">Download PDF</button>
                    <div class="proposal-viewer-actions" id="portal-proposal-viewer-decision">
                        <button class="btn btn-outline" type="button" data-viewer-status="declined">Decline</button>
                        <button class="btn btn-primary" type="button" data-viewer-status="approved">Approve</button>
                    </div>
                    <div class="proposal-viewer-actions proposal-viewer-confirm" id="portal-proposal-viewer-confirm" hidden>
                        <span class="proposal-viewer-confirm-text" id="portal-proposal-viewer-confirm-text"></span>
                        <button class="btn btn-outline" id="portal-proposal-viewer-cancel" type="button">Cancel</button>
                        <button class="btn btn-primary" id="portal-proposal-viewer-confirm-button" type="button">Confirm</button>
                    </div>
                    <div class="proposal-viewer-outcome" id="portal-proposal-viewer-outcome" hidden></div>
                </footer>
            </section>
        </div>

        <div class="crm-modal-backdrop proposal-viewer-backdrop" id="portal-seo-report-viewer" hidden>
            <section class="proposal-viewer" role="dialog" aria-modal="true" aria-labelledby="portal-seo-report-viewer-title">
                <header class="proposal-viewer-header">
                    <div class="proposal-viewer-heading">
                        <div class="card-title" id="portal-seo-report-viewer-title">SEO report</div>
                        <div class="card-subtitle" id="portal-seo-report-viewer-subtitle"></div>
                    </div>
                    <button class="proposal-viewer-close" id="portal-seo-report-viewer-close" type="button" aria-label="Close">×</button>
                </header>
                <div class="proposal-viewer-body">
                    <div class="proposal-viewer-message" id="portal-seo-report-viewer-message">Loading report…</div>
                    <iframe class="proposal-viewer-frame" id="portal-seo-report-viewer-frame" title="SEO report PDF" hidden></iframe>
                </div>
                <footer class="proposal-viewer-footer">
                    <button class="btn btn-outline" id="portal-seo-report-viewer-download" type="button">Download PDF</button>
                </footer>
            </section>
        </div>

        <div class="crm-modal-backdrop" id="opportunity-follow-up-modal" hidden>
            <section class="crm-modal" role="dialog" aria-modal="true" aria-labelledby="opportunity-follow-up-title">
                <div class="crm-modal-header">
                    <div><div class="card-title" id="opportunity-follow-up-title">Schedule follow-up</div><div class="card-subtitle" id="opportunity-follow-up-subtitle">Choose when the administrator should be reminded.</div></div>
                    <button class="crm-modal-close" id="opportunity-follow-up-close" type="button" aria-label="Close">×</button>
                </div>
                <form id="opportunity-follow-up-form" class="form-stack">
                    <label class="field"><span>Follow-up date</span><input type="date" name="due_date" id="opportunity-follow-up-date" required></label>
                    <label class="field"><span>Notes</span><textarea name="notes" rows="5" placeholder="What should you discuss or prepare for this follow-up?"></textarea></label>
                    <div id="opportunity-follow-up-status" class="form-hint"></div>
                    <button class="btn btn-primary" type="submit">Save follow-up</button>
                </form>
            </section>
        </div>

        <div class="crm-modal-backdrop" id="customer-website-modal" hidden>
            <section class="crm-modal customer-form-modal customer-website-modal" role="dialog" aria-modal="true" aria-labelledby="customer-website-title">
                <div class="crm-modal-header">
                    <div><div class="card-title" id="customer-website-title">Add website</div><div class="card-subtitle" id="customer-website-modal-subtitle">Choose how this website should be connected.</div></div>
                    <button class="crm-modal-close" id="customer-website-modal-close" type="button" aria-label="Close">×</button>
                </div>

                <div id="customer-website-customer-step" class="form-stack" hidden>
                    <label class="field"><span>Which customer is this website for?</span><select id="customer-website-customer-select" required><option value="">Select customer</option></select></label>
                    <div id="customer-website-customer-status" class="form-hint">Choose the customer first, then the CRM will guide you through the correct setup.</div>
                    <div class="form-actions"><button class="btn btn-primary" id="customer-website-customer-continue" type="button">Continue</button></div>
                </div>

                <div id="customer-website-choice" class="website-add-choices">
                    <button class="website-add-choice" type="button" data-customer-website-mode="create">
                        <strong>Create with Krystal</strong><span>Create a new cPanel account and add it to the CRM automatically.</span><small>Recommended for a new hosted website</small>
                    </button>
                    <button class="website-add-choice" type="button" data-customer-website-mode="connect">
                        <strong>Connect existing Krystal website</strong><span>Find a domain already hosted in your Krystal account and link it to this customer.</span><small>No technical mapping required</small>
                    </button>
                    <button class="website-add-choice website-add-choice-secondary" type="button" data-customer-website-mode="external">
                        <strong>Add externally hosted website</strong><span>Add a website that is not hosted through your Krystal account.</span>
                    </button>
                </div>

                <form id="customer-website-krystal-form" class="form-stack" hidden>
                    <div class="guided-customer-label">Customer: <strong id="customer-website-krystal-customer">—</strong></div>
                    <div class="website-setup-steps" id="customer-website-provisioning-steps" aria-label="Website creation steps"><div class="active"><span>1</span><strong>Details</strong></div><div><span>2</span><strong>Hosting</strong></div><div><span>3</span><strong>WordPress</strong></div><div><span>4</span><strong>Create</strong></div><div><span>5</span><strong>DNS &amp; SSL</strong></div></div>
                    <section data-provision-stage="1"><label class="field"><span>Website name</span><input name="name" required placeholder="Customer website"></label><div class="website-add-choices compact"><label class="website-add-choice"><input type="radio" name="environment" value="development" checked><strong>Development website</strong><span>Create on a private, search-blocked development subdomain and launch later.</span></label><label class="website-add-choice"><input type="radio" name="environment" value="production"><strong>Live website</strong><span>Create directly on its public domain.</span></label></div><label class="field" data-live-domain hidden><span>Live domain</span><input name="domain" placeholder="example.co.uk" inputmode="url" autocapitalize="none" spellcheck="false"></label><div class="guided-customer-label" data-development-domain><span>Development address</span><strong id="customer-website-development-domain">Enter a website name to generate an address</strong><button class="btn btn-outline btn-small" id="customer-website-regenerate-domain" type="button">Regenerate</button><small>The CRM checks both its own records and live Krystal accounts before using this address.</small></div><div class="form-actions"><button type="button" class="btn btn-outline" data-customer-website-back>Back</button><button type="button" class="btn btn-primary" data-provision-next>Continue</button></div></section>
                    <section data-provision-stage="2" hidden><label class="field"><span>Krystal hosting package</span><select name="hosting_package_id" id="customer-website-krystal-package" required><option value="">Select package</option></select></label><div class="guided-customer-label">WordPress websites need a package with Shell Access enabled (custom code websites do not). The CRM will create a separate cPanel account for this website.</div><div class="form-actions"><button type="button" class="btn btn-outline" data-provision-back>Back</button><button type="button" class="btn btn-primary" data-provision-next>Continue</button></div></section>
                    <section data-provision-stage="3" hidden><label class="field"><span>Website type</span><select name="website_type"><option value="wordpress">WordPress</option><option value="custom">Custom code (Web Stamp CMS)</option><option value="blank">Blank hosting</option></select></label><div class="guided-customer-label" data-custom-only hidden><strong>Custom code website</strong><br>The CRM creates the hosting, connects SSL and writes <code>ws-config.php</code> (the site's address, development mode and CRM connection). Then upload the website files to <code>public_html</code>; monitoring connects by itself once the Web Stamp CMS is in place.</div><label class="field" data-wordpress-only><span>Setup profile</span><select name="wordpress_profile_id" id="customer-website-krystal-profile"><option value="">Standard defaults</option></select></label><label class="field" data-wordpress-only><span>Site title</span><input name="site_title" placeholder="Uses website name if blank"></label><label class="field" data-wordpress-only><span>WordPress admin username</span><input name="admin_username" value="webstamp_admin" autocomplete="off"></label><label class="field" data-wordpress-only><span>WordPress admin email</span><input name="admin_email" type="email" autocomplete="off"></label><label class="check-row" data-wordpress-only><input name="discourage_search_engines" type="checkbox"><span>Discourage search engines until launch</span></label><label class="check-row" data-wordpress-only><input name="install_agent" type="checkbox" checked><span>Set up WebStamp monitoring</span></label><div class="form-actions"><button type="button" class="btn btn-outline" data-provision-back>Back</button><button type="button" class="btn btn-primary" data-provision-next>Review setup</button></div></section>
                    <section data-provision-stage="4" hidden><div class="guided-customer-label"><strong>Ready to create</strong><br><span id="customer-website-review-text">The CRM will create the cPanel account, install and configure WordPress, then check DNS and SSL. No existing files will be overwritten.</span></div><div class="form-actions"><button type="button" class="btn btn-outline" data-provision-back>Back</button><button type="submit" class="btn btn-primary">Create and connect website</button></div></section>
                    <section data-provision-stage="5" hidden><div class="guided-customer-label" id="customer-website-provisioning-result">Starting setup…</div><div id="customer-website-provisioning-checklist" class="stack"></div><div class="form-actions"><button type="button" class="btn btn-outline" data-provision-check hidden>Check again</button><button type="button" class="btn btn-primary" data-provision-finish>Done</button></div></section>
                    <div id="customer-website-krystal-status" class="form-hint"></div>
                </form>

                <div id="customer-website-connect-panel" hidden>
                    <div class="guided-customer-label">Connecting to: <strong id="customer-website-connect-customer">—</strong></div>
                    <div id="customer-website-connect-status" class="form-hint">Scanning Krystal for websites…</div>
                    <div id="customer-website-connect-list" class="stack customer-website-connect-list"></div>
                    <div class="form-actions"><button type="button" class="btn btn-outline" data-customer-website-back>Back</button><button type="button" class="btn btn-outline" id="customer-website-connect-refresh">Scan again</button></div>
                </div>

                <form id="customer-website-form" class="form-stack" hidden>
                    <input type="hidden" name="id">
                    <label class="field"><span>Website name</span><input type="text" name="name" required></label>
                    <label class="field"><span>Website URL</span><input type="url" name="login_url" placeholder="https://example.com" required></label>
                    <label class="field"><span>Notes</span><textarea name="notes" rows="3"></textarea></label>
                    <div id="customer-website-status" class="form-hint"></div>
                    <div class="form-actions"><button type="button" class="btn btn-outline" id="customer-website-cancel">Back</button><button type="submit" class="btn btn-primary">Save website</button></div>
                </form>
            </section>
        </div>

        <div class="crm-modal-backdrop" id="website-go-live-modal" hidden>
            <section class="crm-modal customer-form-modal customer-website-modal" role="dialog" aria-modal="true" aria-labelledby="website-go-live-title">
                <div class="crm-modal-header"><div><div class="card-title" id="website-go-live-title">Go Live</div><div class="card-subtitle">Move this development website to its permanent domain safely.</div></div><button class="crm-modal-close" id="website-go-live-close" type="button" aria-label="Close">×</button></div>
                <form id="website-go-live-form" class="form-stack">
                    <div class="website-setup-steps" id="website-go-live-steps"><div class="active"><span>1</span><strong>Domain</strong></div><div><span>2</span><strong>Preflight</strong></div><div><span>3</span><strong>DNS</strong></div><div><span>4</span><strong>Launch</strong></div><div><span>5</span><strong>Verify</strong></div></div>
                    <section data-launch-stage="1"><div class="guided-customer-label">Development website: <strong id="website-go-live-development-domain">—</strong></div><label class="field"><span>Live domain</span><input name="production_domain" required placeholder="example.co.uk" inputmode="url" autocapitalize="none" spellcheck="false"></label><label class="check-row"><input name="enable_indexing" type="checkbox"><span>Allow search engines after launch</span></label><div class="form-actions"><button class="btn btn-primary" type="button" data-launch-preflight>Check readiness</button></div></section>
                    <section data-launch-stage="2" hidden><div class="guided-customer-label" id="website-go-live-preflight">Checking the development site and Krystal account…</div><div class="form-actions"><button class="btn btn-outline" type="button" data-launch-back>Back</button><button class="btn btn-primary" type="submit">Start launch</button></div></section>
                    <section data-launch-stage="3" hidden><div class="guided-customer-label" id="website-go-live-result">Preparing launch…</div><div class="stack" id="website-go-live-checklist"></div><div class="form-actions"><button class="btn btn-outline" type="button" data-launch-check hidden>Check again</button><button class="btn btn-primary" type="button" data-launch-finish>Done</button></div></section>
                    <div class="form-hint" id="website-go-live-status"></div>
                </form>
            </section>
        </div>

        <div class="crm-modal-backdrop" id="website-edit-modal" hidden>
            <section class="crm-modal customer-form-modal website-edit-modal" role="dialog" aria-modal="true" aria-labelledby="website-edit-title">
                <div class="crm-modal-header">
                    <div><div class="card-title" id="website-edit-title">Edit website</div><div class="card-subtitle">Update the CRM details and choose the platform, which decides how monitoring connects.</div></div>
                    <button class="crm-modal-close" id="website-edit-close" type="button" aria-label="Close">×</button>
                </div>
                <form id="website-edit-form" class="form-stack">
                    <input type="hidden" name="id">
                    <label class="field"><span>Customer</span><select name="customer_id" required><option value="">Select customer</option></select></label>
                    <label class="field"><span>Website name</span><input name="name" required></label>
                    <label class="field"><span>Domain</span><input name="domain" required placeholder="example.co.uk" inputmode="url" autocapitalize="none" spellcheck="false"></label>
                    <label class="field"><span>Website URL</span><input name="login_url" type="url" required placeholder="https://example.co.uk"></label>
                    <label class="field"><span>Environment</span><select name="environment"><option value="production">Production</option><option value="staging">Staging</option><option value="development">Development</option></select></label>
                    <label class="field"><span>Website platform</span><select name="platform"><option value="">Not set</option><option value="wordpress">WordPress — monitoring plugin</option><option value="custom">Custom code (Web Stamp CMS) — built-in status endpoint</option><option value="other">Other — uptime and SSL only</option></select></label>
                    <div class="website-edit-switches">
                        <label class="check-row"><input name="management_enabled" type="checkbox"><span>Managed by us</span></label>
                        <label class="check-row"><input name="hosting_enabled" type="checkbox"><span>Hosted by us</span></label>
                        <label class="check-row"><input name="hosting_setup_dismissed" type="checkbox"><span>Hosting can't be auto-verified (e.g. an addon domain on a shared account) — don't flag setup</span></label>
                    </div>
                    <label class="field"><span>GA4 Property ID</span><input name="google_analytics_property_id"></label>
                    <label class="field"><span>Google Analytics dashboard URL</span><input name="google_analytics_dashboard_url" type="url" placeholder="https://analytics.google.com/..."></label>
                    <label class="field"><span>Internal notes</span><textarea name="notes" rows="4"></textarea></label>
                    <div id="website-edit-status" class="form-hint"></div>
                    <div class="form-actions"><button class="btn btn-outline" id="website-edit-cancel" type="button">Cancel</button><button class="btn btn-primary" type="submit">Save changes</button></div>
                </form>
            </section>
        </div>

        <div class="crm-modal-backdrop" id="website-delete-modal" hidden>
            <section class="crm-modal customer-form-modal" role="dialog" aria-modal="true" aria-labelledby="website-delete-title">
                <div class="crm-modal-header"><div><div class="card-title" id="website-delete-title">Delete website</div><div class="card-subtitle">This action is recorded permanently.</div></div><button class="crm-modal-close" id="website-delete-close" type="button" aria-label="Close">×</button></div>
                <form id="website-delete-form" class="form-stack">
                    <div class="danger-warning" id="website-delete-preview">Loading deletion checks…</div>
                    <label class="check-row"><input type="radio" name="deletion_type" value="crm_only" checked><span><strong>Remove from CRM only</strong><br>Leaves the cPanel account and website online.</span></label>
                    <label class="check-row"><input type="radio" name="deletion_type" value="hosting_and_crm" id="website-delete-hosting-choice"><span><strong>Delete hosting and remove from CRM</strong><br>Permanently terminates the verified, exclusive cPanel account.</span></label>
                    <label class="field"><span>Type the domain to confirm</span><input name="confirmation" id="website-delete-confirmation" autocomplete="off" required></label>
                    <label class="check-row"><input type="checkbox" name="backup_confirmed" id="website-delete-backup"><span>I have reviewed the latest known backup information and understand restoration is not guaranteed.</span></label>
                    <label class="check-row" id="website-delete-other-domains-row" hidden><input type="checkbox" name="other_domains_confirmed" id="website-delete-other-domains"><span id="website-delete-other-domains-text">I understand this hosting account has other domains on it that will also be permanently removed.</span></label>
                    <div id="website-delete-status" class="form-hint"></div>
                    <div class="form-actions"><button class="btn btn-outline" id="website-delete-cancel" type="button">Cancel</button><button class="btn btn-danger" id="website-delete-submit" type="submit" disabled>Delete website</button></div>
                </form>
            </section>
        </div>

        <div id="app-toast" class="toast" role="status" aria-live="polite"></div>

        <div id="background-task-pills" class="background-task-pills">
            <button type="button" id="website-creation-pill" class="background-task-pill" hidden>Site creation</button>
            <button type="button" id="website-go-live-pill" class="background-task-pill" hidden>Go Live</button>
        </div>

        <div class="crm-modal-backdrop" id="staff-user-detail-modal" hidden>
            <section class="crm-modal customer-form-modal staff-user-detail-modal" role="dialog" aria-modal="true" aria-labelledby="staff-user-detail-title">
                <div class="crm-modal-header">
                    <div><div class="card-title" id="staff-user-detail-title">Staff overview</div><div class="card-subtitle" id="staff-user-detail-subtitle"></div></div>
                    <button class="crm-modal-close" id="staff-user-detail-close" type="button" aria-label="Close">×</button>
                </div>
                <div id="staff-user-detail-content"><div class="form-hint">Loading staff overview...</div></div>
            </section>
        </div>

        <template id="invoice-line-item-template">
            <div class="line-item">
                <input type="text" name="description" placeholder="Description" required>
                <input type="number" name="quantity" min="0.5" step="0.5" value="1" required>
                <input type="number" name="unit_price" min="0" step="0.01" placeholder="Unit price" required>
                <select name="billable_type">
                    <option value="">Manual</option>
                    <option value="job">Job</option>
                    <option value="subscription">Subscription</option>
                </select>
                <select name="billable_id" disabled>
                    <option value="">Manual line item</option>
                </select>
                <button type="button" class="btn btn-outline btn-small" data-action="remove-line-item">Remove</button>
            </div>
        </template>

        <template id="proposal-line-item-template">
            <div class="line-item proposal-line-item">
                <input type="text" name="description" placeholder="Description" aria-label="Description" required>
                <input type="number" name="quantity" min="0.01" step="0.01" value="1" placeholder="Quantity" aria-label="Quantity" required>
                <input type="number" name="unit_price" min="0" step="0.01" placeholder="Unit price" aria-label="Unit price" required>
                <output class="proposal-line-total" aria-label="Line total">£0.00</output>
                <button type="button" class="btn btn-outline btn-small" data-action="remove-proposal-line-item">Remove</button>
            </div>
        </template>
    </body>
</html>
