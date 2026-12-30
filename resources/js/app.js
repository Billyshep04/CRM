import './bootstrap';
import { initEmailMarketing } from './email-marketing';
import { renderInteractiveChart, compactCurrency, compactCount } from './interactive-chart';

const authKey = 'auth_token';
const themeKey = 'theme_preference';

const dom = {
    body: document.body,
    themeToggles: document.querySelectorAll('[data-theme-toggle]'),
    themeLabels: document.querySelectorAll('.theme-label'),
    loginIntro: document.getElementById('login-intro'),
    forgotPasswordIntro: document.getElementById('forgot-password-intro'),
    resetPasswordIntro: document.getElementById('reset-password-intro'),
    loginForm: document.getElementById('login-form'),
    loginError: document.getElementById('login-error'),
    forgotPasswordForm: document.getElementById('forgot-password-form'),
    forgotPasswordLink: document.getElementById('forgot-password-link'),
    forgotPasswordBack: document.getElementById('forgot-password-back'),
    forgotPasswordStatus: document.getElementById('forgot-password-status'),
    resetPasswordForm: document.getElementById('reset-password-form'),
    resetPasswordBack: document.getElementById('reset-password-back'),
    resetPasswordStatus: document.getElementById('reset-password-status'),
    userName: document.getElementById('user-name'),
    userRole: document.getElementById('user-role'),
    brandLogo: document.getElementById('brand-logo'),
    logoutButton: document.getElementById('logout-button'),
    logoutButtonMobile: document.getElementById('logout-button-mobile'),
    syncStatus: document.getElementById('sync-status'),
    pageTitle: document.getElementById('page-title'),
    pageSubtitle: document.getElementById('page-subtitle'),
    dashboardRevenue: document.getElementById('dashboard-revenue'),
    dashboardCosts: document.getElementById('dashboard-costs'),
    dashboardProfit: document.getElementById('dashboard-profit'),
    dashboardProfitChart: document.getElementById('dashboard-profit-chart'),
    dashboardProfitChartRange: document.getElementById('dashboard-profit-chart-range'),
    dashboardProfitChartTitle: document.getElementById('dashboard-profit-chart-title'),
    dashboardProfitSummary: document.getElementById('dashboard-profit-summary'),
    dashboardProfitYearPrev: document.getElementById('dashboard-profit-year-prev'),
    dashboardProfitYearNext: document.getElementById('dashboard-profit-year-next'),
    dashboardProfitYearLabel: document.getElementById('dashboard-profit-year-label'),
    dashboardWebsiteCard: document.getElementById('dashboard-website-card'),
    dashboardWebsiteTitle: document.getElementById('dashboard-website-title'),
    dashboardWebsiteSubtitle: document.getElementById('dashboard-website-subtitle'),
    dashboardWebsiteBody: document.getElementById('dashboard-website-body'),
    dashboardWebsiteSelect: document.getElementById('dashboard-website-select'),
    dashboardWebsiteChange: document.getElementById('dashboard-website-change'),
    dashboardWebsitePicker: document.getElementById('dashboard-website-picker'),
    dashboardWebsiteOpen: document.getElementById('dashboard-website-open'),
    dashboardWebsiteRange: document.getElementById('dashboard-website-range'),
    dashboardPotentialMrr: document.getElementById('dashboard-potential-mrr'),
    dashboardOpportunityValue: document.getElementById('dashboard-opportunity-value'),
    dashboardOpportunityCount: document.getElementById('dashboard-opportunity-count'),
    todayActionFeed: document.getElementById('today-action-feed'),
    todayRefresh: document.getElementById('today-refresh'),
    opportunityPotentialMrr: document.getElementById('opportunity-potential-mrr'),
    opportunityWeightedMrr: document.getElementById('opportunity-weighted-mrr'),
    opportunityProjectValue: document.getElementById('opportunity-project-value'),
    opportunityRenewals: document.getElementById('opportunity-renewals'),
    opportunitiesTable: document.getElementById('opportunities-table'),
    opportunitiesRefresh: document.getElementById('opportunities-refresh'),
    opportunitiesRecommend: document.getElementById('opportunities-recommend'),
    opportunitiesBulkEdit: document.getElementById('opportunities-bulk-edit'),
    opportunitiesBulkDelete: document.getElementById('opportunities-bulk-delete'),
    opportunitiesFilterStatus: document.getElementById('opportunities-filter-status'),
    opportunitiesFilterType: document.getElementById('opportunities-filter-type'),
    opportunityForm: document.getElementById('opportunity-form'),
    opportunityFormTitle: document.getElementById('opportunity-form-title'),
    opportunityFormStatus: document.getElementById('opportunity-form-status'),
    opportunityFormCancel: document.getElementById('opportunity-form-cancel'),
    opportunityCustomerSelect: document.getElementById('opportunity-customer-select'),
    opportunityFollowUpModal: document.getElementById('opportunity-follow-up-modal'),
    opportunityFollowUpForm: document.getElementById('opportunity-follow-up-form'),
    opportunityFollowUpDate: document.getElementById('opportunity-follow-up-date'),
    opportunityFollowUpSubtitle: document.getElementById('opportunity-follow-up-subtitle'),
    opportunityFollowUpStatus: document.getElementById('opportunity-follow-up-status'),
    opportunityFollowUpClose: document.getElementById('opportunity-follow-up-close'),
    leadDiscoveryForm: document.getElementById('lead-discovery-form'),
    leadDiscoveryStatus: document.getElementById('lead-discovery-status'),
    leadDiscoveryRefresh: document.getElementById('lead-discovery-refresh'),
    leadDiscoveryContacted: document.getElementById('lead-discovery-contacted'),
    leadContactedFilters: document.getElementById('lead-contacted-filters'),
    leadContactedUserFilter: document.getElementById('lead-contacted-user-filter'),
    discoveredLeadsTitle: document.getElementById('discovered-leads-title'),
    discoveredLeadsSubtitle: document.getElementById('discovered-leads-subtitle'),
    discoveredLeadsTable: document.getElementById('discovered-leads-table'),
    leadDiscoveryRuns: document.getElementById('lead-discovery-runs'),
    leadDetailTitle: document.getElementById('lead-detail-title'),
    leadDetailCategory: document.getElementById('lead-detail-category'),
    leadDetailWebsite: document.getElementById('lead-detail-website'),
    leadDetailPhone: document.getElementById('lead-detail-phone'),
    leadDetailAddress: document.getElementById('lead-detail-address'),
    leadDetailGoogle: document.getElementById('lead-detail-google'),
    leadDetailScores: document.getElementById('lead-detail-scores'),
    leadDetailAuditDate: document.getElementById('lead-detail-audit-date'),
    leadDetailFacts: document.getElementById('lead-detail-facts'),
    leadDetailFindings: document.getElementById('lead-detail-findings'),
    leadDetailHistory: document.getElementById('lead-detail-history'),
    leadDetailContacted: document.getElementById('lead-detail-contacted'),
    leadDetailConvert: document.getElementById('lead-detail-convert'),
    leadDetailAudit: document.getElementById('lead-detail-audit'),
    leadDetailDelete: document.getElementById('lead-detail-delete'),
    leadDetailBack: document.getElementById('lead-detail-back'),
    monthlyFinanceMonths: document.getElementById('monthly-finance-months'),
    monthlyFinanceRefresh: document.getElementById('monthly-finance-refresh'),
    financeRangeForm: document.getElementById('finance-range-form'),
    financeRangeFrom: document.getElementById('finance-range-from'),
    financeRangeTo: document.getElementById('finance-range-to'),
    financeRangePresets: document.getElementById('finance-range-presets'),
    financeRangeMetric: document.getElementById('finance-range-metric'),
    financeRangeSummary: document.getElementById('finance-range-summary'),
    financeRangeExportButtons: document.querySelectorAll('[data-finance-export]'),
    financeRangeStatus: document.getElementById('finance-range-status'),
    financeRangeMonths: document.getElementById('finance-range-months'),
    financeRangeMonthsTitle: document.getElementById('finance-range-months-title'),
    financeRangeItems: document.getElementById('finance-range-items'),
    financeRangeItemsTitle: document.getElementById('finance-range-items-title'),
    monthlyFinanceSelectedMonth: document.getElementById('monthly-finance-selected-month'),
    monthlyFinanceRevenue: document.getElementById('monthly-finance-revenue'),
    monthlyFinanceRevenueMeta: document.getElementById('monthly-finance-revenue-meta'),
    monthlyFinanceCosts: document.getElementById('monthly-finance-costs'),
    monthlyFinanceCostsMeta: document.getElementById('monthly-finance-costs-meta'),
    monthlyFinanceProfit: document.getElementById('monthly-finance-profit'),
    monthlyFinanceProfitMeta: document.getElementById('monthly-finance-profit-meta'),
    monthlyFinanceTax: document.getElementById('monthly-finance-tax'),
    monthlyFinanceTaxMeta: document.getElementById('monthly-finance-tax-meta'),
    monthlyFinanceOwed: document.getElementById('monthly-finance-owed'),
    monthlyFinanceOwedMeta: document.getElementById('monthly-finance-owed-meta'),
    monthlyFinanceCardRevenue: document.getElementById('monthly-finance-card-revenue'),
    monthlyFinanceCardCosts: document.getElementById('monthly-finance-card-costs'),
    monthlyFinanceCardProfit: document.getElementById('monthly-finance-card-profit'),
    monthlyFinanceCardTax: document.getElementById('monthly-finance-card-tax'),
    monthlyFinanceCardOwed: document.getElementById('monthly-finance-card-owed'),
    monthlyFinanceSettingsToggle: document.getElementById('monthly-finance-settings-toggle'),
    monthlyFinanceSettingsPopover: document.getElementById('monthly-finance-settings-popover'),
    monthlyFinanceToggleRevenue: document.getElementById('monthly-finance-toggle-revenue'),
    monthlyFinanceToggleCosts: document.getElementById('monthly-finance-toggle-costs'),
    monthlyFinanceToggleProfit: document.getElementById('monthly-finance-toggle-profit'),
    monthlyFinanceToggleTax: document.getElementById('monthly-finance-toggle-tax'),
    monthlyFinanceToggleOwed: document.getElementById('monthly-finance-toggle-owed'),
    dashboardSettingsToggle: document.getElementById('dashboard-settings-toggle'),
    dashboardSettingsPopover: document.getElementById('dashboard-settings-popover'),
    dashboardTileRevenue: document.getElementById('dashboard-tile-revenue'),
    dashboardTileCosts: document.getElementById('dashboard-tile-costs'),
    dashboardTileProfit: document.getElementById('dashboard-tile-profit'),
    dashboardTileJobs: document.getElementById('dashboard-tile-jobs'),
    dashboardTileSubscriptions: document.getElementById('dashboard-tile-subscriptions'),
    dashboardTilePotentialMrr: document.getElementById('dashboard-tile-potential-mrr'),
    dashboardTilePipelineValue: document.getElementById('dashboard-tile-pipeline-value'),
    dashboardTileOpenOpportunities: document.getElementById('dashboard-tile-open-opportunities'),
    dashboardToggleRevenue: document.getElementById('dashboard-toggle-revenue'),
    dashboardToggleCosts: document.getElementById('dashboard-toggle-costs'),
    dashboardToggleProfit: document.getElementById('dashboard-toggle-profit'),
    dashboardToggleJobs: document.getElementById('dashboard-toggle-jobs'),
    dashboardToggleSubscriptions: document.getElementById('dashboard-toggle-subscriptions'),
    dashboardTogglePotentialMrr: document.getElementById('dashboard-toggle-potential-mrr'),
    dashboardTogglePipelineValue: document.getElementById('dashboard-toggle-pipeline-value'),
    dashboardToggleOpenOpportunities: document.getElementById('dashboard-toggle-open-opportunities'),
    monthlyTasksMonths: document.getElementById('monthly-tasks-months'),
    monthlyTasksRefresh: document.getElementById('monthly-tasks-refresh'),
    monthlyTasksSelectedMonth: document.getElementById('monthly-tasks-selected-month'),
    monthlyTasksCompleted: document.getElementById('monthly-tasks-completed'),
    monthlyTasksHours: document.getElementById('monthly-tasks-hours'),
    monthlyTasksTaskChange: document.getElementById('monthly-tasks-task-change'),
    monthlyTasksHourChange: document.getElementById('monthly-tasks-hour-change'),
    monthlyTasksCardTaskChange: document.getElementById('monthly-tasks-card-task-change'),
    monthlyTasksCardHourChange: document.getElementById('monthly-tasks-card-hour-change'),
    mobileMenuToggle: document.getElementById('mobile-menu-toggle'),
    mobileMenuNotification: document.getElementById('mobile-menu-notification'),
    navItems: document.querySelectorAll('.nav-item[data-view]'),
    views: document.querySelectorAll('.view'),
    quickLinks: document.querySelectorAll('[data-go-view]'),
    logoUploadForm: document.getElementById('logo-upload-form'),
    logoUploadStatus: document.getElementById('logo-upload-status'),
    organisationSettingsForm: document.getElementById('organisation-settings-form'),
    organisationSettingsStatus: document.getElementById('organisation-settings-status'),
    smtp2goSettingsForm: document.getElementById('smtp2go-settings-form'),
    smtp2goSettingsStatus: document.getElementById('smtp2go-settings-status'),
    smtp2goEnabled: document.getElementById('smtp2go-enabled'),
    smtp2goApiKey: document.getElementById('smtp2go-api-key'),
    smtp2goApiKeyMask: document.getElementById('smtp2go-api-key-mask'),
    invoiceSettingsForm: document.getElementById('invoice-settings-form'),
    invoiceSettingsStatus: document.getElementById('invoice-settings-status'),
    invoiceAccountName: document.getElementById('invoice-account-name'),
    invoiceSortCode: document.getElementById('invoice-sort-code'),
    invoiceAccountNumber: document.getElementById('invoice-account-number'),
    proposalFormsSettingsForm: document.getElementById('proposal-forms-settings-form'),
    proposalFormsSettingsStatus: document.getElementById('proposal-forms-settings-status'),
    proposalFormsEditor: document.getElementById('proposal-forms-editor'),
    proposalFormsAddType: document.getElementById('proposal-forms-add-type'),
    proposalFormEditTitle: document.getElementById('proposal-form-edit-title'),
    proposalFormEditLabel: document.getElementById('proposal-form-edit-label'),
    proposalFormEditEditor: document.getElementById('proposal-form-edit-editor'),
    proposalFormEditStatus: document.getElementById('proposal-form-edit-status'),
    proposalFormEditBack: document.getElementById('proposal-form-edit-back'),
    proposalFormEditAddQuestion: document.getElementById('proposal-form-edit-add-question'),
    proposalFormEditDelete: document.getElementById('proposal-form-edit-delete'),
    customerFormsSettingsForm: document.getElementById('customer-forms-settings-form'),
    customerFormsSettingsStatus: document.getElementById('customer-forms-settings-status'),
    customerFormsEditor: document.getElementById('customer-forms-editor'),
    customerFormsAddType: document.getElementById('customer-forms-add-type'),
    customerFormEditTitle: document.getElementById('customer-form-edit-title'),
    customerFormEditLabel: document.getElementById('customer-form-edit-label'),
    customerFormEditEditor: document.getElementById('customer-form-edit-editor'),
    customerFormEditStatus: document.getElementById('customer-form-edit-status'),
    customerFormEditBack: document.getElementById('customer-form-edit-back'),
    customerFormEditAddQuestion: document.getElementById('customer-form-edit-add-question'),
    customerFormEditDelete: document.getElementById('customer-form-edit-delete'),
    staffUserForm: document.getElementById('staff-user-form'),
    staffUserFormStatus: document.getElementById('staff-user-form-status'),
    staffUsersTable: document.getElementById('staff-users-table'),
    staffUsersRefresh: document.getElementById('staff-users-refresh'),
    staffUserDetailModal: document.getElementById('staff-user-detail-modal'),
    staffUserDetailTitle: document.getElementById('staff-user-detail-title'),
    staffUserDetailSubtitle: document.getElementById('staff-user-detail-subtitle'),
    staffUserDetailContent: document.getElementById('staff-user-detail-content'),
    staffUserDetailClose: document.getElementById('staff-user-detail-close'),
    profileForm: document.getElementById('profile-form'),
    profileFormStatus: document.getElementById('profile-form-status'),
    profileName: document.getElementById('profile-name'),
    profileEmail: document.getElementById('profile-email'),
    profilePhone: document.getElementById('profile-phone'),
    passwordForm: document.getElementById('password-form'),
    passwordFormStatus: document.getElementById('password-form-status'),
    portalDownloadLatest: document.getElementById('portal-download-latest'),
    portalJobs: document.getElementById('portal-jobs'),
    portalSubscriptions: document.getElementById('portal-subscriptions'),
    portalWebsites: document.getElementById('portal-websites'),
    portalWebsitesDetail: document.getElementById('portal-websites-detail'),
    portalWebsitesRefresh: document.getElementById('portal-websites-refresh'),
    portalSeoReports: document.getElementById('portal-seo-reports'),
    portalSocialReports: document.getElementById('portal-social-reports'),
    portalWebsiteDetailTitle: document.getElementById('portal-website-detail-title'),
    portalWebsiteDetailDomain: document.getElementById('portal-website-detail-domain'),
    portalWebsiteHeadline: document.getElementById('portal-website-headline'),
    portalWebsiteHealth: document.getElementById('portal-website-health'),
    portalWebsiteExtrasCard: document.getElementById('portal-website-extras-card'),
    portalWebsiteDetailSummary: document.getElementById('portal-website-detail-summary'),
    portalWebsiteDetailCare: document.getElementById('portal-website-detail-care'),
    portalWebsiteDetailBack: document.getElementById('portal-website-detail-back'),
    portalWebsiteVisit: document.getElementById('portal-website-visit'),
    websitesList: document.getElementById('websites-list'),
    websitesRefresh: document.getElementById('websites-refresh'),
    websitesUnlinkedToggle: document.getElementById('websites-unlinked-toggle'),
    websitesListSubtitle: document.getElementById('websites-list-subtitle'),
    websiteAgentTokenPanel: document.getElementById('website-agent-token-panel'),
    websiteAgentTokenSite: document.getElementById('website-agent-token-site'),
    websiteAgentTokenValue: document.getElementById('website-agent-token-value'),
    websiteAgentTokenTitle: document.getElementById('website-agent-token-title'),
    websiteAgentConfigValue: document.getElementById('website-agent-config-value'),
    websiteAgentTokenCopy: document.getElementById('website-agent-token-copy'),
    websiteAgentTokenClose: document.getElementById('website-agent-token-close'),
    websitesSearch: document.getElementById('websites-search'),
    websitesStatus: document.getElementById('websites-status'),
    websiteSummary: document.getElementById('website-summary'),
    websiteEditModal: document.getElementById('website-edit-modal'),
    websiteEditClose: document.getElementById('website-edit-close'),
    websiteEditCancel: document.getElementById('website-edit-cancel'),
    websiteEditForm: document.getElementById('website-edit-form'),
    websiteEditStatus: document.getElementById('website-edit-status'),
    managedWebsiteForm: document.getElementById('managed-website-form'),
    managedWebsiteCustomer: document.getElementById('managed-website-customer'),
    managedWebsiteStatus: document.getElementById('managed-website-status'),
    managedWebsiteServer: document.getElementById('managed-website-server'),
    managedWebsitePackage: document.getElementById('managed-website-package'),
    managedWebsiteProfile: document.getElementById('managed-website-profile'),
    manualWebsiteToggle: document.getElementById('manual-website-toggle'),
    manualWebsitePanel: document.getElementById('manual-website-panel'),
    manualWebsiteClose: document.getElementById('manual-website-close'),
    krystalImportOpen: document.getElementById('krystal-import-open'),
    krystalImportPanel: document.getElementById('krystal-import-panel'),
    krystalImportClose: document.getElementById('krystal-import-close'),
    krystalImportList: document.getElementById('krystal-import-list'),
    krystalImportSummary: document.getElementById('krystal-import-summary'),
    krystalConnectionSummary: document.getElementById('krystal-connection-summary'),
    hostingServerForm: document.getElementById('hosting-server-form'),
    hostingServerStatus: document.getElementById('hosting-server-status'),
    hostingTest: document.getElementById('hosting-test'),
    hostingSync: document.getElementById('hosting-sync'),
    hostingAccountsList: document.getElementById('hosting-accounts-list'),
    websiteDetailTitle: document.getElementById('website-detail-title'),
    websiteDetailDomain: document.getElementById('website-detail-domain'),
    websiteDetailEnvironment: document.getElementById('website-detail-environment'),
    websiteDetailStatus: document.getElementById('website-detail-status'),
    websiteDetailActions: document.getElementById('website-detail-actions'),
    websiteDetailOpenIssues: document.getElementById('website-detail-open-issues'),
    websiteDetailIssueCount: document.getElementById('website-detail-issue-count'),
    websiteDetailOverview: document.getElementById('website-detail-overview'),
    websiteDetailDataSources: document.getElementById('website-detail-data-sources'),
    websiteDetailHealth: document.getElementById('website-detail-health'),
    websiteDetailIncidents: document.getElementById('website-detail-incidents'),
    websiteDetailActivities: document.getElementById('website-detail-activities'),
    websiteDetailCheck: document.getElementById('website-detail-check'),
    websiteDetailBack: document.getElementById('website-detail-back'),
    websiteDetailProvisioning: document.getElementById('website-detail-provisioning'),
    websiteDetailHosting: document.getElementById('website-detail-hosting'),
    websiteDetailWordpress: document.getElementById('website-detail-wordpress'),
    websiteMonitoringReset: document.getElementById('website-monitoring-reset'),
    websiteMonitoringResetPanel: document.getElementById('website-monitoring-reset-panel'),
    websiteMonitoringResetToken: document.getElementById('website-monitoring-reset-token'),
    websiteMonitoringResetStatus: document.getElementById('website-monitoring-reset-status'),
    websiteMonitoringResetCopy: document.getElementById('website-monitoring-reset-copy'),
    websiteMonitoringResetCheck: document.getElementById('website-monitoring-reset-check'),
    websiteMonitoringResetClose: document.getElementById('website-monitoring-reset-close'),
    websiteDetailPlatformTab: document.getElementById('website-detail-platform-tab'),
    websiteDetailPlatformTitle: document.getElementById('website-detail-platform-title'),
    websiteDetailPlatformSubtitle: document.getElementById('website-detail-platform-subtitle'),
    websiteGoLiveOpen: document.getElementById('website-go-live-open'),
    websiteGoLiveModal: document.getElementById('website-go-live-modal'),
    websiteGoLiveClose: document.getElementById('website-go-live-close'),
    websiteGoLiveForm: document.getElementById('website-go-live-form'),
    websiteGoLiveDevelopmentDomain: document.getElementById('website-go-live-development-domain'),
    websiteGoLivePreflight: document.getElementById('website-go-live-preflight'),
    websiteGoLiveResult: document.getElementById('website-go-live-result'),
    websiteGoLiveChecklist: document.getElementById('website-go-live-checklist'),
    websiteGoLiveStatus: document.getElementById('website-go-live-status'),
    websiteGoLivePill: document.getElementById('website-go-live-pill'),
    websiteCreationPill: document.getElementById('website-creation-pill'),
    websiteDeleteOpen: document.getElementById('website-delete-open'),
    websiteDeleteModal: document.getElementById('website-delete-modal'),
    websiteDeleteClose: document.getElementById('website-delete-close'),
    websiteDeleteCancel: document.getElementById('website-delete-cancel'),
    websiteDeleteForm: document.getElementById('website-delete-form'),
    websiteDeletePreview: document.getElementById('website-delete-preview'),
    websiteDeleteConfirmation: document.getElementById('website-delete-confirmation'),
    websiteDeleteHostingChoice: document.getElementById('website-delete-hosting-choice'),
    websiteDeleteOtherDomainsRow: document.getElementById('website-delete-other-domains-row'),
    websiteDeleteOtherDomainsText: document.getElementById('website-delete-other-domains-text'),
    websiteDeleteSubmit: document.getElementById('website-delete-submit'),
    websiteDeleteStatus: document.getElementById('website-delete-status'),
    websiteAnalyticsForm: document.getElementById('website-analytics-form'),
    websiteAnalyticsStatus: document.getElementById('website-analytics-status'),
    websiteAnalyticsOpen: document.getElementById('website-analytics-open'),
    websiteAnalyticsDisconnect: document.getElementById('website-analytics-disconnect'),
    websiteAnalyticsRange: document.getElementById('website-analytics-range'),
    websiteAnalyticsSync: document.getElementById('website-analytics-sync'),
    websiteAnalyticsBackfill: document.getElementById('website-analytics-backfill'),
    websiteAnalyticsPanelStatus: document.getElementById('website-analytics-panel-status'),
    websiteAnalyticsTiles: document.getElementById('website-analytics-tiles'),
    websiteAnalyticsChart: document.getElementById('website-analytics-chart'),
    websiteAnalyticsBreakdowns: document.getElementById('website-analytics-breakdowns'),
    portalWebsiteAnalyticsCard: document.getElementById('portal-website-detail-analytics-card'),
    portalWebsiteAnalyticsSubtitle: document.getElementById('portal-website-analytics-subtitle'),
    portalWebsiteAnalyticsTiles: document.getElementById('portal-website-analytics-tiles'),
    portalWebsiteAnalyticsChart: document.getElementById('portal-website-analytics-chart'),
    portalWebsiteAnalyticsBreakdowns: document.getElementById('portal-website-analytics-breakdowns'),
    portalProfileForm: document.getElementById('portal-profile-form'),
    portalProfileStatus: document.getElementById('portal-profile-status'),
    portalProfileName: document.getElementById('portal-profile-name'),
    portalProfileEmail: document.getElementById('portal-profile-email'),
    portalProfilePhone: document.getElementById('portal-profile-phone'),
    portalProfileBillingAddress: document.getElementById('portal-profile-billing-address'),
    portalSupportForm: document.getElementById('portal-support-form'),
    portalSupportStatus: document.getElementById('portal-support-status'),
    portalPasswordForm: document.getElementById('portal-password-form'),
    portalPasswordStatus: document.getElementById('portal-password-status'),
    toast: document.getElementById('app-toast'),
    customerDetailTitle: document.getElementById('customer-detail-title'),
    customerDetailEmail: document.getElementById('customer-detail-email'),
    customerDetailPhone: document.getElementById('customer-detail-phone'),
    customerDetailBilling: document.getElementById('customer-detail-billing'),
    customerDetailNotes: document.getElementById('customer-detail-notes'),
    customerTotalSpent: document.getElementById('customer-total-spent'),
    customerMRR: document.getElementById('customer-mrr'),
    customerSubscriptionCount: document.getElementById('customer-subscription-count'),
    customerJobsTable: document.getElementById('customer-jobs-table'),
    customerSubscriptionsTable: document.getElementById('customer-subscriptions-table'),
    customerWebsitesList: document.getElementById('customer-websites-list'),
    customerWebsiteAdd: document.getElementById('customer-website-add'),
    customerWebsiteModal: document.getElementById('customer-website-modal'),
    customerWebsiteModalClose: document.getElementById('customer-website-modal-close'),
    customerWebsiteModalSubtitle: document.getElementById('customer-website-modal-subtitle'),
    customerWebsiteCustomerStep: document.getElementById('customer-website-customer-step'),
    customerWebsiteCustomerSelect: document.getElementById('customer-website-customer-select'),
    customerWebsiteCustomerStatus: document.getElementById('customer-website-customer-status'),
    customerWebsiteCustomerContinue: document.getElementById('customer-website-customer-continue'),
    customerWebsiteChoice: document.getElementById('customer-website-choice'),
    customerWebsiteForm: document.getElementById('customer-website-form'),
    customerWebsiteStatus: document.getElementById('customer-website-status'),
    customerWebsiteCancel: document.getElementById('customer-website-cancel'),
    customerWebsiteTitle: document.getElementById('customer-website-title'),
    customerWebsiteKrystalForm: document.getElementById('customer-website-krystal-form'),
    customerWebsiteKrystalCustomer: document.getElementById('customer-website-krystal-customer'),
    customerWebsiteKrystalPackage: document.getElementById('customer-website-krystal-package'),
    customerWebsiteKrystalProfile: document.getElementById('customer-website-krystal-profile'),
    customerWebsiteProvisioningSteps: document.getElementById('customer-website-provisioning-steps'),
    customerWebsiteProvisioningResult: document.getElementById('customer-website-provisioning-result'),
    customerWebsiteProvisioningChecklist: document.getElementById('customer-website-provisioning-checklist'),
    customerWebsiteKrystalStatus: document.getElementById('customer-website-krystal-status'),
    customerWebsiteDevelopmentDomain: document.getElementById('customer-website-development-domain'),
    customerWebsiteRegenerateDomain: document.getElementById('customer-website-regenerate-domain'),
    customerWebsiteConnectPanel: document.getElementById('customer-website-connect-panel'),
    customerWebsiteConnectCustomer: document.getElementById('customer-website-connect-customer'),
    customerWebsiteConnectStatus: document.getElementById('customer-website-connect-status'),
    customerWebsiteConnectList: document.getElementById('customer-website-connect-list'),
    customerWebsiteConnectRefresh: document.getElementById('customer-website-connect-refresh'),
    customerFormRequestForm: document.getElementById('customer-form-request-form'),
    customerFormTemplate: document.getElementById('customer-form-template'),
    customerFormRequestStatus: document.getElementById('customer-form-request-status'),
    customerFormsTable: document.getElementById('customer-forms-table'),
    customerFormReview: document.getElementById('customer-form-review'),
    customerDetailBack: document.getElementById('customer-detail-back'),
    customerDetailArchive: document.getElementById('customer-detail-archive'),
    customersSearch: document.getElementById('customers-search'),
    customersClear: document.getElementById('customers-clear'),
    customersLoadMore: document.getElementById('customers-load-more'),
    customersArchivedToggle: document.getElementById('customers-archived-toggle'),
    jobsFilterStatus: document.getElementById('jobs-filter-status'),
    jobsFilterCustomer: document.getElementById('jobs-filter-customer'),
    jobsClear: document.getElementById('jobs-clear'),
    jobsLoadMore: document.getElementById('jobs-load-more'),
    jobsArchivedToggle: document.getElementById('jobs-archived-toggle'),
    costsLoadMore: document.getElementById('costs-load-more'),
    subscriptionsFilterStatus: document.getElementById('subscriptions-filter-status'),
    subscriptionsFilterCustomer: document.getElementById('subscriptions-filter-customer'),
    subscriptionsClear: document.getElementById('subscriptions-clear'),
    subscriptionsLoadMore: document.getElementById('subscriptions-load-more'),
    proposalsFilterStatus: document.getElementById('proposals-filter-status'),
    proposalsFilterCustomer: document.getElementById('proposals-filter-customer'),
    proposalsClear: document.getElementById('proposals-clear'),
    proposalsLoadMore: document.getElementById('proposals-load-more'),
    invoicesFilterStatus: document.getElementById('invoices-filter-status'),
    invoicesFilterCustomer: document.getElementById('invoices-filter-customer'),
    invoicesClear: document.getElementById('invoices-clear'),
    invoicesLoadMore: document.getElementById('invoices-load-more'),
    invoicesPaidToggle: document.getElementById('invoices-paid-toggle'),
    customersTable: document.getElementById('customers-table'),
    customerForm: document.getElementById('customer-form'),
    customerFormTitle: document.getElementById('customer-form-title'),
    customerFormStatus: document.getElementById('customer-form-status'),
    customerFormCancel: document.getElementById('customer-form-cancel'),
    customersRefresh: document.getElementById('customers-refresh'),
    jobsTable: document.getElementById('jobs-table'),
    costsTable: document.getElementById('costs-table'),
    costsMonths: document.getElementById('costs-months'),
    costsSelectedMonth: document.getElementById('costs-selected-month'),
    costsAllMonthsTotal: document.getElementById('costs-all-months-total'),
    costsMonthTotal: document.getElementById('costs-month-total'),
    costsRecurringTotal: document.getElementById('costs-recurring-total'),
    costsOneOffTotal: document.getElementById('costs-one-off-total'),
    costForm: document.getElementById('cost-form'),
    costFormTitle: document.getElementById('cost-form-title'),
    costFormStatus: document.getElementById('cost-form-status'),
    costFormCancel: document.getElementById('cost-form-cancel'),
    recurringCostForm: document.getElementById('recurring-cost-form'),
    recurringCostFormTitle: document.getElementById('recurring-cost-form-title'),
    recurringCostFormStatus: document.getElementById('recurring-cost-form-status'),
    recurringCostFormCancel: document.getElementById('recurring-cost-form-cancel'),
    recurringCostStartField: document.getElementById('recurring-cost-start-field'),
    recurringCostEffectiveField: document.getElementById('recurring-cost-effective-field'),
    recurringCostsList: document.getElementById('recurring-costs-list'),
    costsRefresh: document.getElementById('costs-refresh'),
    costsRangeForm: document.getElementById('costs-range-form'),
    costsRangeFrom: document.getElementById('costs-range-from'),
    costsRangeTo: document.getElementById('costs-range-to'),
    costsRangePresets: document.getElementById('costs-range-presets'),
    costsRangeExport: document.getElementById('costs-range-export'),
    costsRangeTable: document.getElementById('costs-range-table'),
    costsRangeTotal: document.getElementById('costs-range-total'),
    costsRangeRecurring: document.getElementById('costs-range-recurring'),
    costsRangeOneOff: document.getElementById('costs-range-one-off'),
    costsRangeCount: document.getElementById('costs-range-count'),
    costsRangeStatus: document.getElementById('costs-range-status'),
    jobForm: document.getElementById('job-form'),
    jobFormTitle: document.getElementById('job-form-title'),
    jobFormStatus: document.getElementById('job-form-status'),
    jobFormCancel: document.getElementById('job-form-cancel'),
    jobCustomerSelect: document.getElementById('job-customer-select'),
    jobPhotoUploadForm: document.getElementById('job-photo-upload-form'),
    jobPhotoUploadStatus: document.getElementById('job-photo-upload-status'),
    jobPhotoFilesInput: document.getElementById('job-photo-files'),
    jobPhotoJobSelect: document.getElementById('job-photo-job-select'),
    jobPhotosTable: document.getElementById('job-photos-table'),
    jobPhotosRefresh: document.getElementById('job-photos-refresh'),
    jobPhotosDownloadAll: document.getElementById('job-photos-download-all'),
    jobsRefresh: document.getElementById('jobs-refresh'),
    tasksTable: document.getElementById('tasks-table'),
    tasksRefresh: document.getElementById('tasks-refresh'),
    tasksCompletedToggle: document.getElementById('tasks-completed-toggle'),
    tasksFilterStatus: document.getElementById('tasks-filter-status'),
    tasksFilterStaff: document.getElementById('tasks-filter-staff'),
    tasksClear: document.getElementById('tasks-clear'),
    taskForm: document.getElementById('task-form'),
    taskFormTitle: document.getElementById('task-form-title'),
    taskFormStatus: document.getElementById('task-form-status'),
    taskFormCancel: document.getElementById('task-form-cancel'),
    taskStaffSelect: document.getElementById('task-staff-select'),
    taskJobSelect: document.getElementById('task-job-select'),
    subscriptionsTable: document.getElementById('subscriptions-table'),
    subscriptionForm: document.getElementById('subscription-form'),
    subscriptionFormTitle: document.getElementById('subscription-form-title'),
    subscriptionFormStatus: document.getElementById('subscription-form-status'),
    subscriptionMonthsStatus: document.getElementById('subscription-months-status'),
    subscriptionFormCancel: document.getElementById('subscription-form-cancel'),
    subscriptionMonthsTable: document.getElementById('subscription-months-table'),
    subscriptionMonthsRefresh: document.getElementById('subscription-months-refresh'),
    subscriptionCustomerSelect: document.getElementById('subscription-customer-select'),
    subscriptionsRefresh: document.getElementById('subscriptions-refresh'),
    proposalsTable: document.getElementById('proposals-table'),
    proposalForm: document.getElementById('proposal-form'),
    proposalFormTitle: document.getElementById('proposal-form-title'),
    proposalFormStatus: document.getElementById('proposal-form-status'),
    proposalFormCancel: document.getElementById('proposal-form-cancel'),
    proposalCustomerSelect: document.getElementById('proposal-customer-select'),
    proposalTypeSelect: document.getElementById('proposal-type-select'),
    proposalFormAnswers: document.getElementById('proposal-form-answers'),
    proposalTitle: document.getElementById('proposal-title'),
    proposalLineItems: document.getElementById('proposal-line-items'),
    proposalAddLineItem: document.getElementById('proposal-add-line-item'),
    proposalPriceTotal: document.getElementById('proposal-price-total'),
    proposalsRefresh: document.getElementById('proposals-refresh'),
    seoReportsTable: document.getElementById('seo-reports-table'),
    seoReportsFilterCustomer: document.getElementById('seo-reports-filter-customer'),
    seoReportsLoadMore: document.getElementById('seo-reports-load-more'),
    seoReportNew: document.getElementById('seo-report-new'),
    seoReportEditor: document.getElementById('seo-report-editor'),
    seoReportForm: document.getElementById('seo-report-form'),
    seoReportFormTitle: document.getElementById('seo-report-form-title'),
    seoReportFormStatus: document.getElementById('seo-report-form-status'),
    seoReportCustomerSelect: document.getElementById('seo-report-customer-select'),
    seoReportCoverFields: document.getElementById('seo-report-cover-fields'),
    seoReportSections: document.getElementById('seo-report-sections'),
    seoReportPull: document.getElementById('seo-report-pull'),
    seoReportPullWebsite: document.getElementById('seo-report-pull-website'),
    seoReportPullStatus: document.getElementById('seo-report-pull-status'),
    seoReportPreview: document.getElementById('seo-report-preview'),
    seoReportCancel: document.getElementById('seo-report-cancel'),
    socialReportsTable: document.getElementById('social-reports-table'),
    socialReportsFilterCustomer: document.getElementById('social-reports-filter-customer'),
    socialReportsLoadMore: document.getElementById('social-reports-load-more'),
    socialReportNew: document.getElementById('social-report-new'),
    socialReportEditor: document.getElementById('social-report-editor'),
    socialReportForm: document.getElementById('social-report-form'),
    socialReportFormTitle: document.getElementById('social-report-form-title'),
    socialReportFormStatus: document.getElementById('social-report-form-status'),
    socialReportCustomerSelect: document.getElementById('social-report-customer-select'),
    socialReportCoverFields: document.getElementById('social-report-cover-fields'),
    socialReportChannels: document.getElementById('social-report-channels'),
    socialReportSections: document.getElementById('social-report-sections'),
    socialReportPreview: document.getElementById('social-report-preview'),
    socialReportCancel: document.getElementById('social-report-cancel'),
    invoicesTable: document.getElementById('invoices-table'),
    invoiceForm: document.getElementById('invoice-form'),
    invoiceFormTitle: document.getElementById('invoice-form-title'),
    invoiceFormStatus: document.getElementById('invoice-form-status'),
    invoiceFormCancel: document.getElementById('invoice-form-cancel'),
    invoiceCustomerSelect: document.getElementById('invoice-customer-select'),
    invoiceLineItems: document.getElementById('invoice-line-items'),
    invoiceAddLineItem: document.getElementById('invoice-add-line-item'),
    invoicesRefresh: document.getElementById('invoices-refresh'),
    portalProposals: document.getElementById('portal-proposals'),
    portalProposalsRefresh: document.getElementById('portal-proposals-refresh'),
    portalProposalsNav: document.getElementById('portal-proposals-nav'),
    portalProposalsNotification: document.getElementById('portal-proposals-notification'),
    portalFormsTable: document.getElementById('portal-forms-table'),
    portalFormsRefresh: document.getElementById('portal-forms-refresh'),
    portalFormsNav: document.getElementById('portal-forms-nav'),
    portalFormsNotification: document.getElementById('portal-forms-notification'),
    portalFormPanel: document.getElementById('portal-form-panel'),
    portalCustomerForm: document.getElementById('portal-customer-form'),
    portalFormTitle: document.getElementById('portal-form-title'),
    portalFormSubtitle: document.getElementById('portal-form-subtitle'),
    portalFormFields: document.getElementById('portal-form-fields'),
    portalFormStatus: document.getElementById('portal-form-status'),
    portalFormSubmit: document.getElementById('portal-form-submit'),
    portalFormClose: document.getElementById('portal-form-close'),
    staffTrackingTable: document.getElementById('staff-tracking-table'),
    staffTrackingRefresh: document.getElementById('staff-tracking-refresh'),
};

const statTargets = {
    jobs: document.querySelector('[data-stat="jobs"]'),
    subscriptions: document.querySelector('[data-stat="subscriptions"]'),
};

const invoiceTables = {
    dashboard: document.getElementById('recent-invoices'),
    portal: document.getElementById('portal-invoices'),
};

const api = window.axios;
let toastTimer = null;
let portalWebsiteLoadSequence = 0;

const monthlyFinanceBoxDefaults = {
    revenue: true,
    costs: true,
    profit: true,
    tax: true,
    owed: true,
};

const dashboardTileDefaults = {
    revenue: true,
    costs: true,
    profit: true,
    jobs: true,
    subscriptions: true,
    potential_mrr: true,
    pipeline_value: true,
    open_opportunities: true,
};

let emailMarketing = null;

const state = {
    view: 'dashboard',
    role: 'guest',
    user: null,
    analyticsRange: '28d',
    analyticsMetric: 'sessions',
    profitChart: { year: new Date().getFullYear(), metric: 'profit', payload: undefined },
    dashboardWebsite: { id: null, range: '28d', metric: 'sessions', sites: null, loadSequence: 0 },
    customers: [],
    customerOptions: [],
    jobs: [],
    jobPhotos: [],
    costs: [],
    costsMonths: [],
    costsRange: null,
    financeRange: null,
    financeRangeReport: null,
    financeRangeMetric: 'profit',
    costsRangeEntries: [],
    costsSelectedMonth: null,
    recurringCosts: [],
    subscriptions: [],
    proposals: [],
    seoReports: [],
    socialReports: [],
    tasks: [],
    monthlyTasks: [],
    monthlyTasksSelectedMonth: null,
    staffTracking: [],
    subscriptionMonths: [],
    invoices: [],
    revenueOpportunities: [],
    opportunityBulkEdit: false,
    selectedOpportunityIds: new Set(),
    discoveredLeads: [],
    showingContactedLeads: false,
    contactedLeadUsers: [],
    contactedLeadUser: 'all',
    leadDiscoveryRuns: [],
    staffUsers: [],
    monthlyFinance: [],
    monthlyFinanceSelectedMonth: null,
    monthlyFinanceBoxVisibility: { ...monthlyFinanceBoxDefaults },
    dashboardTileVisibility: { ...dashboardTileDefaults },
    mailSettings: null,
    invoiceSettings: null,
    proposalFormSettings: { types: [] },
    customerFormSettings: { types: [] },
    portalInvoices: [],
    portalProposals: [],
    portalSeoReports: [],
    portalSocialReports: [],
    portalJobs: [],
    portalSubscriptions: [],
    customerForms: [],
    customerFormTemplates: [],
    portalForms: [],
    portalPendingForms: 0,
    portalPendingProposals: 0,
    currentPortalForm: null,
    currentPortalWebsite: null,
    currentCustomer: null,
    currentWebsite: null,
    managedWebsites: [],
    websiteDetailReturnView: 'websites',
    showingUnlinkedWebsites: false,
    hostingOptions: { servers: [], profiles: [], mode: 'mock', live_enabled: false },
    customerProvisioningStage: 1,
    customerProvisioningRunId: null,
    customerProvisioningRunState: null,
    customerWebsiteTargetCustomer: null,
    customerDevelopmentDomain: null,
    websiteLaunchRunId: null,
    websiteLaunchRunState: null,
    krystalDomains: [],
    currentLead: null,
    filters: {
        customers: {
            search: '',
            archived: false,
        },
        jobs: {
            status: 'all',
            customer: 'all',
            archived: false,
        },
        subscriptions: {
            status: 'all',
            customer: 'all',
        },
        proposals: {
            status: 'all',
            customer: 'all',
        },
        seoReports: {
            customer: 'all',
        },
        socialReports: {
            customer: 'all',
        },
        invoices: {
            status: 'all',
            customer: 'all',
            paid: false,
        },
        tasks: {
            status: 'all',
            staff: 'all',
            completed: false,
        },
        revenueOpportunities: { status: 'all', type: 'all' },
    },
    pagination: {
        customers: { page: 1, lastPage: 1 },
        jobs: { page: 1, lastPage: 1 },
        costs: { page: 1, lastPage: 1 },
        subscriptions: { page: 1, lastPage: 1 },
        proposals: { page: 1, lastPage: 1 },
        seoReports: { page: 1, lastPage: 1 },
        socialReports: { page: 1, lastPage: 1 },
        invoices: { page: 1, lastPage: 1 },
        tasks: { page: 1, lastPage: 1 },
    },
    editing: {
        customer: null,
        job: null,
        jobPhotoJobId: null,
        cost: null,
        recurringCost: null,
        subscription: null,
        proposal: null,
        seoReport: null,
        socialReport: null,
        proposalFormTypeIndex: null,
        customerFormTypeIndex: null,
        task: null,
        invoice: null,
        website: null,
        revenueOpportunity: null,
        opportunityFollowUp: null,
    },
    invoiceBillables: {
        jobsByCustomer: {},
        subscriptionsByCustomer: {},
    },
};

const viewMeta = {
    dashboard: {
        title: 'Dashboard',
        subtitle: 'Overview and performance snapshots.',
    },
    customers: {
        title: 'Customers',
        subtitle: 'Manage customer profiles and portal access.',
    },
    'revenue-opportunities': {
        title: 'Revenue Opportunities',
        subtitle: 'Grow recurring revenue, retain customers, and manage upsells.',
    },
    'lead-discovery': {
        title: 'Lead Discovery',
        subtitle: 'Find external businesses, audit their websites, and build a qualified lead pipeline.',
    },
    'lead-detail': {
        title: 'Lead Intelligence',
        subtitle: 'Business details, website issues, recommendations, and audit history.',
    },
    jobs: {
        title: 'Jobs',
        subtitle: 'Track one-off work and invoicing status.',
    },
    websites: { title: 'Websites', subtitle: 'Hosting, health, maintenance and customer-visible reporting.' },
    tasks: {
        title: 'Tasks',
        subtitle: 'Assigned work and completion tracking.',
    },
    subscriptions: {
        title: 'Subscriptions',
        subtitle: 'Recurring services and billing cadence.',
    },
    proposals: {
        title: 'Proposals',
        subtitle: 'Create and send customer proposals.',
    },
    'seo-reports': {
        title: 'SEO Reports',
        subtitle: 'Build monthly SEO performance reports and download them as PDFs.',
    },
    'social-reports': {
        title: 'Social Reports',
        subtitle: 'Build monthly social media growth reports and download them as PDFs.',
    },
    'email-marketing': {
        title: 'Email Marketing',
        subtitle: 'Mailing lists and marketing campaigns.',
    },
    'email-list-detail': {
        title: 'Email List',
        subtitle: 'Subscribers, consent records and imports.',
    },
    'email-campaign': {
        title: 'Email Campaign',
        subtitle: 'Build the email, preview it and send a test.',
    },
    costs: {
        title: 'Costs',
        subtitle: 'Track expenses and receipt uploads.',
    },
    'monthly-finance': {
        title: 'Monthly Finance',
        subtitle: 'Revenue, costs, profits, and tax by month.',
    },
    'monthly-tasks': {
        title: 'Monthly Tasks',
        subtitle: 'Completed tasks and logged hours by month.',
    },
    'staff-tracking': {
        title: 'Staff',
        subtitle: 'Track staff task completion and logged hours.',
    },
    invoices: {
        title: 'Invoices',
        subtitle: 'Create, send, and download invoices.',
    },
    admin: {
        title: 'Admin',
        subtitle: 'Brand settings and configuration.',
    },
    'proposal-form-edit': {
        title: 'Edit Proposal Form',
        subtitle: 'Manage the questions for one proposal type.',
    },
    'customer-form-edit': {
        title: 'Edit Customer Form',
        subtitle: 'Manage the questions customers complete in their portal.',
    },
    'customer-detail': {
        title: 'Customer overview',
        subtitle: 'Jobs, subscriptions, and websites for this customer.',
    },
    'website-detail': { title: 'Website overview', subtitle: 'Health, enquiries, setup and activity for one website.' },
    portal: {
        title: 'Customer Portal',
        subtitle: 'Review invoices and quick-login links.',
    },
    'portal-proposals': {
        title: 'Proposals',
        subtitle: 'Review, approve, decline, and download your proposals.',
    },
    'portal-websites': { title: 'Websites', subtitle: 'Availability, maintenance and service updates.' },
    'portal-website-detail': { title: 'Website overview', subtitle: 'Your website health and maintenance information.' },
    'portal-forms': {
        title: 'Forms',
        subtitle: 'Complete requested forms and review previous submissions.',
    },
    'portal-support': {
        title: 'Support',
        subtitle: 'Contact support about an issue in your portal.',
    },
    'portal-admin': {
        title: 'Admin',
        subtitle: 'Manage your account details and password.',
    },
};

function setBooting(isBooting) {
    if (isBooting) {
        dom.body.dataset.booting = 'true';
    } else {
        delete dom.body.dataset.booting;
    }
}

// Waits for the panels a view started loading, but never longer than maxWait,
// so the loading screen cannot get stuck if a request hangs.
function waitForViewLoad(maxWait = 10000) {
    const pending = state.viewLoad || Promise.resolve();
    return Promise.race([
        pending,
        new Promise((resolve) => window.setTimeout(resolve, maxWait)),
    ]);
}

function setAuthState(isAuthenticated) {
    dom.body.dataset.auth = isAuthenticated ? 'authenticated' : 'guest';
}

function setRole(role) {
    state.role = role;
    dom.body.dataset.role = role;
    if (role !== 'customer') {
        updatePortalFormsNotification([]);
        updatePortalProposalsNotification([]);
    }
}

function setNavOpen(isOpen) {
    if (isOpen) {
        dom.body.dataset.nav = 'open';
    } else {
        delete dom.body.dataset.nav;
    }
    if (dom.mobileMenuToggle) {
        dom.mobileMenuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    }
}

function toggleNav() {
    const isOpen = dom.body.dataset.nav === 'open';
    setNavOpen(!isOpen);
}

function populateProfileForm(user) {
    if (!dom.profileForm || !user) return;
    if (dom.profileName) dom.profileName.value = user.name || '';
    if (dom.profileEmail) dom.profileEmail.value = user.email || '';
    if (dom.profilePhone) dom.profilePhone.value = user.phone || '';
    setFormStatus(dom.profileFormStatus, '');
}

function populatePortalProfileForm(user) {
    if (!dom.portalProfileForm || !user) return;

    const customerProfile = user.customer_profile || null;
    if (dom.portalProfileName) {
        dom.portalProfileName.value = customerProfile?.name || user.name || '';
    }
    if (dom.portalProfileEmail) {
        dom.portalProfileEmail.value = customerProfile?.email || user.email || '';
    }
    if (dom.portalProfilePhone) {
        dom.portalProfilePhone.value = customerProfile?.phone || '';
    }
    if (dom.portalProfileBillingAddress) {
        dom.portalProfileBillingAddress.value = customerProfile?.billing_address || '';
    }
    setFormStatus(dom.portalProfileStatus, '');
}

function setTheme(theme) {
    document.documentElement.dataset.theme = theme;
    dom.themeLabels.forEach((label) => {
        label.textContent = theme === 'dark' ? 'Dark' : 'Light';
    });
}

function applyStoredTheme() {
    const storedTheme = localStorage.getItem(themeKey);
    if (storedTheme) {
        setTheme(storedTheme);
    }
}

function setToken(token) {
    if (token) {
        localStorage.setItem(authKey, token);
        api.defaults.headers.common.Authorization = `Bearer ${token}`;
        setAuthState(true);
    } else {
        localStorage.removeItem(authKey);
        delete api.defaults.headers.common.Authorization;
        setAuthState(false);
    }
}

function updateSyncStatus(status) {
    if (dom.syncStatus) {
        dom.syncStatus.textContent = status;
    }
}

function updateBackgroundTaskPills() {
    const inWebsitesSection = state.view === 'websites' || state.view === 'website-detail';
    const creationActive = Boolean(inWebsitesSection && state.customerProvisioningRunId && !['complete', 'failed'].includes(state.customerProvisioningRunState) && dom.customerWebsiteModal?.hidden);
    const goLiveActive = Boolean(inWebsitesSection && state.websiteLaunchRunId && !['complete', 'failed'].includes(state.websiteLaunchRunState) && dom.websiteGoLiveModal?.hidden);
    if (dom.websiteCreationPill) dom.websiteCreationPill.hidden = !creationActive;
    if (dom.websiteGoLivePill) dom.websiteGoLivePill.hidden = !goLiveActive;
}

function updateUrlForView(view) {
    let hash = `#/${view}`;
    if (view === 'website-detail' && state.currentWebsite?.id) hash += `/${state.currentWebsite.id}`;
    else if (view === 'customer-detail' && state.currentCustomer?.id) hash += `/${state.currentCustomer.id}`;
    else if (view === 'lead-detail' && state.currentLead?.id) hash += `/${state.currentLead.id}`;
    else if (view === 'email-list-detail' && emailMarketing?.currentListId()) hash += `/${emailMarketing.currentListId()}`;
    else if (view === 'email-campaign' && emailMarketing?.currentCampaignId()) hash += `/${emailMarketing.currentCampaignId()}`;
    else if (view === 'portal-website-detail' && state.currentPortalWebsite?.id) hash += `/${state.currentPortalWebsite.id}`;
    if (window.location.hash !== hash) window.history.replaceState(null, '', hash);
}

function restoreViewFromUrl(role) {
    const match = window.location.hash.match(/^#\/([a-z-]+)(?:\/(\d+))?$/);
    if (!match) return false;
    const [, view, id] = match;
    if (role === 'customer') {
        if (view === 'portal-website-detail' && id) { state.currentPortalWebsite = { id: Number(id) }; setActiveView(view); return true; }
        if (['portal', 'portal-websites', 'portal-proposals', 'portal-forms', 'portal-support', 'portal-admin'].includes(view)) { setActiveView(view); return true; }
        return false;
    }
    if (view === 'website-detail' && id) { openWebsiteDetail(id); return true; }
    if (view === 'customer-detail' && id) { openCustomerDetail(Number(id)); return true; }
    if (view === 'lead-detail' && id) { openLeadDetail(id); return true; }
    if (view === 'email-list-detail' && id && role === 'admin') { emailMarketing?.openList(Number(id)); return true; }
    if (view === 'email-campaign' && role === 'admin') { emailMarketing?.openCampaign(id ? Number(id) : null); return true; }
    if (!viewMeta[view]) return false;
    if (['monthly-finance', 'proposal-form-edit', 'customer-form-edit', 'staff-tracking', 'email-marketing', 'email-list-detail', 'email-campaign'].includes(view) && role !== 'admin') return false;
    if (view === 'monthly-tasks' && role !== 'staff') return false;
    setActiveView(view);
    return true;
}

function setActiveView(view) {
    if (['monthly-finance', 'proposal-form-edit', 'customer-form-edit', 'staff-tracking', 'email-marketing', 'email-list-detail', 'email-campaign'].includes(view) && state.role !== 'admin') {
        return;
    }

    if (view === 'monthly-tasks' && state.role !== 'staff') {
        return;
    }

    const meta = viewMeta[view] || viewMeta.dashboard;
    state.view = view;
    const navView = view === 'customer-detail' ? 'customers' : (view === 'website-detail' ? 'websites' : (view === 'lead-detail' ? 'lead-discovery' : (['email-list-detail', 'email-campaign'].includes(view) ? 'email-marketing' : view)));
    updateUrlForView(view);
    updateBackgroundTaskPills();

    dom.views.forEach((section) => {
        section.classList.toggle('active', section.dataset.view === view);
    });

    dom.navItems.forEach((item) => {
        item.classList.toggle('active', item.dataset.view === navView);
    });

    if (dom.pageTitle) dom.pageTitle.textContent = meta.title;
    if (dom.pageSubtitle) {
        dom.pageSubtitle.textContent = view === 'admin' && state.role === 'staff'
            ? 'Manage your account details and password.'
            : meta.subtitle;
    }

    if (view !== 'monthly-finance') {
        setMonthlyFinanceSettingsOpen(false);
    }

    if (view !== 'dashboard') {
        setDashboardSettingsOpen(false);
    }

    if (view === 'customers') {
        loadCustomers();
    }
    if (view === 'jobs') {
        ensureCustomersLoaded().then(loadJobs);
    }
    if (view === 'websites') ensureCustomersLoaded().then(() => Promise.all([loadManagedWebsites(), loadHostingOptions()]));
    if (view === 'website-detail' && state.currentWebsite?.id) loadWebsiteDetail(state.currentWebsite.id);
    if (view === 'revenue-opportunities') {
        ensureCustomersLoaded().then(() => {
            populateOpportunityCustomerSelect();
            loadRevenueOpportunities();
        });
    }
    if (view === 'lead-discovery') {
        loadLeadDiscoveryData();
    }
    if (view === 'lead-detail' && state.currentLead?.id) loadLeadDetail(state.currentLead.id);
    if (view === 'tasks') {
        Promise.all([loadStaffUsers(), ensureJobsLoaded()])
            .then(() => {
                populateTaskSelects();
                loadTasks();
            });
    }
    if (view === 'subscriptions') {
        ensureCustomersLoaded().then(loadSubscriptions);
    }
    if (view === 'proposals') {
        ensureCustomersLoaded()
            .then(loadAdminProposalForms)
            .then(loadProposals);
    }
    if (view === 'seo-reports') {
        ensureCustomersLoaded().then(loadSeoReports);
    }
    if (view === 'social-reports') {
        ensureCustomersLoaded().then(loadSocialReports);
    }
    if (view.startsWith('email-') && state.role === 'admin') {
        emailMarketing?.onView(view);
    }
    if (view === 'costs') {
        loadCostMonths();
        loadRecurringCosts();
        initCostRange();
    }
    if (view === 'monthly-finance' && state.role === 'admin') {
        loadMonthlyFinance();
        initFinanceRange();
    }
    if (view === 'monthly-tasks' && state.role === 'staff') {
        loadMonthlyTasks();
    }
    if (view === 'staff-tracking' && state.role === 'admin') {
        loadStaffTracking();
        loadStaffUsers();
    }
    if (view === 'invoices') {
        ensureCustomersLoaded().then(loadInvoices);
    }
    if (view === 'customer-detail' && state.currentCustomer?.id) {
        loadCustomerDetail(state.currentCustomer.id);
    }
    const portalLoads = [];
    if (view === 'portal') {
        portalLoads.push(
            loadPortalInvoices(),
            loadPortalJobs(),
            loadPortalSubscriptions(),
            loadPortalWebsites(),
            loadPortalForms(),
            loadPortalProposals(),
        );
    }
    if (view === 'portal-proposals') {
        portalLoads.push(loadPortalProposals());
    }
    if (view === 'portal-websites') {
        portalLoads.push(loadPortalWebsites(), loadPortalSeoReports(), loadPortalSocialReports());
    }
    if (view === 'portal-website-detail' && state.currentPortalWebsite?.id) portalLoads.push(loadPortalWebsiteDetail(state.currentPortalWebsite.id));
    if (view === 'portal-forms') {
        portalLoads.push(loadPortalForms());
    }
    state.viewLoad = Promise.allSettled(portalLoads);
    if (view === 'portal-admin') {
        populatePortalProfileForm(state.user);
    }
    if (view === 'portal-support') {
        setFormStatus(dom.portalSupportStatus, '');
    }
    if (view === 'admin') {
        populateProfileForm(state.user);
        if (state.role === 'admin') {
            loadAdminMailSettings();
            loadAdminInvoiceSettings();
            loadAdminProposalForms();
            loadAdminCustomerForms();
            loadOrganisationSettings();
        }
    }
    if (view === 'proposal-form-edit' && state.role === 'admin') {
        if ((state.proposalFormSettings.types || []).length) {
            renderProposalFormEdit();
        } else {
            loadAdminProposalForms().then(renderProposalFormEdit);
        }
    }
    if (view === 'customer-form-edit' && state.role === 'admin') {
        if ((state.customerFormSettings.types || []).length) {
            renderCustomerFormEdit();
        } else {
            loadAdminCustomerForms().then(renderCustomerFormEdit);
        }
    }
}

function canManageOperations() {
    return state.role === 'admin' || state.role === 'staff';
}

function escapeHtml(value) {
    return String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

function formatEmailLink(value, fallback = '--') {
    const email = String(value ?? '').trim();
    if (!email) return escapeHtml(fallback);
    const safeEmail = escapeHtml(email);
    return `<a class="email-link" href="mailto:${safeEmail}">${safeEmail}</a>`;
}

function formatPhoneLink(value, fallback = '--') {
    const phone = String(value ?? '').trim();
    if (!phone) return escapeHtml(fallback);
    const dialNumber = phone.replace(/[^\d+]/g, '').replace(/(?!^)\+/g, '');
    if (!dialNumber) return escapeHtml(phone);
    return `<a class="phone-link" href="tel:${escapeHtml(dialNumber)}">${escapeHtml(phone)}</a>`;
}

function formatCurrency(amount) {
    if (typeof amount !== 'number' || Number.isNaN(amount)) return '£0.00';
    return amount.toLocaleString('en-GB', { style: 'currency', currency: 'GBP' });
}

function formatDate(value) {
    if (!value) return '';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return '';
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

function formatBytes(value) {
    if (value == null || Number.isNaN(Number(value))) return '—';
    const units = ['B', 'KB', 'MB', 'GB', 'TB']; let size = Number(value); let unit = 0;
    while (size >= 1024 && unit < units.length - 1) { size /= 1024; unit += 1; }
    return `${size.toFixed(unit ? 1 : 0)} ${units[unit]}`;
}

function formatDateTime(value) {
    if (!value) return '';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return '';
    return date.toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' });
}

function formatDateWithYear(value) {
    if (!value) return '';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return '';
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function formatMonth(value) {
    if (!value) return '';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return '';
    return date.toLocaleDateString('en-GB', { month: 'short', year: 'numeric' });
}

function formatDateInput(value) {
    if (!value) return '';
    return String(value).slice(0, 10);
}

function truncate(value, length = 32) {
    const text = String(value ?? '');
    if (text.length <= length) return text;
    return `${text.slice(0, length)}...`;
}

function buildQuery(params) {
    const searchParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
        if (value === null || value === undefined || value === '' || value === 'all') return;
        searchParams.append(key, value);
    });
    const queryString = searchParams.toString();
    return queryString ? `?${queryString}` : '';
}

function debounce(fn, delay = 300) {
    let timeoutId;
    return (...args) => {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => fn(...args), delay);
    };
}

const loadMoreButtons = {
    customers: dom.customersLoadMore,
    jobs: dom.jobsLoadMore,
    costs: dom.costsLoadMore,
    subscriptions: dom.subscriptionsLoadMore,
    proposals: dom.proposalsLoadMore,
    seoReports: dom.seoReportsLoadMore,
    socialReports: dom.socialReportsLoadMore,
    invoices: dom.invoicesLoadMore,
};

function updateLoadMoreVisibility(key) {
    const button = loadMoreButtons[key];
    if (!button) return;
    const pagination = state.pagination[key];
    if (!pagination) return;
    button.style.display = pagination.page < pagination.lastPage ? 'inline-flex' : 'none';
    button.disabled = false;
}

function updatePagination(key, response, append) {
    const meta = response?.data?.meta || {};
    const currentPage = meta.current_page ?? (append ? state.pagination[key].page + 1 : 1);
    const lastPage = meta.last_page ?? currentPage;
    state.pagination[key] = { page: currentPage, lastPage };
    updateLoadMoreVisibility(key);
}

function resetPagination(key) {
    state.pagination[key] = { page: 1, lastPage: 1 };
    updateLoadMoreVisibility(key);
}

function setLoadMoreLoading(key, isLoading) {
    const button = loadMoreButtons[key];
    if (!button) return;
    button.disabled = isLoading;
}

function resetTable(container) {
    if (!container) return null;
    const header = container.querySelector('.table-header');
    const headerClone = header ? header.cloneNode(true) : null;
    container.innerHTML = '';
    if (headerClone) {
        container.appendChild(headerClone);
    }
    return container;
}

function setFormStatus(element, message, isError = false) {
    if (!element) return;
    element.textContent = message;
    element.style.color = isError ? '#ef4444' : '';
}

function setAuthMode(mode) {
    const isForgot = mode === 'forgot';
    const isReset = mode === 'reset';

    if (dom.loginIntro) dom.loginIntro.hidden = isForgot || isReset;
    if (dom.forgotPasswordIntro) dom.forgotPasswordIntro.hidden = !isForgot;
    if (dom.resetPasswordIntro) dom.resetPasswordIntro.hidden = !isReset;
    if (dom.loginForm) dom.loginForm.hidden = isForgot || isReset;
    if (dom.forgotPasswordForm) dom.forgotPasswordForm.hidden = !isForgot;
    if (dom.resetPasswordForm) dom.resetPasswordForm.hidden = !isReset;

    if (mode === 'login') {
        if (dom.loginError) dom.loginError.textContent = '';
        setFormStatus(dom.forgotPasswordStatus, '');
        setFormStatus(dom.resetPasswordStatus, '');
    }
}

function initializePasswordResetMode() {
    if (!dom.resetPasswordForm) return;

    const params = new URLSearchParams(window.location.search);
    const token = params.get('reset_token') || '';
    const email = params.get('email') || '';

    if (!token || !email) {
        setAuthMode('login');
        return;
    }

    const tokenInput = dom.resetPasswordForm.querySelector('input[name="token"]');
    const emailInput = dom.resetPasswordForm.querySelector('input[name="email"]');

    if (tokenInput) tokenInput.value = token;
    if (emailInput) emailInput.value = email;
    setAuthMode('reset');
}

function showToast(message, isError = false) {
    if (!dom.toast) return;

    dom.toast.textContent = message;
    dom.toast.classList.remove('toast-error', 'toast-success', 'show');
    dom.toast.classList.add(isError ? 'toast-error' : 'toast-success');

    // Force reflow so repeated toasts animate reliably.
    // eslint-disable-next-line no-unused-expressions
    dom.toast.offsetHeight;
    dom.toast.classList.add('show');

    if (toastTimer) {
        window.clearTimeout(toastTimer);
    }

    toastTimer = window.setTimeout(() => {
        if (!dom.toast) return;
        dom.toast.classList.remove('show');
    }, 3000);
}

function getErrorMessage(error, fallback = 'Request failed.') {
    const validationErrors = error?.response?.data?.errors;
    if (validationErrors && typeof validationErrors === 'object') {
        const firstField = Object.keys(validationErrors)[0];
        const firstMessage = validationErrors[firstField]?.[0];
        if (firstMessage) return String(firstMessage);
    }

    const message = error?.response?.data?.message;
    if (message) return String(message);

    return fallback;
}

function normalizeMonthlyFinanceBoxVisibility(value) {
    const normalized = { ...monthlyFinanceBoxDefaults };
    if (!value || typeof value !== 'object') {
        return normalized;
    }

    Object.keys(monthlyFinanceBoxDefaults).forEach((key) => {
        if (Object.prototype.hasOwnProperty.call(value, key)) {
            normalized[key] = Boolean(value[key]);
        }
    });

    return normalized;
}

function applyMonthlyFinanceBoxVisibility() {
    const visibility = normalizeMonthlyFinanceBoxVisibility(state.monthlyFinanceBoxVisibility);
    state.monthlyFinanceBoxVisibility = visibility;

    const cardMap = {
        revenue: dom.monthlyFinanceCardRevenue,
        costs: dom.monthlyFinanceCardCosts,
        profit: dom.monthlyFinanceCardProfit,
        tax: dom.monthlyFinanceCardTax,
        owed: dom.monthlyFinanceCardOwed,
    };

    const toggleMap = {
        revenue: dom.monthlyFinanceToggleRevenue,
        costs: dom.monthlyFinanceToggleCosts,
        profit: dom.monthlyFinanceToggleProfit,
        tax: dom.monthlyFinanceToggleTax,
        owed: dom.monthlyFinanceToggleOwed,
    };

    Object.keys(visibility).forEach((key) => {
        const isVisible = visibility[key] !== false;
        const card = cardMap[key];
        const toggle = toggleMap[key];
        if (card) {
            card.classList.toggle('hidden', !isVisible);
        }
        if (toggle) {
            toggle.checked = isVisible;
        }
    });
}

function setMonthlyFinanceSettingsOpen(isOpen) {
    if (!dom.monthlyFinanceSettingsPopover || !dom.monthlyFinanceSettingsToggle) return;
    dom.monthlyFinanceSettingsPopover.hidden = !isOpen;
    dom.monthlyFinanceSettingsToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
}

function normalizeDashboardTileVisibility(value) {
    const normalized = { ...dashboardTileDefaults };
    if (!value || typeof value !== 'object') {
        return normalized;
    }

    Object.keys(dashboardTileDefaults).forEach((key) => {
        if (Object.prototype.hasOwnProperty.call(value, key)) {
            normalized[key] = Boolean(value[key]);
        }
    });

    return normalized;
}

function dashboardTileStorageKey() {
    return `dashboard_tile_preferences_${state.user?.id || 'guest'}`;
}

function readStoredDashboardTileVisibility() {
    try {
        const stored = JSON.parse(localStorage.getItem(dashboardTileStorageKey()) || 'null');
        if (!stored || typeof stored !== 'object' || !stored.tiles) return null;
        return {
            tiles: normalizeDashboardTileVisibility(stored.tiles),
            pending: stored.pending === true,
        };
    } catch (error) {
        return null;
    }
}

function storeDashboardTileVisibility(tiles, pending = false) {
    localStorage.setItem(dashboardTileStorageKey(), JSON.stringify({
        tiles: normalizeDashboardTileVisibility(tiles),
        pending,
    }));
}

function applyDashboardTileVisibility() {
    const visibility = normalizeDashboardTileVisibility(state.dashboardTileVisibility);
    state.dashboardTileVisibility = visibility;

    const cardMap = {
        revenue: dom.dashboardTileRevenue,
        costs: dom.dashboardTileCosts,
        profit: dom.dashboardTileProfit,
        jobs: dom.dashboardTileJobs,
        subscriptions: dom.dashboardTileSubscriptions,
        potential_mrr: dom.dashboardTilePotentialMrr,
        pipeline_value: dom.dashboardTilePipelineValue,
        open_opportunities: dom.dashboardTileOpenOpportunities,
    };

    const toggleMap = {
        revenue: dom.dashboardToggleRevenue,
        costs: dom.dashboardToggleCosts,
        profit: dom.dashboardToggleProfit,
        jobs: dom.dashboardToggleJobs,
        subscriptions: dom.dashboardToggleSubscriptions,
        potential_mrr: dom.dashboardTogglePotentialMrr,
        pipeline_value: dom.dashboardTogglePipelineValue,
        open_opportunities: dom.dashboardToggleOpenOpportunities,
    };

    Object.keys(visibility).forEach((key) => {
        const isVisible = visibility[key] !== false;
        const card = cardMap[key];
        const toggle = toggleMap[key];
        if (card) {
            card.classList.toggle('hidden', !isVisible);
        }
        if (toggle) {
            toggle.checked = isVisible;
        }
    });
}

function setDashboardSettingsOpen(isOpen) {
    if (!dom.dashboardSettingsPopover || !dom.dashboardSettingsToggle) return;
    dom.dashboardSettingsPopover.hidden = !isOpen;
    dom.dashboardSettingsToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
}

async function saveDashboardTileVisibility() {
    storeDashboardTileVisibility(state.dashboardTileVisibility, true);
    try {
        const response = await api.put('/api/preferences', {
            dashboard_tiles: state.dashboardTileVisibility,
        });
        state.dashboardTileVisibility = normalizeDashboardTileVisibility(response?.data?.dashboard_tiles);
        storeDashboardTileVisibility(state.dashboardTileVisibility, false);
        applyDashboardTileVisibility();
    } catch (error) {
        showToast('Dashboard settings saved on this device. Account sync is temporarily unavailable.', true);
    }
}

async function saveMonthlyFinanceBoxVisibility() {
    try {
        const response = await api.put('/api/preferences', {
            monthly_finance_boxes: state.monthlyFinanceBoxVisibility,
        });
        state.monthlyFinanceBoxVisibility = normalizeMonthlyFinanceBoxVisibility(
            response?.data?.monthly_finance_boxes
        );
        applyMonthlyFinanceBoxVisibility();
    } catch (error) {
        showToast('Unable to save monthly finance settings.', true);
    }
}

async function loadPreferences() {
    const storedDashboardTiles = readStoredDashboardTileVisibility();
    try {
        const response = await api.get('/api/preferences');
        const theme = response.data?.theme || 'light';
        state.monthlyFinanceBoxVisibility = normalizeMonthlyFinanceBoxVisibility(
            response?.data?.monthly_finance_boxes
        );
        const serverDashboardTiles = normalizeDashboardTileVisibility(response?.data?.dashboard_tiles);
        state.dashboardTileVisibility = storedDashboardTiles?.pending
            ? storedDashboardTiles.tiles
            : serverDashboardTiles;
        storeDashboardTileVisibility(state.dashboardTileVisibility, storedDashboardTiles?.pending === true);
        setDashboardWebsiteFromPreference(response?.data?.dashboard_website_id);
        localStorage.setItem(themeKey, theme);
        setTheme(theme);
        applyMonthlyFinanceBoxVisibility();
        applyDashboardTileVisibility();
    } catch (error) {
        applyStoredTheme();
        state.monthlyFinanceBoxVisibility = { ...monthlyFinanceBoxDefaults };
        state.dashboardTileVisibility = storedDashboardTiles?.tiles ?? { ...dashboardTileDefaults };
        applyMonthlyFinanceBoxVisibility();
        applyDashboardTileVisibility();
        setDashboardWebsiteFromPreference(localStorage.getItem(`dashboard_website_${state.user?.id || 'guest'}`));
    }
}

function setDashboardWebsiteFromPreference(value) {
    const id = Number(value) || null;
    state.dashboardWebsite.id = id;
    state.dashboardWebsite.preferenceLoaded = true;
    localStorage.setItem(`dashboard_website_${state.user?.id || 'guest'}`, id ? String(id) : '');
}

async function saveTheme(theme) {
    setTheme(theme);
    localStorage.setItem(themeKey, theme);
    try {
        await api.put('/api/preferences', { theme });
    } catch (error) {
        // Ignore preference errors for guests.
    }
}

async function loadBrand() {
    try {
        const organisationResponse = await api.get('/api/organisation/public-settings');
        const organisation = organisationResponse?.data?.data ?? {};
        applyBrandPalette(organisation);
        document.querySelectorAll('.brand-title').forEach((element) => {
            element.textContent = element.closest('.auth-brand') ? organisation.login_title : organisation.company_name;
        });
        if (organisation.login_title) document.title = organisation.login_title;
    } catch (error) {
        // Keep built-in branding when public settings are unavailable.
    }
    try {
        const response = await api.get('/api/brand');
        const payload = response.data?.data ?? response.data;
        if (dom.brandLogo) {
            if (payload?.logo_file_id) {
                dom.brandLogo.src = `/api/brand/logo?ts=${Date.now()}`;
                dom.brandLogo.style.display = 'block';
            } else {
                dom.brandLogo.style.display = 'none';
            }
        }
    } catch (error) {
        if (dom.brandLogo) {
            dom.brandLogo.style.display = 'none';
        }
    }
}

function colourToRgb(value) {
    const match = String(value || '').match(/^#([0-9a-f]{6})$/i);
    if (!match) return null;
    const number = Number.parseInt(match[1], 16);
    return `${(number >> 16) & 255}, ${(number >> 8) & 255}, ${number & 255}`;
}

function applyBrandPalette(settings) {
    const root = document.documentElement;
    if (settings.primary_colour) {
        root.style.setProperty('--accent', settings.primary_colour);
        const rgb = colourToRgb(settings.primary_colour);
        if (rgb) root.style.setProperty('--brand-primary-rgb', rgb);
    }
    if (settings.accent_colour) {
        const rgb = colourToRgb(settings.accent_colour);
        if (rgb) root.style.setProperty('--brand-accent-rgb', rgb);
    }
    if (settings.background_colour) root.style.setProperty('--custom-light-bg', settings.background_colour);
    if (settings.surface_colour) root.style.setProperty('--custom-light-surface', settings.surface_colour);
    if (settings.dark_background_colour) root.style.setProperty('--custom-dark-bg', settings.dark_background_colour);
    if (settings.dark_surface_colour) root.style.setProperty('--custom-dark-surface', settings.dark_surface_colour);
    applyAppearance(settings);
}

const appearanceDefaults = {
    ui_font: 'inter', ui_density: 'compact', ui_radius: 'default', ui_sidebar_style: 'light', ui_nav_labels: true, ui_animations: true,
};

function applyAppearance(settings) {
    const root = document.documentElement;
    const appearance = { ...appearanceDefaults, ...Object.fromEntries(Object.entries(settings).filter(([key, value]) => key in appearanceDefaults && value !== undefined && value !== null && value !== '')) };
    root.dataset.font = appearance.ui_font;
    root.dataset.density = appearance.ui_density;
    root.dataset.radius = appearance.ui_radius;
    root.dataset.sidebar = appearance.ui_sidebar_style;
    root.dataset.navLabels = appearance.ui_nav_labels ? 'on' : 'off';
    root.dataset.motion = appearance.ui_animations ? 'on' : 'off';
}

function parseTotal(response) {
    return response?.data?.meta?.total ?? response?.data?.data?.length ?? 0;
}

async function calculateDashboardMetrics() {
    const response = await api.get('/api/stats/revenue');
    return {
        revenue: Number(response?.data?.paid_invoices_total ?? 0),
        costs: Number(response?.data?.costs_total ?? 0),
        profit: Number(response?.data?.profit_total ?? 0),
    };
}

async function calculateWeeklyProfit(year = state.profitChart.year) {
    const response = await api.get(`/api/stats/profit-weekly?year=${year}`);
    return response?.data ?? {};
}

const PROFIT_CHART_METRICS = {
    profit: 'Profit',
    revenue: 'Revenue',
    costs: 'Costs',
};

function chartDateLabel(value, options = { day: 'numeric', month: 'short' }) {
    if (!value) return '';
    const date = new Date(`${String(value).slice(0, 10)}T12:00:00`);
    if (Number.isNaN(date.getTime())) return '';
    return date.toLocaleDateString('en-GB', options);
}

function syncProfitChartControls() {
    const { year, metric } = state.profitChart;
    const currentYear = new Date().getFullYear();
    if (dom.dashboardProfitChartTitle) dom.dashboardProfitChartTitle.textContent = `Weekly ${PROFIT_CHART_METRICS[metric].toLowerCase()} (${year})`;
    if (dom.dashboardProfitYearLabel) dom.dashboardProfitYearLabel.textContent = String(year);
    if (dom.dashboardProfitYearNext) dom.dashboardProfitYearNext.disabled = year >= currentYear;
    if (dom.dashboardProfitYearPrev) dom.dashboardProfitYearPrev.disabled = year <= 2000;
    document.querySelectorAll('[data-profit-metric]').forEach((button) => {
        const active = button.dataset.profitMetric === metric;
        button.classList.toggle('active', active);
        button.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
}

function renderProfitChart(payload = state.profitChart.payload) {
    if (!dom.dashboardProfitChart) return;
    state.profitChart.payload = payload;
    syncProfitChartControls();

    const { year, metric } = state.profitChart;
    const startDate = payload?.start_date ?? `${year}-01-01`;
    const endDate = payload?.end_date ?? `${year}-12-31`;
    if (dom.dashboardProfitChartRange) {
        dom.dashboardProfitChartRange.textContent = `${formatDateWithYear(startDate)} to ${formatDateWithYear(endDate)} · hover or tap the chart to see each week`;
    }

    const weeks = Array.isArray(payload?.weeks) ? payload.weeks : [];
    if (!weeks.length) {
        if (dom.dashboardProfitSummary) dom.dashboardProfitSummary.innerHTML = '';
        dom.dashboardProfitChart.innerHTML = `<div class="ichart-empty">${payload === null ? 'Weekly profit could not be loaded.' : 'No weekly profit data yet.'}</div>`;
        return;
    }

    const now = new Date();
    const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    const currentIndex = weeks.findIndex((week) => week.week_start <= today && today <= week.week_end);
    // For the year in progress, averages only count the weeks that have started.
    const elapsed = currentIndex >= 0 ? weeks.slice(0, currentIndex + 1) : weeks.filter((week) => week.week_start <= today);
    const counted = elapsed.length ? elapsed : weeks;
    const valueOf = (week) => Number(week?.[metric] ?? 0);
    const total = counted.reduce((sum, week) => sum + valueOf(week), 0);
    const best = counted.reduce((top, week) => (valueOf(week) > valueOf(top) ? week : top), counted[0]);
    const worst = counted.reduce((low, week) => (valueOf(week) < valueOf(low) ? week : low), counted[0]);
    const losingWeeks = counted.filter((week) => Number(week.profit ?? 0) < 0).length;
    const weekName = (week) => `w/c ${chartDateLabel(week.week_start)}`;
    const tone = (value) => (metric === 'costs' ? '' : value < 0 ? 'negative' : value > 0 ? 'positive' : '');
    const label = PROFIT_CHART_METRICS[metric];
    const summary = [
        [`${label} ${currentIndex >= 0 ? 'so far' : 'for the year'}`, formatCurrency(total), `${counted.length} week${counted.length === 1 ? '' : 's'}`, tone(total)],
        ['Average week', formatCurrency(total / counted.length), metric === 'profit' && losingWeeks ? `${losingWeeks} losing week${losingWeeks === 1 ? '' : 's'}` : 'Across those weeks', tone(total)],
        [metric === 'costs' ? 'Highest week' : 'Best week', formatCurrency(valueOf(best)), weekName(best), tone(valueOf(best))],
        [metric === 'costs' ? 'Lowest week' : 'Worst week', formatCurrency(valueOf(worst)), weekName(worst), tone(valueOf(worst))],
    ];
    if (currentIndex >= 0) {
        summary.push(['This week', formatCurrency(valueOf(weeks[currentIndex])), weekName(weeks[currentIndex]), tone(valueOf(weeks[currentIndex]))]);
    }
    if (dom.dashboardProfitSummary) {
        dom.dashboardProfitSummary.innerHTML = summary.map(([name, value, meta, valueTone]) => `
            <div class="chart-stat"><span>${escapeHtml(name)}</span><strong class="${valueTone}">${escapeHtml(value)}</strong><small>${escapeHtml(meta)}</small></div>
        `).join('');
    }

    renderInteractiveChart(dom.dashboardProfitChart, {
        seriesLabel: label,
        ariaLabel: `Weekly ${label.toLowerCase()} for ${year}`,
        height: 260,
        highlightIndex: currentIndex >= 0 ? currentIndex : null,
        formatValue: formatCurrency,
        formatAxis: compactCurrency,
        points: weeks.map((week) => ({
            label: `${chartDateLabel(week.week_start)} – ${chartDateLabel(week.week_end, { day: 'numeric', month: 'short', year: 'numeric' })}`,
            axisLabel: chartDateLabel(week.week_start),
            value: valueOf(week),
            details: Object.entries(PROFIT_CHART_METRICS)
                .filter(([key]) => key !== metric)
                .map(([key, name]) => [name, formatCurrency(Number(week[key] ?? 0)), key === 'profit' && Number(week.profit) < 0 ? 'negative' : '']),
        })),
    });
}

async function loadProfitChart() {
    const year = state.profitChart.year;
    syncProfitChartControls();
    if (dom.dashboardProfitChart && !dom.dashboardProfitChart.querySelector('.ichart')) {
        dom.dashboardProfitChart.innerHTML = '<div class="ichart-empty">Loading weekly profit…</div>';
    }
    try {
        const payload = await calculateWeeklyProfit(year);
        if (state.profitChart.year === year) renderProfitChart(payload);
    } catch (error) {
        if (state.profitChart.year === year) renderProfitChart(null);
    }
}

/* ---------- Dashboard website (one chosen website and its traffic) ---------- */

async function loadDashboardWebsiteOptions(force = false) {
    const picker = state.dashboardWebsite;
    if (!force && Array.isArray(picker.sites)) return picker.sites;
    const response = await api.get('/api/websites', { params: { per_page: 500 } });
    picker.sites = (response?.data?.data ?? [])
        .map((site) => ({ id: Number(site.id), name: site.name || site.current_domain || site.domain || `Website ${site.id}`, domain: site.current_domain || site.domain || '', analytics: Boolean(site.google_analytics_property_id) }))
        .sort((a, b) => a.name.localeCompare(b.name));
    return picker.sites;
}

async function fillDashboardWebsiteSelect() {
    const select = dom.dashboardWebsiteSelect;
    if (!select) return;
    select.disabled = true;
    select.innerHTML = '<option value="">Loading websites…</option>';
    try {
        const sites = await loadDashboardWebsiteOptions();
        const current = state.dashboardWebsite.id;
        select.innerHTML = `<option value="">${sites.length ? 'Choose a website…' : 'No websites in the CRM yet'}</option>`
            + sites.map((site) => `<option value="${site.id}" ${site.id === current ? 'selected' : ''}>${escapeHtml(site.name)}${site.domain && site.domain !== site.name ? ` (${escapeHtml(site.domain)})` : ''}${site.analytics ? '' : ' · no Analytics'}</option>`).join('');
        select.disabled = !sites.length;
    } catch (error) {
        select.innerHTML = '<option value="">Websites could not be loaded</option>';
    }
}

function setDashboardWebsitePickerOpen(isOpen) {
    if (!dom.dashboardWebsitePicker) return;
    dom.dashboardWebsitePicker.hidden = !isOpen;
    if (dom.dashboardWebsiteChange) {
        dom.dashboardWebsiteChange.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        dom.dashboardWebsiteChange.textContent = isOpen ? 'Cancel' : (state.dashboardWebsite.id ? 'Change website' : 'Choose website');
    }
    if (isOpen) fillDashboardWebsiteSelect().then(() => dom.dashboardWebsiteSelect?.focus());
}

async function saveDashboardWebsite(websiteId) {
    const id = websiteId ? Number(websiteId) : null;
    state.dashboardWebsite.id = id;
    localStorage.setItem(`dashboard_website_${state.user?.id || 'guest'}`, id ? String(id) : '');
    setDashboardWebsitePickerOpen(false);
    loadDashboardWebsite();
    try {
        await api.put('/api/preferences', { dashboard_website_id: id });
    } catch (error) {
        showToast('Website saved on this device. Account sync is temporarily unavailable.', true);
    }
}

function syncDashboardWebsiteRangeButtons() {
    dom.dashboardWebsiteRange?.querySelectorAll('[data-dashboard-website-range]').forEach((button) => {
        const active = button.dataset.dashboardWebsiteRange === state.dashboardWebsite.range;
        button.classList.toggle('active', active);
        button.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
}

async function loadDashboardWebsite() {
    const card = dom.dashboardWebsiteCard;
    if (!card || !['admin', 'staff'].includes(state.role) || !state.dashboardWebsite.preferenceLoaded) return;
    const picker = state.dashboardWebsite;
    const sequence = ++picker.loadSequence;
    const body = dom.dashboardWebsiteBody;
    syncDashboardWebsiteRangeButtons();
    if (dom.dashboardWebsiteChange) dom.dashboardWebsiteChange.textContent = picker.id ? 'Change website' : 'Choose website';

    if (!picker.id) {
        if (dom.dashboardWebsiteTitle) dom.dashboardWebsiteTitle.textContent = 'Website traffic';
        if (dom.dashboardWebsiteSubtitle) dom.dashboardWebsiteSubtitle.textContent = 'Pick one website to keep an eye on from the dashboard.';
        if (dom.dashboardWebsiteOpen) dom.dashboardWebsiteOpen.hidden = true;
        if (dom.dashboardWebsiteRange) dom.dashboardWebsiteRange.hidden = true;
        body.innerHTML = '<div class="ichart-empty">No website chosen yet. Use “Choose website” to pick the one to show here.</div>';
        return;
    }

    if (dom.dashboardWebsiteOpen) {
        dom.dashboardWebsiteOpen.hidden = false;
        dom.dashboardWebsiteOpen.dataset.dashboardOpenWebsite = String(picker.id);
    }
    if (!body.querySelector('.analytics-tiles')) body.innerHTML = '<div class="ichart-empty">Loading website traffic…</div>';

    const [siteResult, analyticsResult] = await Promise.allSettled([
        api.get(`/api/websites/${picker.id}`),
        api.get(`/api/websites/${picker.id}/analytics`, { params: { range: picker.range } }),
    ]);
    if (sequence !== picker.loadSequence) return;

    if (siteResult.status === 'rejected') {
        const missing = siteResult.reason?.response?.status === 404;
        if (dom.dashboardWebsiteTitle) dom.dashboardWebsiteTitle.textContent = 'Website traffic';
        if (dom.dashboardWebsiteSubtitle) dom.dashboardWebsiteSubtitle.textContent = missing ? 'The chosen website is no longer in the CRM.' : 'The website could not be loaded.';
        if (dom.dashboardWebsiteOpen) dom.dashboardWebsiteOpen.hidden = true;
        if (dom.dashboardWebsiteRange) dom.dashboardWebsiteRange.hidden = true;
        body.innerHTML = `<div class="ichart-empty">${missing ? 'Choose another website to show here.' : escapeHtml(getErrorMessage(siteResult.reason, 'Unable to load the website.'))}</div>`;
        return;
    }

    const site = siteResult.value?.data?.data ?? siteResult.value?.data ?? {};
    const domain = site.current_domain || site.domain || '';
    const url = domain ? `https://${domain.replace(/^https?:\/\//i, '').replace(/\/.*$/, '')}` : '';
    if (dom.dashboardWebsiteTitle) dom.dashboardWebsiteTitle.textContent = site.name || domain || 'Website';
    const statusLabel = { healthy: 'Healthy', attention: 'Needs attention', critical: 'Critical' }[site.status] || '';
    const customer = site.customer?.name ? ` · ${site.customer.name}` : '';

    if (!site.google_analytics_property_id) {
        if (dom.dashboardWebsiteSubtitle) dom.dashboardWebsiteSubtitle.innerHTML = `${url ? `<a class="website-link" href="${escapeHtml(url)}" target="_blank" rel="noopener">${escapeHtml(domain)}</a>` : escapeHtml(domain)}${escapeHtml(customer)}`;
        if (dom.dashboardWebsiteRange) dom.dashboardWebsiteRange.hidden = true;
        body.innerHTML = '<div class="ichart-empty">Google Analytics isn’t linked to this website yet. Open the website and link it in Settings to see traffic here.</div>';
        return;
    }

    if (dom.dashboardWebsiteRange) dom.dashboardWebsiteRange.hidden = false;
    if (analyticsResult.status === 'rejected') {
        body.innerHTML = `<div class="ichart-empty">${escapeHtml(getErrorMessage(analyticsResult.reason, 'Traffic could not be loaded.'))}</div>`;
        return;
    }
    const data = analyticsResult.value?.data?.data || {};
    const synced = data.last_synced_at ? `synced ${formatDate(data.last_synced_at)}` : 'first sync pending';
    const sample = data.driver && data.driver !== 'google' ? ' · SAMPLE DATA, not live Google Analytics' : '';
    if (dom.dashboardWebsiteSubtitle) {
        dom.dashboardWebsiteSubtitle.innerHTML = `${url ? `<a class="website-link" href="${escapeHtml(url)}" target="_blank" rel="noopener">${escapeHtml(domain)}</a>` : escapeHtml(domain)}${escapeHtml(customer)}${statusLabel ? ` · ${escapeHtml(statusLabel)}` : ''} · ${escapeHtml(data.range?.label || '')}, ${escapeHtml(synced)}${sample ? `<strong class="website-bad">${escapeHtml(sample)}</strong>` : ''}`;
    }
    if (data.status === 'unconfigured') {
        body.innerHTML = '<div class="ichart-empty">Google Analytics isn’t fully set up for this website.</div>';
        return;
    }
    const problem = data.status === 'no_access' || data.status === 'error'
        ? `<div class="form-hint" style="color:#ef4444">${escapeHtml(data.last_error || 'The last Analytics sync failed. Showing the most recent stored data.')}</div>`
        : '';
    body.innerHTML = `${problem}<div class="analytics-tiles"></div><div class="analytics-chart"></div><div class="analytics-breakdowns"></div>`;
    renderAnalyticsTiles(body.querySelector('.analytics-tiles'), data);
    renderTrafficChart(body.querySelector('.analytics-chart'), data.series, {
        metric: picker.metric,
        onMetricChange: (metric) => { picker.metric = metric; },
    });
    renderAnalyticsBreakdowns(body.querySelector('.analytics-breakdowns'), data, { compact: true });
}

function renderInvoiceRows(container, invoices, emptyMessage) {
    if (!container) return;
    resetTable(container);

    if (!invoices.length) {
        const emptyRow = document.createElement('div');
        emptyRow.className = 'table-row table-empty';
        emptyRow.innerHTML = `<span>${emptyMessage}</span><span></span><span></span><span></span>`;
        container.appendChild(emptyRow);
        return;
    }

    invoices.forEach((invoice) => {
        const row = document.createElement('div');
        row.className = 'table-row';

        const status = invoice.effective_status || invoice.status || 'draft';
        let pillClass = 'pill';
        if (status === 'paid') {
            pillClass = 'pill success';
        } else if (status === 'draft') {
            pillClass = 'pill outline';
        }

        row.innerHTML = `
            <span>#${escapeHtml(invoice.invoice_number)}</span>
            <span class="${pillClass}">${escapeHtml(status)}</span>
            <span>${formatCurrency(Number(invoice.total))}</span>
            <span>${formatDate(invoice.due_date)}</span>
        `;

        container.appendChild(row);
    });
}

async function loadStaffStats() {
    loadTodayActions();
    loadOpportunitySummary();
    loadDashboardWebsite();
    if (state.role === 'staff') {
        const result = await api.get('/api/tasks/dashboard');
        const data = result?.data ?? {};

        if (dom.dashboardRevenue) dom.dashboardRevenue.textContent = String(data.pending_tasks ?? 0);
        if (dom.dashboardCosts) dom.dashboardCosts.textContent = String(data.completed_this_month ?? 0);
        if (dom.dashboardProfit) dom.dashboardProfit.textContent = `${Number(data.hours_this_month ?? 0).toFixed(2)}h`;
        if (statTargets.jobs) statTargets.jobs.textContent = String(data.overdue_tasks ?? 0);
        if (statTargets.subscriptions) statTargets.subscriptions.textContent = String(data.total_tasks ?? 0);

        const cards = document.querySelectorAll('[data-view="dashboard"] .panel-grid .card');
        const labels = ['Pending tasks', 'Completed this month', 'Hours this month', 'Overdue tasks', 'Total tasks'];
        const metas = ['Assigned to you', 'Completed by you', 'Logged by you', 'Past due and incomplete', 'All assigned tasks'];
        cards.forEach((card, index) => {
            const label = card.querySelector('.card-label');
            const meta = card.querySelector('.card-meta');
            if (label && labels[index]) label.textContent = labels[index];
            if (meta && metas[index]) meta.textContent = metas[index];
        });

        const chartCard = dom.dashboardProfitChart?.closest('.card');
        const invoiceCard = invoiceTables.dashboard?.closest('.card');
        if (chartCard) chartCard.style.display = 'none';
        if (invoiceCard) invoiceCard.style.display = 'none';
        updateSyncStatus('Connected');
        return;
    }

    const chartCard = dom.dashboardProfitChart?.closest('.card');
    const invoiceCard = invoiceTables.dashboard?.closest('.card');
    if (chartCard) chartCard.style.display = '';
    if (invoiceCard) invoiceCard.style.display = '';
    const cards = document.querySelectorAll('[data-view="dashboard"] .panel-grid .card');
    const labels = ['Revenue this month', 'Costs this month', 'Profit this month', 'Jobs', 'Subscriptions'];
    const metas = [
        'Invoices marked paid this month',
        'Total incurred costs this month',
        'Revenue this month minus costs this month',
        'Open or invoiced',
        'Recurring monthly',
    ];
    cards.forEach((card, index) => {
        const label = card.querySelector('.card-label');
        const meta = card.querySelector('.card-meta');
        if (label && labels[index]) label.textContent = labels[index];
        if (meta && metas[index]) meta.textContent = metas[index];
    });

    const results = await Promise.allSettled([
        api.get('/api/jobs?per_page=1'),
        api.get('/api/subscriptions?per_page=1'),
        api.get('/api/invoices?per_page=3'),
        calculateDashboardMetrics(),
        calculateWeeklyProfit(state.profitChart.year),
    ]);

    const [jobsResult, subscriptionsResult, invoicesResult, metricsResult, weeklyProfitResult] = results;

    if (statTargets.jobs) {
        statTargets.jobs.textContent =
            jobsResult.status === 'fulfilled' ? parseTotal(jobsResult.value) : '--';
    }
    if (statTargets.subscriptions) {
        statTargets.subscriptions.textContent =
            subscriptionsResult.status === 'fulfilled' ? parseTotal(subscriptionsResult.value) : '--';
    }

    if (invoicesResult.status === 'fulfilled') {
        renderInvoiceRows(invoiceTables.dashboard, invoicesResult.value?.data?.data ?? [], 'No invoices yet.');
    } else {
        renderInvoiceRows(invoiceTables.dashboard, [], 'Unable to load invoices.');
    }

    if (dom.dashboardRevenue) {
        dom.dashboardRevenue.textContent =
            metricsResult.status === 'fulfilled' ? formatCurrency(metricsResult.value.revenue) : '--';
    }
    if (dom.dashboardCosts) {
        dom.dashboardCosts.textContent =
            metricsResult.status === 'fulfilled' ? formatCurrency(metricsResult.value.costs) : '--';
    }
    if (dom.dashboardProfit) {
        dom.dashboardProfit.textContent =
            metricsResult.status === 'fulfilled' ? formatCurrency(metricsResult.value.profit) : '--';
    }

    if (weeklyProfitResult.status === 'fulfilled') {
        renderProfitChart(weeklyProfitResult.value);
    } else {
        renderProfitChart(null);
    }

    const failures = results.filter((result) => result.status === 'rejected').length;
    updateSyncStatus(failures === results.length ? 'Offline' : failures ? 'Partial' : 'Connected');
}

async function loadTodayActions() {
    if (!dom.todayActionFeed) return;
    dom.todayActionFeed.innerHTML = '<div class="table-empty">Loading today’s actions…</div>';
    try {
        const response = await api.get('/api/today');
        const groups = response?.data?.groups ?? {};
        const labels = { overdue: 'Overdue actions', today: 'Due today', upcoming: 'Upcoming actions', missing_next_action: 'Missing next action' };
        const sections = Object.entries(labels).map(([key, label]) => {
            const items = groups[key] ?? [];
            if (!items.length) return '';
            return `<section class="today-group"><h3>${escapeHtml(label)} <span>${items.length}</span></h3>${items.map(item => `<article class="today-item"><div><strong>${escapeHtml(item.title)}</strong><p>${escapeHtml(item.context || item.customer_or_business_name || '')}</p></div><div class="today-item-meta"><span class="pill">${escapeHtml(item.priority || 'normal')}</span><time>${item.due_at ? escapeHtml(formatDate(item.due_at)) : 'Schedule required'}</time></div></article>`).join('')}</section>`;
        }).join('');
        dom.todayActionFeed.innerHTML = sections || '<div class="table-empty">Nothing requires action right now.</div>';
    } catch (error) {
        dom.todayActionFeed.innerHTML = '<div class="table-empty">Unable to load today’s actions.</div>';
    }
}

if (dom.todayRefresh) dom.todayRefresh.addEventListener('click', loadTodayActions);

function resetMonthlyFinanceCards() {
    if (dom.monthlyFinanceSelectedMonth) dom.monthlyFinanceSelectedMonth.textContent = '--';
    if (dom.monthlyFinanceRevenue) dom.monthlyFinanceRevenue.textContent = '--';
    if (dom.monthlyFinanceCosts) dom.monthlyFinanceCosts.textContent = '--';
    if (dom.monthlyFinanceProfit) dom.monthlyFinanceProfit.textContent = '--';
    if (dom.monthlyFinanceTax) dom.monthlyFinanceTax.textContent = '--';
    if (dom.monthlyFinanceOwed) dom.monthlyFinanceOwed.textContent = '--';
    if (dom.monthlyFinanceRevenueMeta) dom.monthlyFinanceRevenueMeta.textContent = 'Invoices marked paid this month';
    if (dom.monthlyFinanceCostsMeta) dom.monthlyFinanceCostsMeta.textContent = 'Incurred and recurring costs';
    if (dom.monthlyFinanceProfitMeta) dom.monthlyFinanceProfitMeta.textContent = 'Revenue minus costs';
    if (dom.monthlyFinanceTaxMeta) dom.monthlyFinanceTaxMeta.textContent = '20% of Profit';
    if (dom.monthlyFinanceOwedMeta) dom.monthlyFinanceOwedMeta.textContent = 'Overdue unpaid invoices';
}

function buildMonthlyFinanceTotalEntry() {
    if (!state.monthlyFinance.length) {
        return null;
    }

    const revenue = state.monthlyFinance.reduce(
        (sum, month) => sum + Number(month.revenue_total || 0),
        0
    );
    const costs = state.monthlyFinance.reduce(
        (sum, month) => sum + Number(month.costs_total || 0),
        0
    );
    const profit = revenue - costs;
    const tax = profit * 0.2;
    const owed = state.monthlyFinance.reduce(
        (sum, month) => sum + Number(month.owed_total || 0),
        0
    );

    const firstMonth = state.monthlyFinance[0];
    const lastMonth = state.monthlyFinance[state.monthlyFinance.length - 1];

    return {
        month_start: '__total__',
        month_end: lastMonth?.month_end || lastMonth?.month_start || null,
        range_start: firstMonth?.month_start || null,
        range_end: lastMonth?.month_end || lastMonth?.month_start || null,
        label: 'Total',
        revenue_total: revenue,
        costs_total: costs,
        profit_total: profit,
        tax_total: tax,
        owed_total: owed,
    };
}

function getMonthlyFinanceOptions() {
    const totalEntry = buildMonthlyFinanceTotalEntry();
    if (!totalEntry) {
        return [];
    }

    return [totalEntry, ...state.monthlyFinance];
}

function findSelectedMonthlyFinance() {
    const options = getMonthlyFinanceOptions();
    const selected = options.find(
        (item) => item.month_start === state.monthlyFinanceSelectedMonth
    );

    if (selected) {
        return selected;
    }

    return options[options.length - 1] || null;
}

function resolveMonthlyFinancePeriod(selectedItem) {
    if (!selectedItem) {
        return '';
    }

    if (selectedItem.month_start === '__total__') {
        const rangeStart = selectedItem.range_start;
        const rangeEnd = selectedItem.range_end;
        if (rangeStart && rangeEnd) {
            return `${formatDateWithYear(rangeStart)} to ${formatDateWithYear(rangeEnd)}`;
        }
        return '';
    }

    if (selectedItem.month_start && selectedItem.month_end) {
        return `${formatDateWithYear(selectedItem.month_start)} to ${formatDateWithYear(selectedItem.month_end)}`;
    }

    return selectedItem.label || '';
}

function renderMonthlyFinanceCards() {
    const selectedMonth = findSelectedMonthlyFinance();
    if (!selectedMonth) {
        resetMonthlyFinanceCards();
        return;
    }

    state.monthlyFinanceSelectedMonth = selectedMonth.month_start;
    const periodText = resolveMonthlyFinancePeriod(selectedMonth);

    if (dom.monthlyFinanceSelectedMonth) {
        const selectionLabel = selectedMonth.label || formatMonth(selectedMonth.month_start);
        dom.monthlyFinanceSelectedMonth.textContent = periodText
            ? `Selected: ${selectionLabel} (${periodText})`
            : `Selected: ${selectionLabel}`;
    }
    if (dom.monthlyFinanceRevenue) {
        dom.monthlyFinanceRevenue.textContent = formatCurrency(Number(selectedMonth.revenue_total || 0));
    }
    if (dom.monthlyFinanceCosts) {
        dom.monthlyFinanceCosts.textContent = formatCurrency(Number(selectedMonth.costs_total || 0));
    }
    if (dom.monthlyFinanceProfit) {
        dom.monthlyFinanceProfit.textContent = formatCurrency(Number(selectedMonth.profit_total || 0));
    }
    if (dom.monthlyFinanceTax) {
        dom.monthlyFinanceTax.textContent = formatCurrency(Number(selectedMonth.tax_total || 0));
    }
    if (dom.monthlyFinanceOwed) {
        dom.monthlyFinanceOwed.textContent = formatCurrency(Number(selectedMonth.owed_total || 0));
    }

    const suffix = periodText ? ` • ${periodText}` : '';
    if (dom.monthlyFinanceRevenueMeta) {
        dom.monthlyFinanceRevenueMeta.textContent = `Invoices marked paid this month${suffix}`;
    }
    if (dom.monthlyFinanceCostsMeta) {
        dom.monthlyFinanceCostsMeta.textContent = `Incurred and recurring costs${suffix}`;
    }
    if (dom.monthlyFinanceProfitMeta) {
        dom.monthlyFinanceProfitMeta.textContent = `Revenue minus costs${suffix}`;
    }
    if (dom.monthlyFinanceTaxMeta) {
        dom.monthlyFinanceTaxMeta.textContent = `20% of Profit${suffix}`;
    }
    if (dom.monthlyFinanceOwedMeta) {
        dom.monthlyFinanceOwedMeta.textContent = `Overdue unpaid invoices${suffix}`;
    }
}

function renderMonthlyFinanceMonths() {
    if (!dom.monthlyFinanceMonths) return;

    dom.monthlyFinanceMonths.innerHTML = '';

    const options = getMonthlyFinanceOptions();
    if (!options.length) {
        const emptyState = document.createElement('div');
        emptyState.className = 'monthly-finance-empty';
        emptyState.textContent = 'No monthly data yet.';
        dom.monthlyFinanceMonths.appendChild(emptyState);
        return;
    }

    options.forEach((month) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'monthly-finance-month';
        button.dataset.monthStart = month.month_start;
        button.textContent = month.label || formatMonth(month.month_start);
        if (month.month_start === state.monthlyFinanceSelectedMonth) {
            button.classList.add('active');
        }
        dom.monthlyFinanceMonths.appendChild(button);
    });
}

const FINANCE_METRIC_LABELS = {
    revenue: 'Revenue',
    costs: 'Costs',
    profit: 'Profit',
    tax: 'Tax',
    owed: 'Owed',
};

function getFinanceRange() {
    const from = dom.financeRangeFrom?.value;
    const to = dom.financeRangeTo?.value;
    if (!from || !to) {
        setFormStatus(dom.financeRangeStatus, 'Choose a from and to date.', true);
        return null;
    }
    if (from > to) {
        setFormStatus(dom.financeRangeStatus, 'The from date must be on or before the to date.', true);
        return null;
    }
    return { from, to };
}

function renderFinanceRangeEmpty(table, rowClass, columns, message) {
    if (!table) return;
    resetTable(table);
    table.insertAdjacentHTML('beforeend', `<div class="table-row table-empty ${rowClass}"><span>${escapeHtml(message)}</span>${'<span></span>'.repeat(columns - 1)}</div>`);
}

async function loadFinanceRange() {
    if (state.role !== 'admin' || !dom.financeRangeMonths) return;
    const range = getFinanceRange();
    if (!range) return;
    state.financeRange = range;
    setFormStatus(dom.financeRangeStatus, 'Loading figures...');
    setFinanceExportButtons({ disabled: true });

    try {
        const response = await api.get(`/api/admin/stats/finance-range?${new URLSearchParams(range)}`);
        state.financeRangeReport = response?.data ?? null;
        setFormStatus(dom.financeRangeStatus, `Showing ${formatUkDate(range.from)} to ${formatUkDate(range.to)}.`);
        renderFinanceRange();
        setFinanceExportButtons({ disabled: false });
    } catch (error) {
        state.financeRangeReport = null;
        setFormStatus(dom.financeRangeStatus, getErrorMessage(error, 'Unable to load figures for those dates.'), true);
        renderFinanceRangeEmpty(dom.financeRangeMonths, 'finance-range-months', 3, 'Unable to load figures.');
        renderFinanceRangeEmpty(dom.financeRangeItems, 'finance-range-items', 4, 'Unable to load transactions.');
    }
}

function financeRangeItems(report, metric) {
    const invoicesPaid = (report.invoices_paid || []).map((invoice) => ({
        date: invoice.date, item: invoice.invoice_number || `Invoice #${invoice.id}`,
        detail: `Invoice paid${invoice.customer ? ` · ${invoice.customer}` : ''}`, amount: Number(invoice.amount || 0), direction: 'in',
    }));
    const costs = (report.costs || []).map((cost) => ({
        date: cost.incurred_on, item: cost.description || 'Cost',
        detail: cost.entry_type === 'recurring' ? 'Recurring cost' : 'One-off cost', amount: Number(cost.amount || 0), direction: 'out',
    }));
    const owed = (report.invoices_owed || []).map((invoice) => ({
        date: invoice.date, item: invoice.invoice_number || `Invoice #${invoice.id}`,
        detail: `Overdue${invoice.customer ? ` · ${invoice.customer}` : ''}`, amount: Number(invoice.amount || 0), direction: 'owed',
    }));

    if (metric === 'revenue') return invoicesPaid;
    if (metric === 'costs') return costs;
    if (metric === 'owed') return owed;
    return [...invoicesPaid, ...costs].sort((a, b) => String(a.date).localeCompare(String(b.date)));
}

function renderFinanceRange() {
    const report = state.financeRangeReport;
    const metric = state.financeRangeMetric;
    const label = FINANCE_METRIC_LABELS[metric] || 'Profit';

    dom.financeRangeMetric?.querySelectorAll('input[name="finance-range-metric"]').forEach((input) => {
        input.checked = input.value === metric;
    });
    dom.financeRangeSummary?.querySelectorAll('[data-finance-metric]').forEach((tile) => {
        tile.classList.toggle('active', tile.dataset.financeMetric === metric);
    });
    if (!report) return;

    Object.keys(FINANCE_METRIC_LABELS).forEach((key) => {
        const element = document.getElementById(`finance-range-${key}`);
        if (element) {
            const value = Number(report.totals?.[key] ?? 0);
            element.textContent = formatCurrency(value);
            element.classList.toggle('is-negative', value < 0);
        }
    });

    if (dom.financeRangeMonthsTitle) dom.financeRangeMonthsTitle.textContent = `${label} month by month`;
    const months = report.months || [];
    if (!months.length) {
        renderFinanceRangeEmpty(dom.financeRangeMonths, 'finance-range-months', 3, 'No months in this range.');
    } else {
        const largest = Math.max(...months.map((month) => Math.abs(Number(month[metric] || 0))), 0);
        resetTable(dom.financeRangeMonths);
        months.forEach((month) => {
            const value = Number(month[metric] || 0);
            const width = largest > 0 ? Math.max(Math.round((Math.abs(value) / largest) * 100), value ? 2 : 0) : 0;
            const period = month.partial ? ` <small class="muted">(${escapeHtml(formatUkDate(month.from))} – ${escapeHtml(formatUkDate(month.to))})</small>` : '';
            const row = document.createElement('div');
            row.className = 'table-row finance-range-months';
            row.innerHTML = `
                <span>${escapeHtml(month.label)}${period}</span>
                <span class="${value < 0 ? 'is-negative' : ''}">${formatCurrency(value)}</span>
                <span class="finance-range-bar-cell"><span class="finance-range-bar${value < 0 ? ' is-negative' : ''}" style="width:${width}%"></span></span>
            `;
            dom.financeRangeMonths.appendChild(row);
        });
    }

    const items = financeRangeItems(report, metric);
    if (dom.financeRangeItemsTitle) {
        const titles = { revenue: 'Invoices paid', costs: 'Costs', profit: 'Money in and out', tax: 'Money in and out (tax is 20% of the profit)', owed: 'Overdue unpaid invoices' };
        dom.financeRangeItemsTitle.textContent = `${titles[metric] || 'Transactions'} (${items.length})`;
    }
    if (!items.length) {
        renderFinanceRangeEmpty(dom.financeRangeItems, 'finance-range-items', 4, 'Nothing in this range.');
        return;
    }
    resetTable(dom.financeRangeItems);
    const showSign = metric === 'profit' || metric === 'tax';
    items.forEach((entry) => {
        const sign = showSign ? (entry.direction === 'out' ? '−' : '+') : '';
        const row = document.createElement('div');
        row.className = 'table-row finance-range-items';
        row.innerHTML = `
            <span>${escapeHtml(formatUkDate(entry.date))}</span>
            <span>${escapeHtml(entry.item)}</span>
            <span>${escapeHtml(entry.detail)}</span>
            <span class="${showSign && entry.direction === 'out' ? 'is-negative' : ''}">${sign}${formatCurrency(entry.amount)}</span>
        `;
        dom.financeRangeItems.appendChild(row);
    });
}

function setFinanceRangeMetric(metric) {
    if (!FINANCE_METRIC_LABELS[metric]) return;
    state.financeRangeMetric = metric;
    renderFinanceRange();
}

function setFinanceExportButtons({ disabled, label }) {
    dom.financeRangeExportButtons?.forEach((button) => {
        button.disabled = disabled;
        if (label) button.textContent = label;
    });
}

async function exportFinanceRange() {
    const range = state.financeRange || getFinanceRange();
    if (!range) return;
    setFinanceExportButtons({ disabled: true, label: 'Exporting...' });
    try {
        const params = new URLSearchParams({ ...range, metric: state.financeRangeMetric });
        const response = await api.get(`/api/admin/stats/finance-range/export?${params}`, { responseType: 'blob' });
        const blobUrl = window.URL.createObjectURL(new Blob([response.data], { type: 'text/csv;charset=utf-8' }));
        const link = document.createElement('a');
        link.href = blobUrl;
        link.download = filenameFromDisposition(response.headers?.['content-disposition'])
            || `webstamp-finance-${state.financeRangeMetric}-${range.from}-to-${range.to}.csv`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.setTimeout(() => window.URL.revokeObjectURL(blobUrl), 1000);
    } catch (error) {
        setFormStatus(dom.financeRangeStatus, 'Unable to export figures.', true);
    } finally {
        setFinanceExportButtons({ disabled: false, label: 'Export spreadsheet' });
    }
}

function initFinanceRange() {
    if (!dom.financeRangeFrom || !dom.financeRangeTo) return;
    if (!dom.financeRangeFrom.value || !dom.financeRangeTo.value) {
        const [from, to] = costRangePreset('this-month');
        dom.financeRangeFrom.value = toIsoDate(from);
        dom.financeRangeTo.value = toIsoDate(to);
    }
    loadFinanceRange();
}

async function loadMonthlyFinance() {
    if (state.role !== 'admin' || !dom.monthlyFinanceMonths) return;

    dom.monthlyFinanceMonths.innerHTML = '<div class="monthly-finance-empty">Loading months...</div>';
    if (dom.monthlyFinanceSelectedMonth) {
        dom.monthlyFinanceSelectedMonth.textContent = 'Selected: Loading...';
    }
    if (dom.monthlyFinanceRevenue) dom.monthlyFinanceRevenue.textContent = '--';
    if (dom.monthlyFinanceCosts) dom.monthlyFinanceCosts.textContent = '--';
    if (dom.monthlyFinanceProfit) dom.monthlyFinanceProfit.textContent = '--';
    if (dom.monthlyFinanceTax) dom.monthlyFinanceTax.textContent = '--';
    if (dom.monthlyFinanceOwed) dom.monthlyFinanceOwed.textContent = '--';

    try {
        const response = await api.get('/api/admin/stats/monthly-finance');
        const months = Array.isArray(response?.data?.months) ? response.data.months : [];
        const apiSelectedMonth = String(response?.data?.selected_month || '');

        state.monthlyFinance = months;

        const options = getMonthlyFinanceOptions();
        const hasCurrentSelection = options.some(
            (item) => item.month_start === state.monthlyFinanceSelectedMonth
        );

        if (!hasCurrentSelection) {
            const hasApiSelection = options.some((item) => item.month_start === apiSelectedMonth);
            state.monthlyFinanceSelectedMonth = hasApiSelection
                ? apiSelectedMonth
                : (options[options.length - 1]?.month_start || null);
        }

        renderMonthlyFinanceMonths();
        renderMonthlyFinanceCards();
    } catch (error) {
        state.monthlyFinance = [];
        state.monthlyFinanceSelectedMonth = null;
        renderMonthlyFinanceMonths();
        resetMonthlyFinanceCards();
    }
}

function findSelectedMonthlyTasks() {
    const selected = state.monthlyTasks.find((item) => item.month_start === state.monthlyTasksSelectedMonth);
    return selected || state.monthlyTasks[state.monthlyTasks.length - 2] || state.monthlyTasks[state.monthlyTasks.length - 1] || null;
}

function renderMonthlyTaskCards() {
    const selected = findSelectedMonthlyTasks();
    if (!selected) {
        if (dom.monthlyTasksSelectedMonth) dom.monthlyTasksSelectedMonth.textContent = '--';
        if (dom.monthlyTasksCompleted) dom.monthlyTasksCompleted.textContent = '--';
        if (dom.monthlyTasksHours) dom.monthlyTasksHours.textContent = '--';
        if (dom.monthlyTasksTaskChange) dom.monthlyTasksTaskChange.textContent = '--';
        if (dom.monthlyTasksHourChange) dom.monthlyTasksHourChange.textContent = '--';
        return;
    }

    state.monthlyTasksSelectedMonth = selected.month_start;
    const isTotal = selected.month_start === 'total';
    if (dom.monthlyTasksSelectedMonth) {
        dom.monthlyTasksSelectedMonth.textContent = `Selected: ${selected.label}`;
    }
    if (dom.monthlyTasksCompleted) dom.monthlyTasksCompleted.textContent = String(selected.completed_tasks || 0);
    if (dom.monthlyTasksHours) dom.monthlyTasksHours.textContent = `${Number(selected.hours_total || 0).toFixed(2)}h`;
    if (dom.monthlyTasksTaskChange) {
        dom.monthlyTasksTaskChange.textContent = selected.tasks_change_percent === null || selected.tasks_change_percent === undefined
            ? '--'
            : `${Number(selected.tasks_change_percent).toFixed(1)}%`;
    }
    if (dom.monthlyTasksHourChange) {
        dom.monthlyTasksHourChange.textContent = selected.hours_change_percent === null || selected.hours_change_percent === undefined
            ? '--'
            : `${Number(selected.hours_change_percent).toFixed(1)}%`;
    }
    if (dom.monthlyTasksCardTaskChange) dom.monthlyTasksCardTaskChange.style.display = isTotal ? 'none' : '';
    if (dom.monthlyTasksCardHourChange) dom.monthlyTasksCardHourChange.style.display = isTotal ? 'none' : '';
}

function renderMonthlyTaskMonths() {
    if (!dom.monthlyTasksMonths) return;
    dom.monthlyTasksMonths.innerHTML = '';

    if (!state.monthlyTasks.length) {
        dom.monthlyTasksMonths.innerHTML = '<div class="monthly-finance-empty">No monthly task data yet.</div>';
        return;
    }

    state.monthlyTasks.forEach((month) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'monthly-finance-month';
        button.dataset.monthStart = month.month_start;
        button.textContent = month.label || formatMonth(month.month_start);
        if (month.month_start === state.monthlyTasksSelectedMonth) {
            button.classList.add('active');
        }
        dom.monthlyTasksMonths.appendChild(button);
    });
}

async function loadMonthlyTasks() {
    if (!dom.monthlyTasksMonths) return;
    dom.monthlyTasksMonths.innerHTML = '<div class="monthly-finance-empty">Loading months...</div>';

    try {
        const response = await api.get('/api/tasks/monthly');
        state.monthlyTasks = response?.data?.months ?? [];
        const selected = response?.data?.selected_month || state.monthlyTasks[state.monthlyTasks.length - 2]?.month_start || null;
        if (!state.monthlyTasksSelectedMonth) {
            state.monthlyTasksSelectedMonth = selected;
        }
        renderMonthlyTaskMonths();
        renderMonthlyTaskCards();
    } catch (error) {
        state.monthlyTasks = [];
        renderMonthlyTaskMonths();
        renderMonthlyTaskCards();
    }
}

async function loadStaffTracking() {
    if (!dom.staffTrackingTable || state.role !== 'admin') return;
    resetTable(dom.staffTrackingTable);
    const loading = document.createElement('div');
    loading.className = 'table-row table-empty staff-tracking';
    loading.innerHTML = '<span>Loading staff tracking...</span><span></span><span></span><span></span><span></span><span></span>';
    dom.staffTrackingTable.appendChild(loading);

    try {
        const response = await api.get('/api/admin/staff-task-summary');
        state.staffTracking = response?.data?.data ?? [];
        renderStaffTracking();
    } catch (error) {
        resetTable(dom.staffTrackingTable);
        const row = document.createElement('div');
        row.className = 'table-row table-empty staff-tracking';
        row.innerHTML = '<span>Unable to load staff tracking.</span><span></span><span></span><span></span><span></span><span></span>';
        dom.staffTrackingTable.appendChild(row);
    }
}

function renderStaffTracking() {
    if (!dom.staffTrackingTable) return;
    resetTable(dom.staffTrackingTable);

    if (!state.staffTracking.length) {
        const row = document.createElement('div');
        row.className = 'table-row table-empty staff-tracking';
        row.innerHTML = '<span>No staff users yet.</span><span></span><span></span><span></span><span></span><span></span>';
        dom.staffTrackingTable.appendChild(row);
        return;
    }

    state.staffTracking.forEach((staff) => {
        const row = document.createElement('div');
        row.className = 'table-row staff-tracking';
        row.innerHTML = `
            <span>${staff.name ? escapeHtml(staff.name) : formatEmailLink(staff.email, '')}</span>
            <span>${escapeHtml(String(staff.pending_tasks || 0))}</span>
            <span>${escapeHtml(String(staff.completed_this_month || 0))}</span>
            <span>${Number(staff.hours_this_month || 0).toFixed(2)}h</span>
            <span>${escapeHtml(String(staff.total_completed || 0))}</span>
            <span>${Number(staff.total_hours || 0).toFixed(2)}h</span>
        `;
        dom.staffTrackingTable.appendChild(row);
    });
}

async function loadPortalInvoices() {
    try {
        const perPage = 100;
        let page = 1;
        let lastPage = 1;
        const items = [];

        do {
            const query = buildQuery({ per_page: perPage, page });
            const response = await api.get(`/api/portal/invoices${query}`);
            const pageItems = response?.data?.data ?? [];
            items.push(...pageItems);
            const meta = response?.data?.meta || {};
            lastPage = meta.last_page ?? page;
            page += 1;
        } while (page <= lastPage);

        state.portalInvoices = items;
        renderPortalInvoices(items, 'No invoices available.');
    } catch (error) {
        renderPortalInvoices([], 'Unable to load invoices.');
    }
}

function renderPortalInvoices(invoices = [], emptyMessage = 'No invoices available.') {
    if (!invoiceTables.portal) return;
    resetTable(invoiceTables.portal);

    if (!invoices.length) {
        const emptyRow = document.createElement('div');
        emptyRow.className = 'table-row table-empty portal-invoices';
        emptyRow.innerHTML = `<span>${emptyMessage}</span><span></span><span></span><span></span><span></span>`;
        invoiceTables.portal.appendChild(emptyRow);
        return;
    }

    invoices.forEach((invoice) => {
        const row = document.createElement('div');
        row.className = 'table-row portal-invoices';

        const isPaid = invoice.status === 'paid';
        const statusLabel = isPaid ? 'paid' : 'unpaid';
        const nextStatus = isPaid ? 'unpaid' : 'paid';
        const actionLabel = isPaid ? 'Mark unpaid' : 'Mark paid';
        const pillClass = isPaid ? 'pill success' : 'pill outline';

        row.innerHTML = `
            <span>#${escapeHtml(invoice.invoice_number)}</span>
            <span class="${pillClass}">${escapeHtml(statusLabel)}</span>
            <span>${formatCurrency(Number(invoice.total))}</span>
            <span>${formatDate(invoice.due_date)}</span>
            <div class="row-actions">
                <button type="button" class="btn btn-outline btn-small" data-action="portal-toggle-payment" data-id="${invoice.id}" data-next-status="${nextStatus}">${actionLabel}</button>
                <button type="button" class="btn btn-outline btn-small" data-action="portal-download-invoice" data-id="${invoice.id}">Download</button>
            </div>
        `;

        invoiceTables.portal.appendChild(row);
    });
}

function renderPortalJobs(jobs = []) {
    if (!dom.portalJobs) return;
    resetTable(dom.portalJobs);

    if (!jobs.length) {
        const emptyRow = document.createElement('div');
        emptyRow.className = 'table-row table-empty portal-jobs';
        emptyRow.innerHTML = '<span>No jobs yet.</span><span></span><span></span><span></span>';
        dom.portalJobs.appendChild(emptyRow);
        return;
    }

    jobs.forEach((job) => {
        const row = document.createElement('div');
        row.className = 'table-row portal-jobs';
        row.innerHTML = `
            <span>${escapeHtml(truncate(job.description, 56))}</span>
            <span>${formatCurrency(Number(job.cost))}</span>
            <span>${escapeHtml(job.status)}</span>
            <span>${formatDate(job.completed_at)}</span>
        `;
        dom.portalJobs.appendChild(row);
    });
}

async function loadPortalJobs() {
    try {
        const response = await api.get('/api/portal/jobs?per_page=100');
        const items = response?.data?.data ?? [];
        state.portalJobs = items;
        renderPortalJobs(items);
    } catch (error) {
        renderPortalJobs([]);
        if (dom.portalJobs) {
            resetTable(dom.portalJobs);
            const emptyRow = document.createElement('div');
            emptyRow.className = 'table-row table-empty portal-jobs';
            emptyRow.innerHTML = '<span>Unable to load jobs.</span><span></span><span></span><span></span>';
            dom.portalJobs.appendChild(emptyRow);
        }
    }
}

function renderPortalSubscriptions(subscriptions = []) {
    if (!dom.portalSubscriptions) return;
    resetTable(dom.portalSubscriptions);

    if (!subscriptions.length) {
        const emptyRow = document.createElement('div');
        emptyRow.className = 'table-row table-empty portal-subscriptions';
        emptyRow.innerHTML = '<span>No subscriptions yet.</span><span></span><span></span><span></span>';
        dom.portalSubscriptions.appendChild(emptyRow);
        return;
    }

    subscriptions.forEach((subscription) => {
        const row = document.createElement('div');
        row.className = 'table-row portal-subscriptions';
        row.innerHTML = `
            <span>${escapeHtml(truncate(subscription.description, 42))}</span>
            <span>${formatCurrency(Number(subscription.monthly_cost))}</span>
            <span>${escapeHtml(subscription.status)}</span>
            <span>${formatDate(subscription.next_invoice_date)}</span>
        `;
        dom.portalSubscriptions.appendChild(row);
    });
}

async function loadPortalSubscriptions() {
    try {
        const response = await api.get('/api/portal/subscriptions?status=all&per_page=100');
        const items = response?.data?.data ?? [];
        state.portalSubscriptions = items;
        renderPortalSubscriptions(items);
    } catch (error) {
        renderPortalSubscriptions([]);
        if (dom.portalSubscriptions) {
            resetTable(dom.portalSubscriptions);
            const emptyRow = document.createElement('div');
            emptyRow.className = 'table-row table-empty portal-subscriptions';
            emptyRow.innerHTML = '<span>Unable to load subscriptions.</span><span></span><span></span><span></span>';
            dom.portalSubscriptions.appendChild(emptyRow);
        }
    }
}

async function loadPortalWebsites() {
    if (!dom.portalWebsites && !dom.portalWebsitesDetail) return;
    const requestSequence = ++portalWebsiteLoadSequence;
    if (dom.portalWebsites) dom.portalWebsites.innerHTML = '';
    if (dom.portalWebsitesDetail) dom.portalWebsitesDetail.innerHTML = '';

    try {
        const response = await api.get('/api/portal/websites?per_page=20');
        if (requestSequence !== portalWebsiteLoadSequence) return;
        const websites = response?.data?.data ?? [];
        const uniqueWebsites = [];
        const seenWebsites = new Set();

        websites.forEach((website) => {
            const id = Number(website?.id);
            const address = String(website?.domain || website?.public_url || website?.login_url || '').trim().toLowerCase().replace(/\/$/, '');
            const identity = address || `id:${id}`;
            if (!id || seenWebsites.has(identity)) {
                return;
            }
            seenWebsites.add(identity);
            uniqueWebsites.push(website);
        });

        if (!uniqueWebsites.length) {
            const emptyCard = document.createElement('div');
            emptyCard.className = 'site-card';
            emptyCard.innerHTML = `
                <div>
                    <div class="site-name">No websites yet</div>
                    <div class="site-url">Ask support to add one.</div>
                </div>
            `;
            dom.portalWebsites.appendChild(emptyCard);
            if (dom.portalWebsitesDetail) dom.portalWebsitesDetail.appendChild(emptyCard.cloneNode(true));
            return;
        }

        uniqueWebsites.forEach((website) => {
            const card = document.createElement('div');
            card.className = 'site-card';
            card.innerHTML = `
                <div>
                    <div class="site-name">${escapeHtml(website.name)} <span class="setup-pill ${website.environment === 'development' ? 'setup-pill-warning' : 'setup-pill-success'}">${website.environment === 'development' ? 'DEVELOPMENT' : 'LIVE'}</span></div>
                    <div class="site-url">${escapeHtml(website.public_url || website.domain || '')}</div>
                </div>
                <a class="btn btn-primary btn-small" href="${escapeHtml(website.public_url)}" target="_blank" rel="noopener">Visit website</a>
            `;
            dom.portalWebsites.appendChild(card);
            if (dom.portalWebsitesDetail) {
                const detail = document.createElement('div');
                detail.className = 'site-card';
                detail.innerHTML = `<div><div class="site-name">${escapeHtml(website.name)} <span class="setup-pill ${website.environment === 'development' ? 'setup-pill-warning' : 'setup-pill-success'}">${website.environment === 'development' ? 'DEVELOPMENT' : 'LIVE'}</span></div><div class="site-url">${escapeHtml(website.domain || website.public_url || '')}</div><div class="card-subtitle">${escapeHtml(website.availability || 'Status temporarily unavailable')} · Uptime ${escapeHtml(website.uptime?.label || 'Monitoring pending')} · SSL ${escapeHtml(website.ssl?.label || 'Status temporarily unavailable')} · ${escapeHtml(website.maintenance?.label || 'Maintenance status unavailable')}</div></div><div class="form-actions"><button class="btn btn-primary btn-small" data-open-portal-website="${website.id}">View details</button><a class="btn btn-outline btn-small" href="${escapeHtml(website.public_url)}" target="_blank" rel="noopener">Visit website</a></div>`;
                dom.portalWebsitesDetail.appendChild(detail);
            }
        });
    } catch (error) {
        if (requestSequence !== portalWebsiteLoadSequence) return;
        const errorCard = document.createElement('div');
        errorCard.className = 'site-card';
        errorCard.innerHTML = `
            <div>
                <div class="site-name">Unable to load websites</div>
                <div class="site-url">Please try again later.</div>
            </div>
        `;
        if (dom.portalWebsites) dom.portalWebsites.appendChild(errorCard);
        if (dom.portalWebsitesDetail) dom.portalWebsitesDetail.appendChild(errorCard.cloneNode(true));
    }
}

function healthTile(label, value, note, tone) {
    return `<div class="health-tile ${tone || 'idle'}">
        <span class="health-tile-label">${escapeHtml(label)}</span>
        <span class="health-tile-value">${escapeHtml(String(value))}</span>
        <span class="health-tile-note">${escapeHtml(String(note || ''))}</span>
    </div>`;
}

function responseBand(ms) {
    if (ms == null) return 'Response time pending';
    if (ms < 800) return 'Loading quickly';
    if (ms < 2000) return 'Typical loading speed';
    return 'Slower than we would like';
}

/**
 * Shared colour-coded health tiles for both the staff Overview tab and the
 * customer portal. `availabilityLabel` is a plain string; everything else
 * takes the objects WebsiteStatusSnapshot / PortalWebsiteResource already
 * expose (ssl, maintenance, performance, uptimePercent).
 */
function buildHealthBand({ availabilityLabel, availabilityDetail, uptimePercent, ssl, maintenance, performance }) {
    const tiles = [];

    const availTone = availabilityLabel === 'Online' ? 'good' : availabilityLabel === 'Degraded' ? 'warn' : availabilityLabel === 'Offline' ? 'bad' : 'idle';
    const availNote = uptimePercent != null
        ? `${uptimePercent}% uptime over 30 days`
        : (availabilityDetail?.response_time_ms ? `${availabilityDetail.response_time_ms} ms response` : 'Monitoring in progress');
    tiles.push(healthTile('Availability', availabilityLabel || 'Checking…', availNote, availTone));

    if (ssl) {
        const days = ssl.days_remaining;
        const tone = ssl.label === 'Secure' ? 'good' : /attention/i.test(ssl.label || '') ? 'warn' : /problem/i.test(ssl.label || '') ? 'bad' : 'idle';
        tiles.push(healthTile('Security', ssl.label || 'Checking…', days != null ? `Certificate renews in ${days} days` : 'HTTPS certificate active', tone));
    }

    if (maintenance) {
        const updates = (maintenance.plugin_updates ?? 0) + (maintenance.theme_updates ?? 0);
        const tone = /attention/i.test(maintenance.label || '') ? 'bad' : /scheduled/i.test(maintenance.label || '') ? 'warn' : maintenance.label === 'Up to date' ? 'good' : 'idle';
        if (maintenance.platform === 'custom') {
            const customTone = maintenance.status === 'current' ? 'good' : maintenance.status === 'attention' ? 'bad' : maintenance.status === 'setup' ? 'warn' : 'idle';
            const customNote = maintenance.issue_count == null ? 'Waiting for site data' : `${maintenance.cms_version ? `Web Stamp CMS ${maintenance.cms_version} · ` : ''}${maintenance.issue_count} setup item${maintenance.issue_count === 1 ? '' : 's'} to fix`;
            tiles.push(healthTile('Website setup', maintenance.label || 'Checking…', customNote, customTone));
        } else {
            const note = maintenance.plugin_count == null ? 'Waiting for site data' : `${maintenance.plugin_count} plugins · ${updates} update${updates === 1 ? '' : 's'} pending`;
            tiles.push(healthTile('Maintenance', maintenance.label || 'Checking…', note, tone));
        }
    }

    if (performance) {
        if (performance.scoring_enabled) {
            tiles.push(healthTile('Performance', `${performance.score}/100`, performance.label, performance.score >= 70 ? 'good' : performance.score >= 50 ? 'warn' : 'bad'));
        } else if (performance.response_time_ms != null) {
            tiles.push(healthTile('Performance', `${performance.response_time_ms} ms`, responseBand(performance.response_time_ms), performance.response_time_ms < 800 ? 'good' : performance.response_time_ms < 2000 ? 'warn' : 'bad'));
        } else {
            tiles.push(healthTile('Performance', 'Pending', 'Speed monitoring starting', 'idle'));
        }
    }

    return tiles.join('');
}

function portalHealthBand(site) {
    return buildHealthBand({
        availabilityLabel: site.availability,
        availabilityDetail: site.availability_detail,
        uptimePercent: site.uptime_percent,
        ssl: site.ssl,
        maintenance: site.maintenance,
        performance: site.performance,
    });
}

function portalHeadline(site) {
    const word = { healthy: 'is looking healthy', attention: 'needs a little attention', critical: 'has an issue our team is on' }[site.status] || 'is being monitored';
    const checked = site.last_monitored_at ? ` · last checked ${formatDate(site.last_monitored_at)}` : '';
    const project = site.project_status && site.project_status !== 'Website online' ? ` · ${site.project_status}` : '';
    return `${escapeHtml(site.name || 'Your website')} ${escapeHtml(word)}${escapeHtml(project)}${escapeHtml(checked)}`;
}

function renderPortalWebsiteDetail(site) {
    if (dom.portalWebsiteDetailTitle) dom.portalWebsiteDetailTitle.textContent = site.name || 'Website';
    if (dom.portalWebsiteDetailDomain) dom.portalWebsiteDetailDomain.innerHTML = `${escapeHtml(site.domain || site.public_url || '')} <span class="setup-pill ${site.environment === 'development' ? 'setup-pill-warning' : 'setup-pill-success'}">${site.environment === 'development' ? 'DEVELOPMENT' : 'LIVE'}</span>`;
    if (dom.portalWebsiteVisit) dom.portalWebsiteVisit.href = site.public_url || site.login_url || '#';
    if (dom.portalWebsiteHeadline) dom.portalWebsiteHeadline.innerHTML = portalHeadline(site);
    if (dom.portalWebsiteHealth) dom.portalWebsiteHealth.innerHTML = portalHealthBand(site) || '<div class="table-empty">Monitoring is still starting up for this website.</div>';

    // "Good to know" holds only details that are not already in the health band.
    const extras = [];
    if (site.backups && site.backups.label !== 'Information unavailable') {
        extras.push(['Backups', site.backups.label, site.backups.last_successful_at ? `Last backup ${formatDate(site.backups.last_successful_at)}` : '']);
    }
    if (site.hosting_usage && site.hosting_usage.disk_used_bytes != null) {
        const limit = site.hosting_usage.disk_limit_bytes;
        extras.push(['Hosting usage', `${formatBytes(site.hosting_usage.disk_used_bytes)}${limit ? ` of ${formatBytes(limit)}` : ''} used`, '']);
    }
    if (site.technical_details) {
        extras.push(['Technical details', `WordPress ${site.technical_details.wordpress_version || 'unknown'}`, `PHP ${site.technical_details.php_version || 'unknown'}`]);
    }
    if (dom.portalWebsiteExtrasCard) dom.portalWebsiteExtrasCard.hidden = extras.length === 0;
    if (dom.portalWebsiteDetailCare) {
        dom.portalWebsiteDetailCare.innerHTML = extras.map(([label, value, note]) => `<div><div class="card-label">${escapeHtml(label)}</div><div class="site-name">${escapeHtml(String(value))}</div><div class="site-url">${escapeHtml(String(note || ''))}</div></div>`).join('');
    }

    renderPortalWebsiteAnalytics(site);
}

async function loadPortalWebsiteDetail(websiteId) {
    try {
        const response = await api.get(`/api/portal/websites/${websiteId}`);
        const site = response?.data?.data || response?.data;
        state.currentPortalWebsite = site;
        renderPortalWebsiteDetail(site);
    } catch (error) {
        showToast(error?.response?.status === 404 ? 'Website not found.' : 'Unable to load website details.', true);
        setActiveView('portal-websites');
    }
}

async function loadManagedWebsites() {
    if (!dom.websitesList) return;
    const params = new URLSearchParams({ per_page: '100' });
    params.set('connection', state.showingUnlinkedWebsites ? 'setup' : 'all');
    if (dom.websitesSearch?.value) params.set('search', dom.websitesSearch.value);
    if (dom.websitesStatus?.value) params.set('status', dom.websitesStatus.value);
    dom.websitesList.innerHTML = '<div class="site-card"><div><div class="site-name">Loading websites…</div></div></div>';
    try {
        const [sitesResponse, summaryResponse] = await Promise.all([api.get(`/api/websites?${params}`), api.get('/api/websites/summary')]);
        const websites = sitesResponse?.data?.data || [];
        state.managedWebsites = websites;
        const summary = summaryResponse?.data?.data || {};
        if (dom.websiteSummary) dom.websiteSummary.innerHTML = [['Websites', summary.total], ['Krystal hosting', summary.hosting_connected], ['Monitoring', summary.monitoring_connected], ['Setup required', summary.setup_required]].map(([label, value]) => `<div class="stat-card"><span>${label}</span><strong>${value ?? 0}</strong></div>`).join('');
        dom.websitesList.innerHTML = websites.length ? '' : `<div class="site-card"><div><div class="site-name">${state.showingUnlinkedWebsites ? 'Everything is set up.' : 'No websites match these filters.'}</div><div class="site-url">${state.showingUnlinkedWebsites ? 'There are no websites waiting for hosting or monitoring setup.' : 'Import from Krystal or add a website manually.'}</div></div></div>`;
        websites.forEach((site) => {
            const card = document.createElement('div'); card.className = 'site-card';
            const isKrystalHosted = Boolean(site.hosting_connected);
            const hostingState = site.hosting_account?.provider_missing
                ? '<span class="setup-pill setup-pill-danger">Missing from Krystal</span>'
                : isKrystalHosted
                ? '<span class="setup-pill setup-pill-success"><span class="connection-dot connected"></span>Krystal hosting</span>'
                : site.hosting_setup_dismissed
                ? '<span class="setup-pill">Hosting managed manually</span>'
                : (site.hosting_enabled ? '<span class="setup-pill setup-pill-warning">Hosting setup needed</span>' : '<span class="setup-pill">External hosting</span>');
            const usesAgent = site.uses_site_agent ?? site.wordpress_enabled;
            const isCustom = site.platform === 'custom';
            const monitoringState = usesAgent
                ? (site.agent_linked
                    ? `<span class="setup-pill ${site.agent_connected ? 'setup-pill-success' : 'setup-pill-danger'}"><span class="connection-dot ${site.agent_connected ? 'connected' : 'disconnected'}"></span>${site.agent_connected ? 'Monitoring connected' : 'Monitoring offline'}</span>`
                    : '<span class="setup-pill setup-pill-warning">Monitoring not connected</span>')
                : '<span class="setup-pill">Monitoring not required</span>';
            // Offered before the first connection, and again whenever a linked site has stopped reporting
            const tokenAction = !site.agent_connected && usesAgent && state.role === 'admin' ? `<button class="btn btn-outline btn-small" data-get-agent-token="${site.id}" data-site-name="${escapeHtml(site.name)}" data-site-platform="${escapeHtml(site.platform || '')}">${site.agent_linked ? 'Reconnect monitoring' : (isCustom ? 'Connect monitoring' : 'Install monitoring')}</button>` : '';
            const monitoringAction = usesAgent && state.role === 'admin' ? `<button class="btn btn-outline btn-small" data-check-website="${site.id}">${site.agent_connected ? 'Check monitoring' : 'Check connection'}</button>` : '';
            const cpanelAction = isKrystalHosted && state.role === 'admin' ? `<button class="btn btn-outline btn-small" data-open-website-cpanel="${site.hosting_account_id}">Open cPanel</button>` : '';
            const editAction = state.role === 'admin' ? `<button class="btn btn-outline btn-small" data-edit-website="${site.id}">Edit</button>` : '';
            const environmentBadge = `<span class="setup-pill ${site.environment === 'development' ? 'setup-pill-warning' : 'setup-pill-success'}">${site.environment === 'development' ? 'DEVELOPMENT' : 'LIVE'}</span>${isCustom ? ' <span class="setup-pill">Custom code</span>' : ''}`;
            card.innerHTML = `<div><div class="site-name">${escapeHtml(site.name)} ${environmentBadge}</div><div class="site-url">${escapeHtml(site.current_domain || site.domain || site.login_url)} · ${escapeHtml(site.customer?.name || 'No customer')}</div><div class="website-connection-states">${hostingState}${monitoringState}</div></div><div class="site-actions">${tokenAction}${monitoringAction}${cpanelAction}${editAction}<button class="btn btn-primary btn-small" data-open-website="${site.id}">View details</button><a class="btn btn-ghost btn-small" href="${escapeHtml(site.login_url)}" target="_blank" rel="noopener">Visit site</a></div>`;
            dom.websitesList.appendChild(card);
        });
        if (dom.websitesUnlinkedToggle) dom.websitesUnlinkedToggle.textContent = state.showingUnlinkedWebsites ? 'Show all websites' : `Setup required (${summary.setup_required ?? 0})`;
        if (dom.websitesListSubtitle) dom.websitesListSubtitle.textContent = state.showingUnlinkedWebsites ? 'Only websites that still need hosting or WordPress monitoring setup.' : 'Every website, with hosting and monitoring shown separately.';
        if (dom.managedWebsiteCustomer) {
            const current = dom.managedWebsiteCustomer.value;
            dom.managedWebsiteCustomer.innerHTML = '<option value="">Select customer</option>' + (state.customers || []).map((customer) => `<option value="${customer.id}">${escapeHtml(customer.name)}</option>`).join('');
            dom.managedWebsiteCustomer.value = current;
        }
    } catch (error) { dom.websitesList.innerHTML = '<div class="site-card"><div><div class="site-name">Unable to load websites.</div></div></div>'; }
}

function closeWebsiteEditModal() {
    if (dom.websiteEditModal) dom.websiteEditModal.hidden = true;
    dom.websiteEditForm?.reset();
    setFormStatus(dom.websiteEditStatus, '');
}

function openWebsiteEditModal(websiteId) {
    const viewing = state.view === 'website-detail' && Number(state.currentWebsite?.id) === Number(websiteId) && state.currentWebsite.name ? state.currentWebsite : null;
    const website = viewing || state.managedWebsites.find((item) => Number(item.id) === Number(websiteId));
    if (!website || !dom.websiteEditForm || !dom.websiteEditModal) return;
    const customers = [...((state.customerOptions.length ? state.customerOptions : state.customers) || [])];
    // Opened straight from a link, the customer list may not be loaded yet: always keep the current customer selectable.
    if (website.customer?.id && !customers.some((customer) => Number(customer.id) === Number(website.customer.id))) customers.unshift(website.customer);
    const form = dom.websiteEditForm;
    form.elements.customer_id.innerHTML = '<option value="">Select customer</option>' + customers.map((customer) => `<option value="${customer.id}">${escapeHtml(customer.name)}</option>`).join('');
    form.elements.id.value = website.id;
    form.elements.customer_id.value = String(website.customer_id || '');
    form.elements.name.value = website.name || '';
    form.elements.domain.value = website.domain || '';
    form.elements.login_url.value = website.login_url || '';
    form.elements.environment.value = website.environment || 'production';
    form.elements.platform.value = website.platform || '';
    form.elements.management_enabled.checked = Boolean(website.management_enabled);
    form.elements.hosting_enabled.checked = Boolean(website.hosting_enabled);
    form.elements.hosting_setup_dismissed.checked = Boolean(website.hosting_setup_dismissed);
    form.elements.google_analytics_property_id.value = website.google_analytics_property_id || '';
    form.elements.google_analytics_dashboard_url.value = website.google_analytics_dashboard_url || '';
    form.elements.notes.value = website.notes || '';
    setFormStatus(dom.websiteEditStatus, { wordpress: 'Monitoring connects through the WebStamp WordPress plugin.', custom: 'Monitoring connects to the Web Stamp CMS status endpoint (/ws-agent).' }[website.platform] || 'Choose WordPress or Custom code to make monitoring setup available.');
    dom.websiteEditModal.hidden = false;
}

async function handleWebsiteEditSubmit(event) {
    event.preventDefault();
    if (!dom.websiteEditForm) return;
    const form = dom.websiteEditForm;
    const data = new FormData(form);
    const enteredDomain = String(data.get('domain') || '').trim();
    let domain;
    try {
        const parsed = new URL(/^https?:\/\//i.test(enteredDomain) ? enteredDomain : `https://${enteredDomain}`);
        if (!parsed.hostname) throw new Error();
        domain = parsed.hostname.toLowerCase().replace(/^www\./, '');
    } catch (error) {
        setFormStatus(dom.websiteEditStatus, 'Enter a valid domain, for example example.co.uk.', true);
        return;
    }
    const submit = form.querySelector('button[type="submit"]');
    if (submit) submit.disabled = true;
    setFormStatus(dom.websiteEditStatus, 'Saving…');
    try {
        await api.put(`/api/websites/${form.elements.id.value}`, {
            customer_id: Number(data.get('customer_id')),
            name: String(data.get('name') || '').trim(),
            domain,
            login_url: String(data.get('login_url') || '').trim(),
            environment: String(data.get('environment') || 'production'),
            platform: String(data.get('platform') || '') || null,
            management_enabled: form.elements.management_enabled.checked,
            hosting_enabled: form.elements.hosting_enabled.checked,
            hosting_setup_dismissed: form.elements.hosting_setup_dismissed.checked,
            google_analytics_property_id: String(data.get('google_analytics_property_id') || '').trim() || null,
            google_analytics_dashboard_url: String(data.get('google_analytics_dashboard_url') || '').trim() || null,
            notes: String(data.get('notes') || '').trim() || null,
        });
        const savedId = form.elements.id.value;
        closeWebsiteEditModal();
        if (state.view === 'website-detail') await loadWebsiteDetail(savedId);
        else await loadManagedWebsites();
        showToast('Website details updated.');
    } catch (error) {
        setFormStatus(dom.websiteEditStatus, getErrorMessage(error, 'Unable to update the website.'), true);
    } finally {
        if (submit) submit.disabled = false;
    }
}

function populateHostingPackageOptions() {
    if (!dom.managedWebsitePackage) return;
    const server = state.hostingOptions.servers.find((item) => Number(item.id) === Number(dom.managedWebsiteServer?.value));
    dom.managedWebsitePackage.innerHTML = '<option value="">Select package</option>' + (server?.packages || []).map((item) => `<option value="${item.id}">${escapeHtml(item.name)}</option>`).join('');
}

async function loadHostingOptions() {
    if (state.role !== 'admin') return;
    try {
        const optionsResponse = await api.get('/api/website-provisioning/options');
        state.hostingOptions = optionsResponse?.data?.data || state.hostingOptions;
        const servers = state.hostingOptions.servers || [];
        if (dom.managedWebsiteServer) dom.managedWebsiteServer.innerHTML = '<option value="">No hosting provisioning</option>' + servers.map((item) => `<option value="${item.id}">${escapeHtml(item.name)}</option>`).join('');
        if (dom.managedWebsiteProfile) dom.managedWebsiteProfile.innerHTML = '<option value="">No profile</option>' + (state.hostingOptions.profiles || []).map((item) => `<option value="${item.id}">${escapeHtml(item.name)}</option>`).join('');
        const server = servers[0];
        if (server && dom.hostingServerForm) { dom.hostingServerForm.elements.id.value = server.id; dom.hostingServerForm.elements.name.value = server.name || 'Krystal Trinity'; dom.hostingServerForm.elements.hostname.value = server.hostname || ''; dom.hostingServerForm.elements.username.value = server.credential_username || ''; dom.hostingServerForm.elements.ssh_host_fingerprint.value = server.ssh_host_fingerprint || ''; dom.hostingServerForm.elements.development_base_domain.value = server.development_base_domain || 'dev.web-stamp.co.uk'; }
        if (dom.hostingServerStatus) dom.hostingServerStatus.textContent = server ? `Connected server: ${server.hostname || server.name}. The API token remains hidden.` : 'No Krystal connection has been saved yet.';
        if (dom.krystalConnectionSummary) {
            dom.krystalConnectionSummary.textContent = server?.has_token ? 'Krystal connected' : 'Connection required';
            dom.krystalConnectionSummary.classList.toggle('connected', Boolean(server?.has_token));
        }
        populateHostingPackageOptions();
    } catch (error) { if(dom.hostingServerStatus)setFormStatus(dom.hostingServerStatus,getErrorMessage(error,'Unable to load hosting settings.'),true); }
}

function renderKrystalImport(domains = [], warnings = []) {
    if (!dom.krystalImportList) return;
    state.krystalDomains = domains;
    const customers = state.customerOptions.length ? state.customerOptions : (state.customers || []);
    const customerOptions = customers.map((customer) => `<option value="${customer.id}">${escapeHtml(customer.name)}</option>`).join('');
    const pending = domains.filter((item) => item.state !== 'connected').length;
    if (dom.krystalImportSummary) {
        const warningText = warnings.length ? ` ${warnings.join(' ')}` : '';
        dom.krystalImportSummary.textContent = `${domains.length} domain${domains.length === 1 ? '' : 's'} found · ${pending} waiting to be connected.${warningText}`;
        dom.krystalImportSummary.classList.toggle('error', warnings.length > 0);
    }
    dom.krystalImportList.innerHTML = domains.length ? domains.map((item) => {
        const status = item.state === 'connected'
            ? '<span class="setup-pill setup-pill-success">Connected</span>'
            : (item.state === 'matched' ? '<span class="setup-pill setup-pill-info">CRM match found</span>' : '<span class="setup-pill setup-pill-warning">Choose customer</span>');
        const customer = item.state === 'connected'
            ? `<div class="import-customer-name">${escapeHtml(item.customer_name || 'Customer assigned')}</div>`
            : `<label class="field import-customer"><span>Customer</span><select data-import-customer="${item.hosting_account_id}:${escapeHtml(item.domain)}"><option value="">Select customer</option>${customerOptions}</select></label>`;
        const action = item.state === 'connected'
            ? `<button class="btn btn-outline btn-small" data-open-cpanel="${item.hosting_account_id}">Open cPanel</button><button class="btn btn-primary btn-small" data-open-website="${item.website_id}">View website</button>`
            : `<button class="btn btn-primary btn-small" data-import-krystal-domain="${escapeHtml(item.domain)}" data-import-hosting-account="${item.hosting_account_id}">${item.state === 'matched' ? 'Connect match' : 'Connect website'}</button>`;
        return `<div class="krystal-domain-row"><div class="krystal-domain-main"><div class="site-name">${escapeHtml(item.domain)}</div><div class="site-url">${escapeHtml(item.domain_type === 'primary' ? 'Primary domain' : 'Addon domain')} · cPanel ${escapeHtml(item.cpanel_username)} · ${escapeHtml(item.package_name || 'No package')}</div></div>${status}${customer}<div class="site-actions">${action}</div></div>`;
    }).join('') : '<div class="table-empty">No primary or addon domains were found in this Krystal account.</div>';

    domains.forEach((item) => {
        const select = [...dom.krystalImportList.querySelectorAll('[data-import-customer]')]
            .find((element) => element.dataset.importCustomer === `${item.hosting_account_id}:${item.domain}`);
        if (select && item.customer_id) select.value = String(item.customer_id);
    });
}

async function scanKrystalWebsites() {
    const server = state.hostingOptions.servers?.[0];
    if (!server) {
        if (dom.krystalImportPanel) dom.krystalImportPanel.hidden = false;
        if (dom.krystalImportSummary) setFormStatus(dom.krystalImportSummary, 'Open Krystal connection settings and save your connection first.', true);
        return;
    }
    if (dom.krystalImportPanel) dom.krystalImportPanel.hidden = false;
    if (dom.hostingSync) dom.hostingSync.disabled = true;
    if (dom.krystalImportList) dom.krystalImportList.innerHTML = '<div class="table-empty">Scanning Krystal for primary and addon domains…</div>';
    try {
        const response = await api.post(`/api/hosting-servers/${server.id}/discover-websites`);
        const result = response?.data?.data || {};
        renderKrystalImport(result.domains || [], result.warnings || []);
        await loadManagedWebsites();
    } catch (error) {
        if (dom.krystalImportList) dom.krystalImportList.innerHTML = `<div class="table-empty error">${escapeHtml(getErrorMessage(error, 'Unable to scan Krystal websites.'))}</div>`;
    } finally {
        if (dom.hostingSync) dom.hostingSync.disabled = false;
    }
}

function openWebsiteDetail(websiteId, returnView = 'websites') {
    state.currentWebsite = { id: Number(websiteId) };
    state.websiteDetailReturnView = returnView;
    document.querySelector('[data-website-tab="overview"]')?.click();
    setActiveView('website-detail');
}

/* ---------- Website overview (staff) ---------- */

function websiteDate(value, withTime = false) {
    const date = value ? new Date(value) : null;
    if (!date || Number.isNaN(date.getTime())) return '';
    return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', ...(withTime ? {} : { year: 'numeric' }) })
        + (withTime ? `, ${date.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}` : '');
}

/** "Today, 03:00", "12 Dec, 14:10", or "12 Dec 2025" for anything in another year. */
function websiteDateTime(value) {
    const date = value ? new Date(value) : null;
    if (!date || Number.isNaN(date.getTime())) return '';
    const now = new Date();
    if (date.toDateString() === now.toDateString()) return `Today, ${date.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}`;
    return websiteDate(value, date.getFullYear() === now.getFullYear());
}

function websiteTimeAgo(value) {
    const minutes = Math.max(0, Math.round((Date.now() - new Date(value).getTime()) / 60000));
    const plural = (count, unit) => `${count} ${unit}${count === 1 ? '' : 's'} ago`;
    if (minutes < 1) return 'just now';
    if (minutes < 60) return plural(minutes, 'minute');
    if (minutes < 1440) return plural(Math.round(minutes / 60), 'hour');
    return plural(Math.round(minutes / 1440), 'day');
}

function websiteLinks(site) {
    const domain = site.current_domain || site.domain;
    const home = domain ? `https://${domain}` : site.login_url;
    const admin = !domain ? null : site.platform === 'custom' ? `${home}/ws-admin/` : site.platform === 'wordpress' ? `${home}/wp-admin/` : null;
    return { domain: domain || site.login_url || '', home, admin };
}

/* Plain-English wording for the setup checks a Web Stamp CMS site reports, and where each one is fixed in its admin. */
const WEBSITE_SETUP_ISSUES = {
    search_discouraged: ['Hidden from Google', 'Turn off “Discourage search engines” in General settings.', '#/settings'],
    analytics_missing: ['Google Analytics isn’t set up', 'Visits aren’t being recorded. Add the Analytics ID.', '#/analytics'],
    quote_email_missing: ['Quote email isn’t set', 'No business email address is set. Add it in General settings.', '#/settings'],
    smtp_missing: ['SMTP2GO not connected', 'Form emails send from the server and may land in spam. Add the SMTP2GO key to send them reliably.', '#/email'],
    email_failures: ['Form emails failed to send', null, '#/messages'],
    privacy_missing: ['No privacy policy', 'Publish a privacy policy so it’s linked in the footer.', '#/posts'],
    admin_not_set_up: ['Site admin isn’t set up', 'Create the admin login for this website.', ''],
};

/** Everything that needs someone to act, most serious first. Each item: { level, title, detail, action }. */
function websiteAttentionItems(site) {
    const snapshot = site.customer_snapshot || {};
    const cms = snapshot.site || {};
    const maintenance = snapshot.maintenance || {};
    const hosting = site.hosting_account || {};
    const links = websiteLinks(site);
    const items = [];
    const covered = new Set();
    const add = (level, title, detail, action = null) => items.push({ level, title, detail, action });
    const isAdmin = state.role === 'admin';
    const hostingAction = isAdmin && site.hosting_connected && hosting.id ? { cpanel: hosting.id } : { tab: 'hosting' };
    const editAction = isAdmin ? { edit: true } : null;

    const availability = snapshot.availability || {};
    if (availability.status === 'offline') { covered.add('website_offline'); add('critical', 'Website is offline', 'Repeated checks couldn’t reach it. Check the hosting account and DNS.', hostingAction); }
    else if (availability.status === 'degraded') add('warning', 'Website is returning an error', `The homepage answered with HTTP ${availability.http_status ?? 'error'}.`, hostingAction);
    else if (availability.stale && availability.checked_at) add('warning', 'Monitoring is out of date', `The last check was ${websiteTimeAgo(availability.checked_at)}. Use Check now to refresh it.`);

    const ssl = snapshot.ssl || {};
    if (['invalid', 'expired'].includes(ssl.status)) { covered.add('ssl_problem'); add('critical', ssl.status === 'expired' ? 'SSL certificate has expired' : 'SSL certificate problem', 'Visitors may see a security warning. Run AutoSSL in cPanel.', hostingAction); }
    else if (ssl.status === 'expiring') add('warning', 'SSL certificate is expiring', ssl.days_remaining != null ? `${ssl.days_remaining} days left. Run AutoSSL in cPanel if it doesn’t renew.` : 'Run AutoSSL in cPanel if it doesn’t renew.', hostingAction);

    if (site.uses_site_agent && !site.agent_linked) add('warning', 'Monitoring isn’t connected', 'Connect it from the Websites page to see updates, setup and enquiries here.', { view: 'websites' });
    else if (site.uses_site_agent && !site.agent_connected) add('warning', 'The website isn’t reporting in', site.agent_last_seen_at ? `Last heard from ${websiteTimeAgo(site.agent_last_seen_at)}.` : 'It hasn’t answered the CRM yet.', { tab: 'wordpress' });

    (cms.issues || []).filter((issue) => issue.level !== 'info').forEach((issue) => {
        const [title, detail, hash] = WEBSITE_SETUP_ISSUES[issue.key] || [issue.message, null, ''];
        add(issue.level, title, detail || (title === issue.message ? '' : issue.message), links.admin ? { url: links.admin + hash } : null);
    });
    if (cms.connected) covered.add('site_setup_problem');
    if (site.environment === 'production' && cms.environment === 'staging') add('critical', 'Live site is in development mode', 'It’s hidden from Google and tracking is paused. Check its address, then reconnect monitoring.', editAction);

    const updates = [[maintenance.core_updates, 'WordPress core'], [maintenance.plugin_updates, 'plugin'], [maintenance.theme_updates, 'theme']].filter(([count]) => Number(count) > 0);
    if (updates.length) {
        add('warning', 'WordPress updates due', `${updates.map(([count, label]) => label === 'WordPress core' ? label : `${count} ${label}${Number(count) === 1 ? '' : 's'}`).join(', ')}.`, links.admin ? { url: `${links.admin}update-core.php` } : null);
    }
    if (site.platform === 'wordpress' && maintenance.checked_at && !maintenance.stale) covered.add('updates_available');
    if (['failed', 'overdue'].includes(snapshot.backups?.status)) add('warning', `Backup ${snapshot.backups.status}`, snapshot.backups.last_successful_at ? `Last successful backup: ${websiteDateTime(snapshot.backups.last_successful_at)}.` : 'No successful backup is recorded.', hostingAction);

    if (hosting.provider_missing) add('critical', 'Hosting account is missing from Krystal', 'The linked cPanel account is no longer listed.', { tab: 'hosting' });
    else if (site.hosting_enabled && !site.hosting_connected && !site.hosting_setup_dismissed) add('warning', 'Hosting isn’t verified', 'The CRM can’t match this website to a Krystal account.', editAction || { tab: 'hosting' });
    [['Disk', hosting.disk_used_bytes, hosting.disk_limit_bytes], ['Bandwidth', hosting.bandwidth_used_bytes, hosting.bandwidth_limit_bytes]].forEach(([label, used, limit]) => {
        if (Number(limit) > 0 && Number(used) / Number(limit) >= 0.9) add('warning', `${label} is nearly full`, `${formatBytes(used)} of ${formatBytes(limit)} used.`, { tab: 'hosting' });
    });
    if (['no_access', 'error'].includes(site.analytics?.status)) add('warning', 'Google Analytics isn’t syncing', site.analytics.last_error || 'The last sync failed.', { tab: 'settings' });

    (site.incidents || []).filter((incident) => !incident.resolved_at && !covered.has(incident.type)).forEach((incident) => add(incident.severity === 'critical' ? 'critical' : 'warning', incident.title, incident.message || '', { tab: 'issues' }));

    return items.sort((a, b) => (a.level === 'critical' ? 0 : 1) - (b.level === 'critical' ? 0 : 1));
}

function websiteFixButton(action) {
    if (!action) return '';
    if (action.url) return `<a class="btn btn-outline btn-small" href="${escapeHtml(action.url)}" target="_blank" rel="noopener">Fix</a>`;
    if (action.cpanel) return `<button class="btn btn-outline btn-small" type="button" data-overview-cpanel="${Number(action.cpanel)}">Fix</button>`;
    if (action.edit) return '<button class="btn btn-outline btn-small" type="button" data-overview-edit>Fix</button>';
    if (action.view) return `<button class="btn btn-outline btn-small" type="button" data-overview-view="${escapeHtml(action.view)}">Fix</button>`;
    return `<button class="btn btn-outline btn-small" type="button" data-overview-tab="${escapeHtml(action.tab)}">View</button>`;
}

/** CRM activity and incidents in one list, newest first. */
function websiteTimeline(site) {
    const activities = (site.activities || []).map((activity) => ({ title: activity.title, detail: activity.description, at: activity.performed_at, tone: activity.type === 'website_went_live' ? 'good' : 'info' }));
    const incidents = (site.incidents || []).flatMap((incident) => [
        { title: incident.title, detail: incident.message, at: incident.opened_at, tone: incident.severity === 'critical' ? 'bad' : 'warn' },
        ...(incident.resolved_at ? [{ title: `${incident.title}: resolved`, detail: '', at: incident.resolved_at, tone: 'good' }] : []),
    ]);
    return [...activities, ...incidents].filter((item) => item.at).sort((a, b) => new Date(b.at) - new Date(a.at));
}

function websiteTrendLine(daily) {
    const values = (daily || []).map((day) => Number(day.average_ms));
    if (values.length < 2) return '';
    const min = Math.min(...values); const range = Math.max(...values) - min;
    const points = values.map((value, index) => `${((index * 100) / (values.length - 1)).toFixed(1)},${(range ? 22 - ((value - min) / range) * 18 : 13).toFixed(1)}`).join(' ');
    return `<svg class="health-trend" viewBox="0 0 100 26" preserveAspectRatio="none" role="img" aria-label="Daily average response time, last 7 days: ${values.join(', ')} milliseconds"><polyline points="${points}"></polyline></svg>`;
}

function websiteHealthCard(site) {
    const snapshot = site.customer_snapshot || {};
    const { availability = {}, uptime = {}, ssl = {}, backups = {}, response_times: times = {} } = snapshot;
    const cms = snapshot.site || {};
    const isCustom = site.platform === 'custom';
    const average = times.average_ms_7d ?? availability.response_time_ms;
    const usesSevenDays = times.average_ms_7d != null;
    const tile = (label, value, note, tone, extra = '') => `<div class="health-tile ${tone}"><span class="health-tile-label">${escapeHtml(label)}</span><span class="health-tile-value">${escapeHtml(value)}</span><span class="health-tile-foot"><span class="health-tile-note">${escapeHtml(note)}</span>${extra}</span></div>`;
    const backupAt = isCustom ? cms.content?.last_backup_at : backups.last_successful_at;
    const backupTone = ['failed', 'overdue'].includes(backups.status) ? 'bad' : backupAt ? 'good' : 'idle';
    return `<div class="card website-health"><div class="card-title">Health</div><div class="health-band">${[
        tile('Availability', { online: 'Online', degraded: 'Error', offline: 'Offline' }[availability.status] || 'Not known', uptime.percent_30d != null ? `${uptime.percent_30d}% uptime over 30 days` : 'Uptime appears after a few checks', { online: 'good', degraded: 'warn', offline: 'bad' }[availability.status] || 'idle'),
        tile('Response time', average != null ? `${average} ms` : 'Pending', average == null ? 'Waiting for the first check' : usesSevenDays ? 'Average, last 7 days' : 'Latest check', average == null ? 'idle' : average < 800 ? 'good' : average < 2000 ? 'warn' : 'bad', websiteTrendLine(times.daily)),
        tile('SSL', { valid: 'Valid', expiring: 'Expiring', expired: 'Expired', invalid: 'Problem' }[ssl.status] || 'Not known', ssl.days_remaining != null ? (ssl.days_remaining < 0 ? 'Certificate expired' : `${ssl.days_remaining} days left`) : 'Waiting for a certificate check', { valid: 'good', expiring: 'warn', expired: 'bad', invalid: 'bad' }[ssl.status] || 'idle'),
        tile(isCustom ? 'Last content backup' : 'Last backup', backupAt ? websiteDateTime(backupAt) : 'None recorded', backupAt ? (isCustom ? 'Made by the website when content is saved' : backups.source ? `Source: ${backups.source}` : 'Reported by the website') : (isCustom ? 'Made the first time content is saved' : 'The website doesn’t report one'), backupTone),
    ].join('')}</div></div>`;
}

function websiteChecklistCard(site) {
    const cms = site.customer_snapshot?.site || {};
    const maintenance = site.customer_snapshot?.maintenance || {};
    const setup = cms.setup || {};
    let title; let groups;
    if (site.platform === 'custom') {
        title = 'Google and setup';
        groups = cms.connected ? [
            ['Google', [['Visible to Google', cms.indexable, 'hidden'], ['Search Console connected', setup.search_console, 'not connected'], ['Analytics tracking installed', setup.analytics_tracking, 'not set']]],
            ['Setup', [['Quote email', setup.quote_email, 'not set'], ['SMTP2GO', setup.smtp_email, 'not connected'], ['Privacy policy published', setup.privacy_policy, 'not published'], ['Admin login created', setup.admin_account, 'not created'], ['Content backed up', setup.backups, 'none yet']]],
        ] : [];
    } else if (site.platform === 'wordpress') {
        title = 'WordPress updates';
        const due = (count) => count == null ? null : Number(count) === 0;
        groups = maintenance.checked_at && !maintenance.stale ? [
            ['Updates', [['WordPress core', due(maintenance.core_updates), 'update due'], ['Plugins', due(maintenance.plugin_updates), `${maintenance.plugin_updates} to update`], ['Themes', due(maintenance.theme_updates), `${maintenance.theme_updates} to update`]]],
        ] : [];
    } else return '';

    const checks = groups.flatMap(([, rows]) => rows).filter(([, done]) => done != null);
    const done = checks.filter(([, ok]) => ok).length;
    const complete = done === checks.length;
    const body = checks.length
        ? `<div class="website-progress ${complete ? 'good' : 'warn'}" role="progressbar" aria-valuemin="0" aria-valuemax="${checks.length}" aria-valuenow="${done}" aria-label="${escapeHtml(title)}"><span style="width:${(done / checks.length) * 100}%"></span></div>${groups.map(([heading, rows]) => `<div class="website-eyebrow">${escapeHtml(heading)}</div><ul class="website-checks">${rows.filter(([, ok]) => ok != null).map(([label, ok, missing]) => `<li class="${ok ? 'good' : 'bad'}"><span class="website-check-icon" aria-hidden="true">${ok ? '✓' : '✕'}</span><span>${escapeHtml(label)}${ok ? '<span class="email-visually-hidden"> – done</span>' : ` <span class="website-muted">– ${escapeHtml(missing)}</span>`}</span></li>`).join('')}</ul>`).join('')}`
        : '<p class="website-empty">This appears once the website is connected and reporting in.</p>';
    return `<div class="card website-half"><div class="card-header"><div class="card-title">${escapeHtml(title)}</div>${checks.length ? `<span class="setup-pill ${complete ? 'setup-pill-success' : 'setup-pill-warning'}">${done} of ${checks.length} done</span>` : ''}</div>${body}</div>`;
}

function websiteHostingCard(site, fullWidth) {
    const snapshot = site.customer_snapshot || {};
    const cms = snapshot.site || {};
    const maintenance = snapshot.maintenance || {};
    const hosting = site.hosting_account || {};
    const facts = [
        ['Platform', { wordpress: 'WordPress', custom: 'Custom code', other: 'Other' }[site.platform] || 'Not set'],
        ['CMS', site.platform === 'custom' ? (cms.cms_version && `Web Stamp CMS ${cms.cms_version}`) : (maintenance.wordpress_version && `WordPress ${maintenance.wordpress_version}`)],
        ['PHP', maintenance.php_version || hosting.php_version],
        ['Published pages', cms.content?.published_pages],
        ['Last edit', websiteDate(cms.content?.last_edited_at)],
        ['Plugins', maintenance.plugin_count],
        ['Hosting', site.hosting_connected ? [site.hosting_server?.name || 'Krystal', hosting.package_name].filter(Boolean).join(' · ') : (site.hosting_enabled ? 'Krystal, not verified' : 'External')],
    ].filter(([, value]) => value != null && value !== '');
    const meter = (label, used, limit) => {
        if (used == null) return '';
        const percent = Number(limit) > 0 ? Math.min(100, (Number(used) / Number(limit)) * 100) : null;
        return `<div class="website-meter"><div class="website-row"><span>${label}</span><strong>${formatBytes(used)}${percent == null ? ' used' : ` of ${formatBytes(limit)}`}</strong></div>${percent == null ? '' : `<div class="website-progress ${percent >= 90 ? 'warn' : ''}"><span style="width:${percent.toFixed(1)}%"></span></div>`}</div>`;
    };
    const meters = meter('Disk', hosting.disk_used_bytes, hosting.disk_limit_bytes) + meter('Bandwidth this month', hosting.bandwidth_used_bytes, hosting.bandwidth_limit_bytes);
    return `<div class="card ${fullWidth ? 'website-full' : 'website-half'}"><div class="card-header"><div class="card-title">Website and hosting</div></div><dl class="website-facts">${facts.map(([label, value]) => `<div><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(String(value))}</dd></div>`).join('')}</dl>${meters ? `<div class="website-divided">${meters}</div>` : ''}</div>`;
}

function websiteEnquiriesCard(site) {
    const cms = site.customer_snapshot?.site || {};
    const isCustom = site.platform === 'custom';
    const leads = cms.leads;
    const failures = Number(leads?.email_failures_30_days || 0);
    const enquiries = !isCustom ? '' : leads ? `
        <div class="website-figures">${[['Last 7 days', leads.last_7_days], ['Last 30 days', leads.last_30_days], ['Unread', leads.unread]].map(([label, value]) => `<div><span>${label}</span><strong>${escapeHtml(String(value ?? '—'))}</strong></div>`).join('')}</div>
        <div class="website-divided"><div class="website-row"><span>Last enquiry</span><strong>${escapeHtml(websiteDateTime(leads.last_received_at) || 'None yet')}</strong></div><div class="website-row"><span>Failed form emails, 30 days</span><strong class="${failures ? 'website-bad' : 'website-good'}">${failures}</strong></div></div>`
        : '<p class="website-empty">Enquiry numbers appear once the website is connected and reporting in.</p>';
    return `<div class="card website-side"><div class="card-header"><div class="card-title">${isCustom ? 'Enquiries and traffic' : 'Traffic'}</div></div>${enquiries}<div class="${isCustom ? 'website-divided' : ''}" id="website-overview-traffic">${site.google_analytics_property_id ? '<p class="website-empty">Loading visitors…</p>' : '<p class="website-empty">Google Analytics isn’t linked to this website in the CRM.</p><button class="btn btn-outline btn-small" type="button" data-overview-tab="settings">Link Google Analytics</button>'}</div></div>`;
}

/** Visitors for the last 28 days, whatever range the Analytics tab is showing. */
async function loadWebsiteOverviewTraffic(site) {
    if (!site.google_analytics_property_id) return;
    let html;
    try {
        const response = await api.get(`/api/websites/${site.id}/analytics`, { params: { range: '28d' } });
        const data = response?.data?.data || {};
        if (data.status === 'unconfigured') html = '<p class="website-empty">Google Analytics isn’t fully set up for this website.</p>';
        else {
            const delta = data.deltas?.total_users || {};
            const previous = Number(data.previous_totals?.total_users || 0);
            const tone = delta.value > 0 ? 'up' : delta.value < 0 ? 'down' : 'flat';
            const comparison = previous > 0 ? `<span class="analytics-delta ${tone}">${{ up: '▲ ', down: '▼ ', flat: '' }[tone]}${Math.abs(Math.round(delta.percent || 0))}% vs previous 28 (${previous.toLocaleString('en-GB')})</span>` : '<span class="analytics-delta flat">No earlier visitors to compare</span>';
            const source = data.driver && data.driver !== 'google' ? '<strong class="website-bad">Sample data, not live Google Analytics</strong>' : data.last_synced_at ? `From Google Analytics · updated ${escapeHtml(websiteDateTime(data.last_synced_at).replace('Today', 'today'))}` : 'From Google Analytics · first sync pending';
            html = `<div class="website-figures single"><div><span>Visitors, last 28 days</span><div class="website-visitors"><strong>${Number(data.totals?.total_users || 0).toLocaleString('en-GB')}</strong>${comparison}</div></div></div><div class="website-source">${source}</div>`;
        }
    } catch (error) { html = '<p class="website-empty">Visitor numbers couldn’t be loaded.</p>'; }
    const target = document.getElementById('website-overview-traffic');
    if (target && Number(state.currentWebsite?.id) === Number(site.id)) target.innerHTML = html;
}

function renderWebsiteOverview(site) {
    const snapshot = site.customer_snapshot || {};
    const links = websiteLinks(site);
    const issues = websiteAttentionItems(site);
    const isAdmin = state.role === 'admin';
    const customerName = escapeHtml(site.customer?.name || '');
    const customerLink = (suffix = '') => site.customer?.id ? `<button class="website-link" type="button" data-overview-customer="${Number(site.customer.id)}">${customerName}${suffix}</button>` : 'None';

    // Only real data may show "Healthy": with no recent check the status stays unknown.
    const status = issues.some((issue) => issue.level === 'critical') || snapshot.overall_status === 'critical' ? ['Critical', 'setup-pill-danger']
        : issues.length || snapshot.overall_status === 'attention' ? ['Needs attention', 'setup-pill-warning']
            : snapshot.overall_status === 'healthy' ? ['Healthy', 'setup-pill-success'] : ['Not checked yet', ''];
    if (dom.websiteDetailTitle) dom.websiteDetailTitle.textContent = site.name || 'Website';
    if (dom.websiteDetailEnvironment) dom.websiteDetailEnvironment.innerHTML = `<span class="setup-pill ${site.environment === 'production' ? 'setup-pill-success' : 'setup-pill-warning'}">${{ development: 'DEVELOPMENT', staging: 'STAGING' }[site.environment] || 'LIVE'}</span>`;
    if (dom.websiteDetailDomain) dom.websiteDetailDomain.innerHTML = `<a class="website-link" href="${escapeHtml(links.home || '#')}" target="_blank" rel="noopener">${escapeHtml(links.domain)}</a><span>Customer: ${customerLink()}</span>`;
    if (dom.websiteDetailStatus) dom.websiteDetailStatus.innerHTML = `<span class="setup-pill ${status[1]}"><span class="website-dot"></span>${status[0]}</span><span>${site.last_checked_at ? `Last checked ${escapeHtml(websiteTimeAgo(site.last_checked_at))} · ${escapeHtml(websiteDateTime(site.last_checked_at).replace('Today, ', ''))}` : 'No checks have run yet'}</span>`;
    const external = (url, label) => url ? `<a class="btn btn-outline" href="${escapeHtml(url)}" target="_blank" rel="noopener">${label} <span aria-hidden="true">↗</span></a>` : '';
    if (dom.websiteDetailActions) dom.websiteDetailActions.innerHTML = external(links.home, 'Visit site') + external(links.admin, 'Site admin')
        + (isAdmin && site.hosting_connected && site.hosting_account?.id ? `<button class="btn btn-outline" type="button" data-overview-cpanel="${Number(site.hosting_account.id)}">cPanel <span aria-hidden="true">↗</span></button>` : '')
        + (isAdmin ? '<button class="btn btn-outline" type="button" data-overview-edit>Edit</button>' : '');
    if (dom.websiteDetailIssueCount) { dom.websiteDetailIssueCount.textContent = issues.length; dom.websiteDetailIssueCount.hidden = !issues.length; }
    if (!dom.websiteDetailOverview) return;

    const known = snapshot.overall_status && snapshot.overall_status !== 'unknown';
    const attention = issues.length
        ? issues.map((issue) => `<div class="website-issue ${issue.level === 'critical' ? 'bad' : 'warn'}"><span class="website-issue-icon" aria-hidden="true">!</span><div><strong>${escapeHtml(issue.title)}</strong>${issue.detail ? `<p>${escapeHtml(issue.detail)}</p>` : ''}</div>${websiteFixButton(issue.action)}</div>`).join('')
        : known ? '<p class="website-all-good">✓ All good – nothing to fix</p>' : '<p class="website-empty">Select Check now to run the first check.</p>';
    if (dom.websiteDetailOpenIssues) dom.websiteDetailOpenIssues.innerHTML = attention;
    const checklist = websiteChecklistCard(site);
    const subscription = site.subscription;
    const plan = subscription ? `${subscription.description || 'Subscription'} · ${formatCurrency(Number(subscription.monthly_cost))}/month` : 'Not linked';
    const service = [site.management_enabled && 'Managed', site.hosting_enabled && 'hosted'].filter(Boolean).join(' and ');
    const billing = [['Customer', customerLink(' →')], ['Plan', escapeHtml(plan)], ['Service', service ? `${service.charAt(0).toUpperCase()}${service.slice(1)} by us` : 'Not managed or hosted by us'], ['Went live', escapeHtml(websiteDate(site.went_live_at))]].filter(([, value]) => value);
    const timeline = websiteTimeline(site).slice(0, 5);

    dom.websiteDetailOverview.innerHTML = `
        <div class="card website-main"><div class="card-header"><div class="card-title">Needs attention</div>${issues.length ? `<span class="card-subtitle">${issues.length} open · most serious first</span>` : ''}</div><div class="website-issues">${attention}</div></div>
        ${websiteEnquiriesCard(site)}
        ${websiteHealthCard(site)}
        ${checklist}
        ${websiteHostingCard(site, !checklist)}
        <div class="card website-side"><div class="card-header"><div class="card-title">Customer and billing</div></div>${billing.map(([label, value]) => `<div class="website-row"><span>${label}</span><strong>${value}</strong></div>`).join('')}<div class="website-divided"><div class="website-row"><span class="website-eyebrow">Internal notes</span>${isAdmin ? '<button class="website-link" type="button" data-overview-edit>Edit</button>' : ''}</div><p class="website-notes">${site.notes ? escapeHtml(site.notes) : '<span class="website-muted">No notes yet. Only staff can see these.</span>'}</p></div></div>
        <div class="card website-main"><div class="card-header"><div class="card-title">Recent activity</div>${timeline.length ? '<button class="website-link" type="button" data-overview-tab="activity">See all activity →</button>' : ''}</div>${timeline.length ? `<ul class="website-timeline">${timeline.map((item) => `<li class="${item.tone}"><span class="website-dot"></span><span>${escapeHtml(item.title)}</span><time datetime="${escapeHtml(item.at)}">${escapeHtml(websiteDateTime(item.at))}</time></li>`).join('')}</ul>` : '<p class="website-empty">Nothing recorded yet.</p>'}</div>`;
    loadWebsiteOverviewTraffic(site);
}

async function openWebsiteCpanel(accountId) {
    try { const response = await api.post(`/api/hosting-accounts/${accountId}/session`); window.open(response?.data?.data?.url, '_blank', 'noopener'); }
    catch (error) { showToast(getErrorMessage(error, 'Temporary cPanel login is unavailable.'), true); }
}

function renderWebsiteDetail(site) {
    const latest = site.latest_health_check || {};
    const customerSnapshot = site.customer_snapshot || {};
    const maintenanceSnapshot = customerSnapshot.maintenance || {};
    const isCustomSite = site.platform === 'custom';
    const cms = customerSnapshot.site || {};
    const yesNo = (value) => value == null ? 'Unknown' : (value ? 'Yes' : 'No');
    if (dom.websiteGoLiveOpen) dom.websiteGoLiveOpen.hidden = !site.go_live?.available;
    renderWebsiteOverview(site);
    const diagnostics = site.data_source_diagnostics || {};
    if (dom.websiteDetailDataSources) dom.websiteDetailDataSources.innerHTML = Object.entries({monitoring_system: 'Monitoring system', external_monitoring: 'External monitoring', ssl: 'SSL', wordpress_agent: isCustomSite ? 'Website status endpoint' : 'WordPress Agent', hosting: 'Krystal hosting', performance: 'Performance scoring', backups: 'Backups'}).map(([key, label]) => {
        const source = diagnostics[key] || {};
        const status = String(source.status || 'pending').replaceAll('_', ' ');
        const checked = source.checked_at ? `Last updated ${formatDate(source.checked_at)}` : 'No successful update recorded';
        return `<div><div class="card-label">${escapeHtml(label)}</div><div class="site-name">${escapeHtml(status)}</div><div class="site-url">${escapeHtml(checked)}</div></div>`;
    }).join('');
    const hosting = site.hosting_account || {};
    if (dom.websiteDetailHosting) dom.websiteDetailHosting.innerHTML = [
        ['Provider', site.hosting_connected ? (site.hosting_server?.name || 'Krystal') : (site.hosting_enabled ? 'Hosting not verified' : 'External hosting')], ['cPanel username', site.hosting_connected ? (hosting.username || '—') : 'Not verified'], ['Package', hosting.package_name || '—'], ['Account status', site.hosting_connected ? (hosting.status || '—') : 'Not connected'],
        ['Disk usage', hosting.disk_used_bytes == null ? 'Not synced' : `${formatBytes(hosting.disk_used_bytes)} of ${formatBytes(hosting.disk_limit_bytes)}`], ['Bandwidth', hosting.bandwidth_used_bytes == null ? 'Not synced' : `${formatBytes(hosting.bandwidth_used_bytes)} of ${formatBytes(hosting.bandwidth_limit_bytes)}`],
        ['Inodes', hosting.inode_used == null ? 'Not synced' : `${hosting.inode_used} of ${hosting.inode_limit ?? '—'}`], ['Databases', hosting.database_count ?? 'Not synced'], ['Mailboxes', hosting.mailbox_count ?? 'Not synced'], ['PHP', hosting.php_version || latest.php_version || 'Unknown'], ['SSL', hosting.ssl_status || latest.ssl_status || 'Unknown'], ['Last hosting sync', formatDate(hosting.last_metrics_synced_at)],
    ].map(([label,value])=>`<div><div class="card-label">${escapeHtml(label)}</div><div class="site-name">${escapeHtml(String(value))}</div></div>`).join('');
    if (dom.websiteDetailPlatformTab) dom.websiteDetailPlatformTab.textContent = isCustomSite ? 'Website CMS' : 'WordPress';
    // Reset: offered on any WordPress website whose WebStamp Site Agent plugin isn't connected right now
    const monitoringBroken = !isCustomSite && Boolean(site.wordpress_enabled) && !site.agent_connected;
    if (dom.websiteMonitoringReset) dom.websiteMonitoringReset.hidden = !monitoringBroken;
    if (dom.websiteMonitoringResetPanel && Number(dom.websiteMonitoringResetPanel.dataset.websiteId) !== Number(site.id)) { dom.websiteMonitoringResetPanel.hidden = true; dom.websiteMonitoringResetPanel.dataset.websiteId = ''; }
    if (dom.websiteDetailPlatformTitle) dom.websiteDetailPlatformTitle.textContent = isCustomSite ? 'Web Stamp CMS' : 'WordPress';
    if (dom.websiteDetailPlatformSubtitle) dom.websiteDetailPlatformSubtitle.textContent = isCustomSite ? 'Health, leads and setup checks reported by the site’s /ws-agent endpoint.' : 'Core, plugin, theme and Site Agent information.';
    if (dom.websiteDetailWordpress && isCustomSite) {
        const setup = cms.setup || {};
        const rows = [
            ['Connection', cms.connected ? `Connected · ${formatDate(cms.checked_at)}` : (site.agent_last_failed_at ? `Not answering since ${formatDate(site.agent_last_failed_at)}` : 'Waiting for the website files')],
            ['CMS version', cms.cms_version || 'Unknown'], ['PHP version', cms.php_version || hosting.php_version || 'Unknown'],
            ['Site mode', cms.environment === 'staging' ? 'Development copy (hidden from Google, tracking paused)' : cms.environment === 'live' ? 'Live' : 'Unknown'],
            ['Visible to search engines', yesNo(cms.indexable)], ['Analytics tracking running', yesNo(cms.tracking_active)],
            ['Leads last 7 days', cms.leads?.last_7_days ?? 'Unknown'], ['Leads last 30 days', cms.leads?.last_30_days ?? 'Unknown'], ['Unread leads', cms.leads?.unread ?? 'Unknown'],
            ['Last lead', cms.leads?.last_received_at ? formatDate(cms.leads.last_received_at) : 'None yet'], ['Form emails failed (30 days)', cms.leads?.email_failures_30_days ?? 'Unknown'],
            ['Published pages', cms.content?.published_pages ?? 'Unknown'], ['Last content edit', cms.content?.last_edited_at ? formatDate(cms.content.last_edited_at) : 'Unknown'], ['Last content backup', cms.content?.last_backup_at ? formatDate(cms.content.last_backup_at) : 'None yet'],
            ['Content + uploads size', cms.storage ? formatBytes((cms.storage.data_bytes || 0) + (cms.storage.uploads_bytes || 0)) : 'Unknown'],
            ['Google Analytics ID', yesNo(setup.analytics_tracking)], ['Analytics stats in admin', yesNo(setup.analytics_stats)], ['Search Console', yesNo(setup.search_console)],
            ['SMTP2GO email', yesNo(setup.smtp_email)], ['Quote email address', yesNo(setup.quote_email)], ['Privacy policy', yesNo(setup.privacy_policy)], ['Admin account set up', yesNo(setup.admin_account)],
        ];
        const issues = (cms.issues || []).map((issue) => `<div class="site-card"><div><div class="site-name">${issue.level === 'critical' ? '⚠️ ' : issue.level === 'warning' ? '• ' : 'ℹ︎ '}${escapeHtml(issue.message)}</div></div></div>`).join('');
        dom.websiteDetailWordpress.innerHTML = rows.map(([label, value]) => `<div><div class="card-label">${escapeHtml(label)}</div><div class="site-name">${escapeHtml(String(value))}</div></div>`).join('')
            + (cms.connected ? `<div style="grid-column:1/-1"><div class="card-label">Setup checks</div>${issues || '<div class="site-name">Everything is set up.</div>'}</div>` : '');
    } else if (dom.websiteDetailWordpress) dom.websiteDetailWordpress.innerHTML = [
        ['WordPress version', maintenanceSnapshot.wordpress_version || 'Unknown'], ['PHP version', maintenanceSnapshot.php_version || hosting.php_version || 'Unknown'], ['Plugins', maintenanceSnapshot.plugin_count ?? 'Unknown'], ['Plugin updates', maintenanceSnapshot.plugin_updates ?? 'Unknown'], ['Theme updates', maintenanceSnapshot.theme_updates ?? 'Unknown'], ['Site health', maintenanceSnapshot.site_health_status || 'Unknown'], ['Monitoring', site.agent_connected ? 'Site Agent connected' : (site.monitoring_enabled ? 'Agent connection needed' : 'Not enabled')], ['Last agent check-in', formatDate(site.agent_last_seen_at)],
    ].map(([label,value])=>`<div><div class="card-label">${escapeHtml(label)}</div><div class="site-name">${escapeHtml(String(value))}</div></div>`).join('');
    const checks = site.health_checks || [];
    if (dom.websiteDetailHealth) dom.websiteDetailHealth.innerHTML = checks.length ? checks.map((check) => `<div class="site-card"><div><div class="site-name">${escapeHtml(check.check_type || 'Health check')} · ${escapeHtml(check.overall_status || 'unknown')}</div><div class="site-url">${formatDate(check.checked_at)} · HTTP ${check.http_status ?? '—'} · ${check.response_time_ms ?? '—'} ms · Updates ${(check.plugin_updates ?? 0) + (check.theme_updates ?? 0)}</div></div></div>`).join('') : '<div class="table-empty">No monitoring history yet.</div>';
    const incidents = site.incidents || [];
    if (dom.websiteDetailIncidents) dom.websiteDetailIncidents.innerHTML = incidents.length ? incidents.map((incident) => `<div class="site-card"><div><div class="site-name">${escapeHtml(incident.title)}</div><div class="site-url">${escapeHtml([incident.message, `${incident.resolved_at ? 'Resolved' : 'Open since'} ${websiteDateTime(incident.resolved_at || incident.opened_at)}`].filter(Boolean).join(' · '))}</div></div></div>`).join('') : '<div class="table-empty">No incidents recorded.</div>';
    const timeline = websiteTimeline(site);
    if (dom.websiteDetailActivities) dom.websiteDetailActivities.innerHTML = timeline.length ? timeline.map((item) => `<div class="site-card"><div><div class="site-name">${escapeHtml(item.title)}</div><div class="site-url">${escapeHtml([item.detail, websiteDateTime(item.at)].filter(Boolean).join(' · '))}</div></div></div>`).join('') : '<div class="table-empty">No activity recorded.</div>';
    const runs = site.provisioning_runs || [];
    if (dom.websiteDetailProvisioning) dom.websiteDetailProvisioning.innerHTML = runs.length ? runs.map(run => { const stateLabel={complete:'Website online',waiting_for_dns:'DNS connection pending',waiting_for_ssl:'SSL pending',failed:'Setup needs attention'}[run.state]||'Setup in progress'; const provider=run.dns_status?.provider?.label||run.dns_provider; return `<div class="site-card provisioning-run-card"><div><div class="site-name">${escapeHtml(stateLabel)} · ${escapeHtml(run.mode)} mode</div><div class="site-url">${run.account?.username?`cPanel ${escapeHtml(run.account.username)} · `:''}${run.expected_ip?`IP ${escapeHtml(run.expected_ip)} · `:''}${provider?`DNS ${escapeHtml(provider)} · `:''}${(run.steps||[]).map(step=>`${step.status==='complete'?'✓':step.status==='running'?'●':step.status==='failed'?'!':step.status==='waiting'?'◷':step.status==='manual_action'?'↗':'○'} ${escapeHtml(step.step.replaceAll('_',' '))}`).join(' · ')}${run.safe_error?` · ${escapeHtml(run.safe_error)}`:''}</div></div><div class="site-actions">${['failed','action_required','waiting_for_dns','waiting_for_ssl'].includes(run.state)?`<button class="btn btn-outline" data-retry-provisioning="${run.id}">Check again</button>`:''}${run.state==='complete'&&run.website_type==='wordpress'?wordpressLoginActions(site.wordpress_login, site.id):''}</div></div>`; }).join('') : '<div class="table-empty">No provisioning history.</div>';
    const launches = site.launch_runs || [];
    if (dom.websiteDetailProvisioning && launches.length) {
        if (!runs.length) dom.websiteDetailProvisioning.innerHTML = '';
        dom.websiteDetailProvisioning.insertAdjacentHTML('beforeend', launches.map(run => `<div class="site-card provisioning-run-card"><div><div class="site-name">Go Live · ${escapeHtml(run.state.replaceAll('_', ' '))}</div><div class="site-url">${escapeHtml(run.development_domain)} → ${escapeHtml(run.production_domain)} · ${(run.steps || []).map(step => `${step.status === 'complete' ? '✓' : step.status === 'failed' ? '!' : step.status === 'waiting' ? '◷' : '○'} ${escapeHtml(step.step.replaceAll('_', ' '))}`).join(' · ')}${run.safe_error ? ` · ${escapeHtml(run.safe_error)}` : ''}</div></div><div class="site-actions">${['failed','waiting_for_dns','waiting_for_ssl'].includes(run.state) ? `<button class="btn btn-outline" data-retry-launch="${run.id}">Check again</button>` : ''}</div></div>`).join(''));
    }
    if (dom.websiteAnalyticsForm) {
        dom.websiteAnalyticsForm.elements.google_analytics_property_id.value = site.google_analytics_property_id || '';
        dom.websiteAnalyticsForm.elements.google_analytics_dashboard_url.value = site.google_analytics_dashboard_url || '';
        const analyticsDriverIsLive = !site.analytics?.driver || site.analytics.driver === 'google';
        setFormStatus(dom.websiteAnalyticsStatus, analyticsLinkStatusMessage(site.analytics, site.google_analytics_property_id), site.analytics?.status === 'no_access' || site.analytics?.status === 'error' || !analyticsDriverIsLive);
    }
    if (dom.websiteAnalyticsDisconnect) dom.websiteAnalyticsDisconnect.hidden = !site.analytics?.enabled;
    if (dom.websiteAnalyticsOpen) {
        dom.websiteAnalyticsOpen.hidden = !site.google_analytics_dashboard_url;
        dom.websiteAnalyticsOpen.href = site.google_analytics_dashboard_url || '#';
    }
    loadWebsiteAnalytics(site.id);
}

function analyticsLinkStatusMessage(analytics, propertyId) {
    if (!propertyId) return 'No Analytics property linked yet.';
    const driverNote = analytics?.driver === 'mock'
        ? ' ⚠ The server is running the mock analytics driver — this is sample data, not live Google Analytics.'
        : analytics?.driver === 'misconfigured'
            ? ' ⚠ ANALYTICS_DRIVER is misconfigured on the server — showing sample data until this is fixed.'
            : '';
    switch (analytics?.status) {
        case 'connected': return `GA4 property linked${analytics.last_synced_at ? ` · last synced ${formatDate(analytics.last_synced_at)}` : ''}.${driverNote}`;
        case 'no_access': return (analytics.last_error || 'The reporting service account cannot read this property. Add it as a Viewer in GA4.') + driverNote;
        case 'error': return (analytics.last_error || 'The last analytics sync failed.') + driverNote;
        default: return 'GA4 property saved. Waiting for the first sync.' + driverNote;
    }
}

function formatCount(value) {
    const number = Number(value || 0);
    if (number >= 1000000) return `${(number / 1000000).toFixed(number >= 10000000 ? 0 : 1)}M`;
    if (number >= 10000) return `${Math.round(number / 1000)}k`;
    if (number >= 1000) return `${(number / 1000).toFixed(1)}k`;
    return String(number);
}

function formatDuration(seconds) {
    const total = Math.max(0, Math.round(Number(seconds || 0)));
    const mins = Math.floor(total / 60);
    const secs = total % 60;
    return mins > 0 ? `${mins}m ${secs}s` : `${secs}s`;
}

function analyticsDeltaMarkup(delta) {
    if (!delta || (delta.value === 0 && delta.percent === null)) return '<span class="analytics-delta flat">—</span>';
    const direction = delta.value > 0 ? 'up' : delta.value < 0 ? 'down' : 'flat';
    const arrow = direction === 'up' ? '▲' : direction === 'down' ? '▼' : '–';
    const pct = delta.percent === null ? 'new' : `${delta.percent > 0 ? '+' : ''}${delta.percent}%`;
    return `<span class="analytics-delta ${direction}">${arrow} ${escapeHtml(pct)}</span>`;
}

const TRAFFIC_CHART_METRICS = [
    ['sessions', 'Sessions'],
    ['total_users', 'Users'],
    ['screen_page_views', 'Pageviews'],
    ['conversions', 'Key events'],
];

/**
 * Interactive daily traffic chart with a metric switch and the headline
 * numbers for the period. Used on the dashboard, the website Analytics tab and
 * the customer portal, so every traffic graph behaves the same way.
 */
function renderTrafficChart(container, series, options = {}) {
    if (!container) return;
    const { labels = {}, skip = [], onMetricChange = null } = options;
    const rows = Array.isArray(series) ? series : [];
    const metrics = TRAFFIC_CHART_METRICS.filter(([key]) => !skip.includes(key));
    const metric = metrics.some(([key]) => key === options.metric) ? options.metric : metrics[0][0];
    const nameOf = (key) => labels[key] || TRAFFIC_CHART_METRICS.find(([name]) => name === key)?.[1] || key;
    const number = (value) => Number(value || 0).toLocaleString('en-GB');
    const values = rows.map((row) => Number(row?.[metric] ?? 0));
    const total = values.reduce((sum, value) => sum + value, 0);
    const peakIndex = values.reduce((top, value, index) => (value > values[top] ? index : top), 0);

    const buttons = metrics.map(([key]) => `<button type="button" class="${key === metric ? 'active' : ''}" aria-pressed="${key === metric}" data-traffic-metric="${key}">${escapeHtml(nameOf(key))}</button>`).join('');
    const summary = rows.length
        ? `<div class="chart-inline-stats"><span>Total <strong>${escapeHtml(number(total))}</strong></span><span>Daily average <strong>${escapeHtml(number(Math.round((total / rows.length) * 10) / 10))}</strong></span><span>Busiest day <strong>${escapeHtml(number(values[peakIndex]))}</strong> on ${escapeHtml(chartDateLabel(rows[peakIndex]?.date))}</span></div>`
        : '';
    container.innerHTML = `<div class="traffic-chart-head"><div class="chart-metric-toggle" role="group" aria-label="Choose what the chart shows">${buttons}</div>${summary}</div><div class="traffic-chart-plot"></div>`;
    container.querySelectorAll('[data-traffic-metric]').forEach((button) => button.addEventListener('click', () => {
        const key = button.dataset.trafficMetric;
        if (typeof onMetricChange === 'function') onMetricChange(key);
        renderTrafficChart(container, rows, { ...options, metric: key });
    }));

    renderInteractiveChart(container.querySelector('.traffic-chart-plot'), {
        seriesLabel: nameOf(metric),
        ariaLabel: `Daily ${nameOf(metric).toLowerCase()}`,
        height: 220,
        emptyMessage: 'Not enough data to chart yet.',
        formatValue: number,
        formatAxis: compactCount,
        points: rows.map((row) => ({
            label: chartDateLabel(row.date, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }),
            axisLabel: chartDateLabel(row.date),
            value: Number(row?.[metric] ?? 0),
            details: metrics.filter(([key]) => key !== metric).map(([key]) => [nameOf(key), number(row?.[key])]),
        })),
    });
}

const ANALYTICS_TILES = [
    ['sessions', 'Sessions'],
    ['total_users', 'Users'],
    ['screen_page_views', 'Pageviews'],
    ['conversions', 'Key events'],
];

function renderAnalyticsTiles(container, data, { labels = {}, skip = [] } = {}) {
    if (!container) return;
    const totals = data.totals || {};
    const deltas = data.deltas || {};
    const tiles = ANALYTICS_TILES.filter(([key]) => !skip.includes(key)).map(([key, label]) => `
        <div class="analytics-tile">
            <span class="analytics-tile-label">${escapeHtml(labels[key] || label)}</span>
            <strong class="analytics-tile-value">${escapeHtml(formatCount(totals[key]))}</strong>
            ${analyticsDeltaMarkup(deltas[key])}
        </div>
    `);
    const secondary = data.secondary;
    if (secondary) {
        tiles.push(`
            <div class="analytics-tile analytics-tile-muted">
                <span class="analytics-tile-label">Engagement rate</span>
                <strong class="analytics-tile-value">${escapeHtml(`${Math.round((secondary.engagement_rate || 0) * 100)}%`)}</strong>
                <span class="analytics-delta flat">Avg ${escapeHtml(formatDuration(secondary.avg_engagement_time_seconds))}</span>
            </div>
        `);
    }
    container.innerHTML = tiles.join('');
}

const ANALYTICS_BREAKDOWN_META = [
    ['page_path', 'Top pages', 'screen_page_views', 'Views'],
    ['session_default_channel_group', 'Channels', 'sessions', 'Sessions'],
    ['country', 'Countries', 'sessions', 'Sessions'],
    ['device_category', 'Devices', 'sessions', 'Sessions'],
];

function renderAnalyticsBreakdowns(container, data, { compact = false, titles = {} } = {}) {
    if (!container) return;
    const breakdowns = data.breakdowns || {};
    const meta = compact ? ANALYTICS_BREAKDOWN_META.slice(0, 2) : ANALYTICS_BREAKDOWN_META;
    const blocks = meta.map(([key, label, metric, metricLabel]) => {
        const rows = (breakdowns[key] || []).slice(0, compact ? 5 : 10);
        if (!rows.length) return '';
        const heading = titles[key] || label;
        const body = rows.map((row) => `<tr><td title="${escapeHtml(row.value)}">${escapeHtml(truncate(row.value, 46))}</td><td>${escapeHtml(formatCount(row[metric]))}</td></tr>`).join('');
        return `<div class="analytics-breakdown"><div class="analytics-breakdown-title">${escapeHtml(heading)}</div><table class="analytics-breakdown-table"><thead><tr><th>${escapeHtml(key === 'page_path' ? 'Page' : 'Name')}</th><th>${escapeHtml(metricLabel)}</th></tr></thead><tbody>${body}</tbody></table></div>`;
    });
    const events = Object.entries(data.key_events || {});
    if (!compact && events.length) {
        const body = events.slice(0, 10).map(([name, count]) => `<tr><td>${escapeHtml(name)}</td><td>${escapeHtml(formatCount(count))}</td></tr>`).join('');
        blocks.push(`<div class="analytics-breakdown"><div class="analytics-breakdown-title">Key events</div><table class="analytics-breakdown-table"><thead><tr><th>Event</th><th>Count</th></tr></thead><tbody>${body}</tbody></table></div>`);
    }
    const rendered = blocks.filter(Boolean).join('');
    container.innerHTML = rendered || '<div class="table-empty">No breakdown data for this period yet.</div>';
}

function syncAnalyticsRangeButtons() {
    dom.websiteAnalyticsRange?.querySelectorAll('[data-analytics-range]').forEach((button) => {
        const active = button.dataset.analyticsRange === state.analyticsRange;
        button.classList.toggle('btn-primary', active);
        button.classList.toggle('btn-outline', !active);
    });
}

async function loadWebsiteAnalytics(websiteId) {
    if (!dom.websiteAnalyticsTiles || !websiteId) return;
    syncAnalyticsRangeButtons();
    setFormStatus(dom.websiteAnalyticsPanelStatus, 'Loading traffic…');
    dom.websiteAnalyticsChart.innerHTML = '';
    dom.websiteAnalyticsTiles.innerHTML = '';
    dom.websiteAnalyticsBreakdowns.innerHTML = '';
    try {
        const response = await api.get(`/api/websites/${websiteId}/analytics`, { params: { range: state.analyticsRange } });
        const data = response?.data?.data || {};
        if (data.status === 'unconfigured') {
            setFormStatus(dom.websiteAnalyticsPanelStatus, 'Link a GA4 property in Settings to see traffic here.');
            return;
        }
        const driverWarning = data.driver === 'mock'
            ? 'SAMPLE DATA — the server is running the mock analytics driver, not live Google Analytics. '
            : data.driver === 'misconfigured'
                ? 'ANALYTICS_DRIVER IS MISCONFIGURED — showing mock/sample data until this is fixed. '
                : '';
        const statusNote = driverWarning + (data.status === 'no_access'
            ? (data.last_error || 'The reporting service account cannot read this property.')
            : data.status === 'error'
                ? (data.last_error || 'The last sync failed. Showing the most recent stored data.')
                : `${data.range?.label || ''} · ${data.last_synced_at ? `synced ${formatDate(data.last_synced_at)}` : 'first sync pending'}`);
        setFormStatus(dom.websiteAnalyticsPanelStatus, statusNote, Boolean(driverWarning) || data.status === 'no_access' || data.status === 'error');
        renderAnalyticsTiles(dom.websiteAnalyticsTiles, data);
        renderTrafficChart(dom.websiteAnalyticsChart, data.series, {
            metric: state.analyticsMetric,
            onMetricChange: (metric) => { state.analyticsMetric = metric; },
        });
        renderAnalyticsBreakdowns(dom.websiteAnalyticsBreakdowns, data);
    } catch (error) {
        setFormStatus(dom.websiteAnalyticsPanelStatus, getErrorMessage(error, 'Unable to load traffic.'), true);
    }
}

function renderPortalWebsiteAnalytics(site) {
    const panel = site.analytics;
    if (!dom.portalWebsiteAnalyticsCard) return;
    if (!panel) {
        dom.portalWebsiteAnalyticsCard.hidden = true;
        return;
    }
    dom.portalWebsiteAnalyticsCard.hidden = false;
    if (dom.portalWebsiteAnalyticsSubtitle) {
        dom.portalWebsiteAnalyticsSubtitle.textContent = `${panel.range?.label || 'Recent traffic'}${panel.last_updated ? ` · updated ${formatDate(panel.last_updated)}` : ''}`;
    }
    const labels = { sessions: 'Visits', total_users: 'Visitors', screen_page_views: 'Page views', conversions: 'Enquiries' };
    const skip = panel.totals?.conversions ? [] : ['conversions'];
    renderAnalyticsTiles(dom.portalWebsiteAnalyticsTiles, panel, { labels, skip });
    renderTrafficChart(dom.portalWebsiteAnalyticsChart, panel.series, { labels, skip, metric: state.analyticsMetric, onMetricChange: (metric) => { state.analyticsMetric = metric; } });
    renderAnalyticsBreakdowns(
        dom.portalWebsiteAnalyticsBreakdowns,
        { breakdowns: { page_path: panel.top_pages || [], session_default_channel_group: panel.channels || [] } },
        { compact: true, titles: { page_path: 'Most visited pages', session_default_channel_group: 'How people find you' } },
    );
}

function wordpressLoginActions(login, websiteId) {
    if (login?.reveal_available) return `<button class="btn btn-outline" data-reveal-website-credential="${Number(websiteId)}">Reveal WordPress login once</button>`;
    if (login?.reset_available) return `<button class="btn btn-outline" data-reset-wordpress-login="${Number(websiteId)}">Reset WordPress login</button>`;
    return '';
}

async function revealWebsiteCredential(websiteId) {
    const response = await api.post(`/api/websites/${websiteId}/reveal-credential`);
    const data = response?.data?.data;
    window.prompt('Copy this WordPress login now. The password cannot be shown again.', `Username: ${data.username}\nPassword: ${data.password}`);
}

async function resetWebsiteCredential(websiteId) {
    if (!window.confirm('Reset this WordPress administrator password? The current password will stop working.')) return false;
    await api.post(`/api/websites/${websiteId}/reset-wordpress-login`);
    return true;
}

async function loadWebsiteDetail(websiteId) {
    try {
        const response = await api.get(`/api/websites/${websiteId}`);
        const site = response?.data?.data || response?.data;
        state.currentWebsite = site;
        renderWebsiteDetail(site);
    } catch (error) { showToast('Unable to load website details.', true); }
}

function setWebsiteLaunchStage(stage) {
    dom.websiteGoLiveForm?.querySelectorAll('[data-launch-stage]').forEach(panel => { panel.hidden = Number(panel.dataset.launchStage) !== stage; });
    dom.websiteGoLiveForm?.querySelectorAll('#website-go-live-steps > div').forEach((item, index) => { item.classList.toggle('active', index + 1 === stage); item.classList.toggle('complete', index + 1 < stage); });
}

function renderWebsiteLaunch(run) {
    if (!run) return;
    state.websiteLaunchRunId = run.id;
    state.websiteLaunchRunState = run.state;
    updateBackgroundTaskPills();
    setWebsiteLaunchStage(3);
    const dns = run.dns_status || {};
    const root = dns.root || {};
    const dnsHelp = run.state === 'waiting_for_dns' ? `<div class="manual-action-card"><strong>Update DNS, then check again</strong><p>A record for ${escapeHtml(run.production_domain)} → ${escapeHtml(run.expected_ip || 'assigned Krystal IP')}</p>${dns.www_required === false ? '' : `<p>CNAME for www → ${escapeHtml(run.production_domain)}</p>`}<p>Currently detected: ${escapeHtml((root.current || []).join(', ') || 'no A record')}</p></div>` : '';
    const sslHelp = run.state === 'waiting_for_ssl' ? '<div class="manual-action-card"><strong>AutoSSL is pending</strong><p>DNS is connected. Krystal is issuing the certificate; check again shortly.</p></div>' : '';
    const complete = run.state === 'complete' ? `<div class="manual-action-card"><strong>Website is live</strong><p><a class="btn btn-primary btn-small" href="https://${escapeHtml(run.production_domain)}" target="_blank" rel="noopener">Open live website</a></p></div>` : '';
    if (dom.websiteGoLiveResult) dom.websiteGoLiveResult.innerHTML = `<strong>${escapeHtml(run.state.replaceAll('_', ' '))}</strong>${run.safe_error ? `<p>${escapeHtml(run.safe_error)}</p>` : ''}${dnsHelp}${sslHelp}${complete}`;
    if (dom.websiteGoLiveChecklist) dom.websiteGoLiveChecklist.innerHTML = (run.steps || []).map(step => `<div class="customer-connect-domain"><div><strong>${step.status === 'complete' ? '✓' : step.status === 'failed' ? '!' : step.status === 'waiting' ? '◷' : '○'} ${escapeHtml(step.step.replaceAll('_', ' '))}</strong><small>${escapeHtml(step.safe_message || step.status)}</small></div></div>`).join('');
    const check = dom.websiteGoLiveForm?.querySelector('[data-launch-check]');
    if (check) check.hidden = !['failed', 'waiting_for_dns', 'waiting_for_ssl'].includes(run.state);
}

async function refreshWebsiteLaunch(retry = false) {
    if (!state.websiteLaunchRunId) return;
    const response = retry ? await api.post(`/api/website-launches/${state.websiteLaunchRunId}/retry`) : await api.get(`/api/website-launches/${state.websiteLaunchRunId}`);
    const run = response?.data?.data;
    renderWebsiteLaunch(run);
    if (run && !['complete', 'failed', 'waiting_for_dns', 'waiting_for_ssl'].includes(run.state)) window.setTimeout(() => refreshWebsiteLaunch(false).catch(() => {}), 2500);
}

function resolveRole(user) {
    const roles = user?.roles?.map((role) => role.slug) ?? [];
    if (roles.includes('admin')) {
        return 'admin';
    }
    if (roles.includes('staff')) {
        return 'staff';
    }
    if (roles.includes('customer')) {
        return 'customer';
    }
    return 'staff';
}

async function loadSession() {
    const token = localStorage.getItem(authKey);
    if (!token) {
        setAuthState(false);
        setRole('guest');
        applyStoredTheme();
        return;
    }

    setBooting(true);
    setToken(token);

    try {
        const response = await api.get('/api/auth/me');
        const user = response.data;
        state.user = user;
        const role = resolveRole(user);
        setRole(role);
        if (dom.userName) dom.userName.textContent = user?.name || 'User';
        if (dom.userRole) dom.userRole.textContent = role;
        populateProfileForm(user);
        populatePortalProfileForm(user);

        await Promise.all([loadPreferences(), loadBrand()]);

        if (role === 'customer') {
            if (!restoreViewFromUrl(role)) setActiveView('portal');
            await waitForViewLoad();
        } else {
            loadCustomerOptions();
            if (!restoreViewFromUrl(role)) setActiveView('dashboard');
            loadStaffStats();
        }
    } catch (error) {
        setToken(null);
        setAuthState(false);
        setRole('guest');
    } finally {
        setBooting(false);
    }
}

async function handleLogin(event) {
    event.preventDefault();
    if (!dom.loginForm) return;

    const submitButton = dom.loginForm.querySelector('button[type="submit"]');
    if (dom.loginError) {
        dom.loginError.textContent = '';
    }

    if (submitButton) submitButton.disabled = true;

    const formData = new FormData(dom.loginForm);
    const payload = {
        email: formData.get('email'),
        password: formData.get('password'),
        device_name: 'web',
    };

    try {
        const response = await api.post('/api/auth/login', payload);
        state.user = response.data.user;
        setBooting(true);
        setToken(response.data.token);
        const role = resolveRole(response.data.user);
        setRole(role);
        if (dom.userName) dom.userName.textContent = response.data.user?.name || 'User';
        if (dom.userRole) dom.userRole.textContent = role;
        populateProfileForm(response.data.user);
        populatePortalProfileForm(response.data.user);
        await Promise.all([loadPreferences(), loadBrand()]);
        if (role === 'customer') {
            setActiveView('portal');
            await waitForViewLoad();
        } else {
            setActiveView('dashboard');
            loadStaffStats();
        }
    } catch (error) {
        if (dom.loginError) {
            dom.loginError.textContent = 'Invalid credentials. Please try again.';
            dom.loginError.style.color = '#ef4444';
        }
    } finally {
        setBooting(false);
        if (submitButton) submitButton.disabled = false;
    }
}

async function handleForgotPassword(event) {
    event.preventDefault();
    if (!dom.forgotPasswordForm) return;

    const submitButton = dom.forgotPasswordForm.querySelector('button[type="submit"]');
    const formData = new FormData(dom.forgotPasswordForm);
    const payload = {
        email: String(formData.get('email') || '').trim(),
    };

    if (!payload.email) {
        setFormStatus(dom.forgotPasswordStatus, 'Email is required.', true);
        return;
    }

    if (submitButton) submitButton.disabled = true;
    setFormStatus(dom.forgotPasswordStatus, '');

    try {
        const response = await api.post('/api/auth/forgot-password', payload);
        setFormStatus(dom.forgotPasswordStatus, response.data?.message || 'If a customer portal account exists for that email, a password reset link has been sent.');
        dom.forgotPasswordForm.reset();
    } catch (error) {
        setFormStatus(dom.forgotPasswordStatus, getErrorMessage(error, 'Unable to request password reset.'), true);
    } finally {
        if (submitButton) submitButton.disabled = false;
    }
}

async function handleResetPassword(event) {
    event.preventDefault();
    if (!dom.resetPasswordForm) return;

    const submitButton = dom.resetPasswordForm.querySelector('button[type="submit"]');
    const formData = new FormData(dom.resetPasswordForm);
    const payload = {
        email: String(formData.get('email') || '').trim(),
        token: String(formData.get('token') || ''),
        password: String(formData.get('password') || ''),
        password_confirmation: String(formData.get('password_confirmation') || ''),
    };

    if (!payload.email || !payload.token || !payload.password || !payload.password_confirmation) {
        setFormStatus(dom.resetPasswordStatus, 'All fields are required.', true);
        return;
    }

    if (payload.password !== payload.password_confirmation) {
        setFormStatus(dom.resetPasswordStatus, 'Passwords do not match.', true);
        return;
    }

    if (submitButton) submitButton.disabled = true;
    setFormStatus(dom.resetPasswordStatus, '');

    try {
        const response = await api.post('/api/auth/reset-password', payload);
        dom.resetPasswordForm.reset();
        window.history.replaceState({}, document.title, window.location.pathname);
        setAuthMode('login');
        if (dom.loginError) {
            dom.loginError.textContent = response.data?.message || 'Your password has been reset. You can now sign in.';
            dom.loginError.style.color = '';
        }
    } catch (error) {
        setFormStatus(dom.resetPasswordStatus, getErrorMessage(error, 'Unable to reset password.'), true);
    } finally {
        if (submitButton) submitButton.disabled = false;
    }
}

async function handleProfileSubmit(event) {
    event.preventDefault();
    if (!dom.profileForm) return;

    const formData = new FormData(dom.profileForm);
    const payload = {
        name: String(formData.get('name') || '').trim(),
        email: String(formData.get('email') || '').trim(),
        phone: String(formData.get('phone') || '').trim(),
    };

    if (!payload.name || !payload.email) {
        setFormStatus(dom.profileFormStatus, 'Name and email are required.', true);
        return;
    }

    try {
        const response = await api.put('/api/account/profile', payload);
        const user = response?.data?.user ?? response?.data ?? null;
        if (user) {
            state.user = user;
            if (dom.userName) dom.userName.textContent = user?.name || 'User';
            populateProfileForm(user);
        }
        setFormStatus(dom.profileFormStatus, 'Profile updated.');
        showToast('Settings saved');
    } catch (error) {
        setFormStatus(dom.profileFormStatus, 'Unable to update profile.', true);
    }
}

async function handlePortalProfileSubmit(event) {
    event.preventDefault();
    if (!dom.portalProfileForm) return;

    const formData = new FormData(dom.portalProfileForm);
    const payload = {
        name: String(formData.get('name') || '').trim(),
        email: String(formData.get('email') || '').trim(),
        phone: String(formData.get('phone') || '').trim() || null,
        billing_address: String(formData.get('billing_address') || '').trim(),
    };

    if (!payload.name || !payload.email || !payload.billing_address) {
        setFormStatus(dom.portalProfileStatus, 'Name, email, and billing address are required.', true);
        return;
    }

    try {
        const response = await api.put('/api/account/profile', payload);
        const user = response?.data?.user ?? null;
        if (user) {
            state.user = user;
            if (dom.userName) dom.userName.textContent = user?.name || 'User';
            populatePortalProfileForm(user);
            populateProfileForm(user);
        }
        setFormStatus(dom.portalProfileStatus, 'Details updated.');
        showToast('Settings saved');
    } catch (error) {
        setFormStatus(dom.portalProfileStatus, getErrorMessage(error, 'Unable to update details.'), true);
    }
}

async function handlePasswordSubmit(event) {
    event.preventDefault();
    if (!dom.passwordForm) return;

    const formData = new FormData(dom.passwordForm);
    const payload = {
        current_password: String(formData.get('current_password') || ''),
        password: String(formData.get('password') || ''),
        password_confirmation: String(formData.get('password_confirmation') || ''),
    };

    if (!payload.current_password || !payload.password || !payload.password_confirmation) {
        setFormStatus(dom.passwordFormStatus, 'All password fields are required.', true);
        return;
    }
    if (payload.password !== payload.password_confirmation) {
        setFormStatus(dom.passwordFormStatus, 'New passwords do not match.', true);
        return;
    }

    try {
        await api.put('/api/account/password', payload);
        setFormStatus(dom.passwordFormStatus, 'Password updated.');
        dom.passwordForm.reset();
        showToast('Settings saved');
    } catch (error) {
        setFormStatus(dom.passwordFormStatus, 'Unable to update password.', true);
    }
}

async function handlePortalPasswordSubmit(event) {
    event.preventDefault();
    if (!dom.portalPasswordForm) return;

    const formData = new FormData(dom.portalPasswordForm);
    const payload = {
        current_password: String(formData.get('current_password') || ''),
        password: String(formData.get('password') || ''),
        password_confirmation: String(formData.get('password_confirmation') || ''),
    };

    if (!payload.current_password || !payload.password || !payload.password_confirmation) {
        setFormStatus(dom.portalPasswordStatus, 'All password fields are required.', true);
        return;
    }
    if (payload.password !== payload.password_confirmation) {
        setFormStatus(dom.portalPasswordStatus, 'New passwords do not match.', true);
        return;
    }

    try {
        await api.put('/api/account/password', payload);
        setFormStatus(dom.portalPasswordStatus, 'Password updated.');
        dom.portalPasswordForm.reset();
        showToast('Settings saved');
    } catch (error) {
        setFormStatus(dom.portalPasswordStatus, getErrorMessage(error, 'Unable to update password.'), true);
    }
}

async function handlePortalSupportSubmit(event) {
    event.preventDefault();
    if (!dom.portalSupportForm) return;

    const formData = new FormData(dom.portalSupportForm);
    const problem = String(formData.get('problem') || '').trim();
    const message = String(formData.get('message') || '').trim();

    if (!problem || !message) {
        setFormStatus(dom.portalSupportStatus, 'Please fill in both support fields.', true);
        return;
    }

    try {
        await api.post('/api/portal/support', formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
        });

        setFormStatus(dom.portalSupportStatus, 'Support request sent.');
        showToast('Support request sent');
        dom.portalSupportForm.reset();
    } catch (error) {
        const messageText = getErrorMessage(error, 'Unable to send support request.');
        setFormStatus(dom.portalSupportStatus, messageText, true);
        showToast('Unable to send support request', true);
    }
}

async function handleLogout() {
    try {
        await api.post('/api/auth/logout');
    } catch (error) {
        // ignore logout errors
    }
    setToken(null);
    setRole('guest');
    setAuthState(false);
    applyStoredTheme();
}

async function handleLogoUpload(event) {
    event.preventDefault();
    if (!dom.logoUploadForm) return;

    const formData = new FormData(dom.logoUploadForm);
    const file = formData.get('logo');
    if (!file) return;

    if (dom.logoUploadStatus) {
        dom.logoUploadStatus.textContent = 'Uploading...';
    }

    try {
        await api.post('/api/brand/logo', formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
        });
        if (dom.logoUploadStatus) {
            dom.logoUploadStatus.textContent = 'Logo updated.';
        }
        dom.logoUploadForm.reset();
        await loadBrand();
        showToast('Settings saved');
    } catch (error) {
        if (dom.logoUploadStatus) {
            dom.logoUploadStatus.textContent = 'Upload failed. Please try again.';
        }
    }
}

const organisationBooleanSettings = new Set([
    'portal_show_jobs', 'portal_show_invoices', 'portal_show_proposals', 'portal_show_subscriptions',
    'portal_allow_invoice_payment', 'portal_allow_proposal_approval', 'show_today_overdue',
    'show_today_upcoming', 'show_today_invoices', 'show_today_proposals', 'ui_nav_labels', 'ui_animations',
]);
const organisationNumberSettings = new Set([
    'financial_year_start_month', 'invoice_payment_terms_days', 'default_tax_rate', 'proposal_validity_days',
    'session_timeout_minutes', 'mrr_target', 'revenue_target', 'overdue_warning_days', 'lead_inactivity_days',
]);

function applyOrganisationSettings(settings) {
    if (!dom.organisationSettingsForm) return;
    [...dom.organisationSettingsForm.elements].forEach((control) => {
        if (!control.name || !(control.name in settings)) return;
        if (control.type === 'checkbox') control.checked = Boolean(settings[control.name]);
        else if (control.type === 'radio') control.checked = control.value === settings[control.name];
        else control.value = settings[control.name] ?? '';
    });
    updateColourValueLabels();
}

function collectOrganisationSettings() {
    const formData = new FormData(dom.organisationSettingsForm);
    const payload = {};
    [...dom.organisationSettingsForm.elements].forEach((control) => {
        if (!control.name) return;
        if (organisationBooleanSettings.has(control.name)) payload[control.name] = control.checked;
        else if (organisationNumberSettings.has(control.name)) payload[control.name] = Number(formData.get(control.name) || 0);
        else payload[control.name] = String(formData.get(control.name) || '').trim();
    });
    return payload;
}

function updateColourValueLabels() {
    document.querySelectorAll('[data-colour-value]').forEach((label) => {
        const input = dom.organisationSettingsForm?.elements?.namedItem(label.dataset.colourValue);
        label.textContent = input?.value ? input.value.toUpperCase() : '';
    });
}

function handleOrganisationSettingsInput(event) {
    if (!event.target?.name) return;
    updateColourValueLabels();
    applyBrandPalette(collectOrganisationSettings());
    setFormStatus(dom.organisationSettingsStatus, 'Unsaved changes');
}

function applyColourPreset(button) {
    const form = dom.organisationSettingsForm;
    if (!form) return;
    form.elements.namedItem('primary_colour').value = button.dataset.presetPrimary;
    form.elements.namedItem('accent_colour').value = button.dataset.presetAccent;
    handleOrganisationSettingsInput({ target: form.elements.namedItem('primary_colour') });
}

async function loadOrganisationSettings() {
    if (!dom.organisationSettingsForm || state.role !== 'admin') return;
    setFormStatus(dom.organisationSettingsStatus, 'Loading settings…');
    try {
        const response = await api.get('/api/admin/organisation-settings');
        applyOrganisationSettings(response?.data?.data ?? {});
        setFormStatus(dom.organisationSettingsStatus, '');
    } catch (error) {
        setFormStatus(dom.organisationSettingsStatus, getErrorMessage(error, 'Unable to load CRM customisation.'), true);
    }
}

async function handleOrganisationSettingsSubmit(event) {
    event.preventDefault();
    if (!dom.organisationSettingsForm || state.role !== 'admin') return;
    const payload = collectOrganisationSettings();
    setFormStatus(dom.organisationSettingsStatus, 'Saving…');
    try {
        const response = await api.put('/api/admin/organisation-settings', payload);
        applyOrganisationSettings(response?.data?.data ?? {});
        setFormStatus(dom.organisationSettingsStatus, 'CRM customisation saved.');
        applyBrandPalette(payload);
        showToast('Customisation saved');
    } catch (error) {
        setFormStatus(dom.organisationSettingsStatus, getErrorMessage(error, 'Unable to save CRM customisation.'), true);
    }
}

function applyAdminMailSettings(payload) {
    if (!dom.smtp2goEnabled || !dom.smtp2goApiKeyMask || !dom.smtp2goApiKey) return;

    const enabled = Boolean(payload?.smtp2go_enabled);
    dom.smtp2goEnabled.value = enabled ? '1' : '0';
    dom.smtp2goApiKey.value = '';

    if (payload?.smtp2go_api_key_set) {
        const masked = payload?.smtp2go_api_key_masked || 'configured';
        dom.smtp2goApiKeyMask.textContent = `Stored API key: ${masked}`;
    } else {
        dom.smtp2goApiKeyMask.textContent = 'No API key saved yet.';
    }
}

function applyAdminInvoiceSettings(payload) {
    if (!dom.invoiceAccountName || !dom.invoiceSortCode || !dom.invoiceAccountNumber) return;

    dom.invoiceAccountName.value = payload?.account_name || '';
    dom.invoiceSortCode.value = payload?.sort_code || '';
    dom.invoiceAccountNumber.value = payload?.account_number || '';
}

async function loadAdminInvoiceSettings() {
    if (!dom.invoiceSettingsForm || state.role !== 'admin') return;
    setFormStatus(dom.invoiceSettingsStatus, '');

    try {
        const response = await api.get('/api/admin/invoice-settings');
        state.invoiceSettings = response?.data?.data ?? null;
        applyAdminInvoiceSettings(state.invoiceSettings);
    } catch (error) {
        setFormStatus(dom.invoiceSettingsStatus, 'Unable to load invoice settings.', true);
    }
}

async function loadAdminMailSettings() {
    if (!dom.smtp2goSettingsForm || state.role !== 'admin') return;
    setFormStatus(dom.smtp2goSettingsStatus, '');

    try {
        const response = await api.get('/api/admin/mail-settings');
        state.mailSettings = response?.data?.data ?? null;
        applyAdminMailSettings(state.mailSettings);
    } catch (error) {
        setFormStatus(dom.smtp2goSettingsStatus, 'Unable to load mail settings.', true);
    }
}

async function handleSmtp2goSettingsSubmit(event) {
    event.preventDefault();
    if (!dom.smtp2goSettingsForm || !dom.smtp2goEnabled || state.role !== 'admin') return;

    const formData = new FormData(dom.smtp2goSettingsForm);
    const enabled = String(formData.get('smtp2go_enabled') || '0') === '1';
    const apiKey = String(formData.get('smtp2go_api_key') || '').trim();

    if (enabled && !apiKey && !state.mailSettings?.smtp2go_api_key_set) {
        setFormStatus(dom.smtp2goSettingsStatus, 'API key is required when SMTP2GO is enabled.', true);
        return;
    }

    const payload = {
        smtp2go_enabled: enabled,
    };

    if (apiKey) {
        payload.smtp2go_api_key = apiKey;
    }

    try {
        const response = await api.put('/api/admin/mail-settings', payload);
        state.mailSettings = response?.data?.data ?? null;
        applyAdminMailSettings(state.mailSettings);
        setFormStatus(dom.smtp2goSettingsStatus, 'Mail settings updated.');
        showToast('Settings saved');
    } catch (error) {
        setFormStatus(dom.smtp2goSettingsStatus, getErrorMessage(error, 'Unable to update mail settings.'), true);
    }
}

async function handleInvoiceSettingsSubmit(event) {
    event.preventDefault();
    if (!dom.invoiceSettingsForm || state.role !== 'admin') return;

    const formData = new FormData(dom.invoiceSettingsForm);
    const accountName = String(formData.get('account_name') || '').trim();
    const sortCode = String(formData.get('sort_code') || '').trim();
    const accountNumber = String(formData.get('account_number') || '').trim();

    if (!accountName || !sortCode || !accountNumber) {
        setFormStatus(dom.invoiceSettingsStatus, 'All payment details are required.', true);
        return;
    }

    try {
        const response = await api.put('/api/admin/invoice-settings', {
            account_name: accountName,
            sort_code: sortCode,
            account_number: accountNumber,
        });
        state.invoiceSettings = response?.data?.data ?? null;
        applyAdminInvoiceSettings(state.invoiceSettings);
        setFormStatus(dom.invoiceSettingsStatus, 'Invoice settings updated.');
        showToast('Settings saved');
    } catch (error) {
        setFormStatus(dom.invoiceSettingsStatus, getErrorMessage(error, 'Unable to update invoice settings.'), true);
    }
}

function renderProposalTypeOptions() {
    if (!dom.proposalTypeSelect) return;

    const currentValue = dom.proposalTypeSelect.value;
    dom.proposalTypeSelect.innerHTML = '<option value="" selected disabled>Select proposal type</option>';

    (state.proposalFormSettings.types || []).forEach((type) => {
        const option = document.createElement('option');
        option.value = type.slug;
        option.textContent = type.label;
        dom.proposalTypeSelect.appendChild(option);
    });

    if (currentValue && [...dom.proposalTypeSelect.options].some((option) => option.value === currentValue)) {
        dom.proposalTypeSelect.value = currentValue;
    }

    renderProposalFormAnswers();
}

function getSelectedProposalType() {
    const slug = dom.proposalTypeSelect?.value || '';
    return (state.proposalFormSettings.types || []).find((type) => type.slug === slug) || null;
}

function renderProposalFormAnswers(existingAnswers = null) {
    if (!dom.proposalFormAnswers) return;

    const selectedType = getSelectedProposalType();
    const answersByKey = {};
    (existingAnswers || []).forEach((answer) => {
        answersByKey[answer.key] = answer.value;
    });

    dom.proposalFormAnswers.innerHTML = '';

    if (!selectedType) {
        dom.proposalFormAnswers.innerHTML = '<div class="form-hint">Select a proposal type to show its questions.</div>';
        return;
    }

    (selectedType.questions || []).forEach((question) => {
        const label = document.createElement('label');
        label.className = 'field';
        const requiredText = question.required ? ' *' : '';
        const value = answersByKey[question.key] ?? '';

        if (question.type === 'textarea') {
            label.innerHTML = `
                <span>${escapeHtml(question.label)}${requiredText}</span>
                <textarea name="form_answer_${escapeHtml(question.key)}" rows="3" ${question.required ? 'required' : ''}>${escapeHtml(String(value || ''))}</textarea>
            `;
        } else if (question.type === 'checkbox') {
            label.innerHTML = `
                <span>${escapeHtml(question.label)}</span>
                <select name="form_answer_${escapeHtml(question.key)}">
                    <option value="0"${value ? '' : ' selected'}>No</option>
                    <option value="1"${value ? ' selected' : ''}>Yes</option>
                </select>
            `;
        } else if (question.type === 'select') {
            const options = (question.options || []).map((option) => `<option value="${escapeHtml(option)}"${String(value) === String(option) ? ' selected' : ''}>${escapeHtml(option)}</option>`).join('');
            label.innerHTML = `
                <span>${escapeHtml(question.label)}${requiredText}</span>
                <select name="form_answer_${escapeHtml(question.key)}" ${question.required ? 'required' : ''}>
                    <option value="">Select</option>
                    ${options}
                </select>
            `;
        } else {
            const inputType = ['number', 'date'].includes(question.type) ? question.type : 'text';
            label.innerHTML = `
                <span>${escapeHtml(question.label)}${requiredText}</span>
                <input type="${inputType}" name="form_answer_${escapeHtml(question.key)}" value="${escapeHtml(String(value || ''))}" ${question.required ? 'required' : ''}>
            `;
        }

        dom.proposalFormAnswers.appendChild(label);
    });
}

async function loadAdminProposalForms() {
    if (!dom.proposalTypeSelect && !dom.proposalFormsEditor) return;

    try {
        const url = state.role === 'admin' ? '/api/admin/proposal-forms' : '/api/proposal-forms';
        const response = await api.get(url);
        state.proposalFormSettings = response?.data?.data ?? { types: [] };
        renderProposalTypeOptions();
        renderProposalFormsEditor();
    } catch (error) {
        if (dom.proposalFormsSettingsStatus && state.role === 'admin') {
            setFormStatus(dom.proposalFormsSettingsStatus, 'Unable to load proposal forms.', true);
        }
    }
}

function renderProposalFormsEditor() {
    if (!dom.proposalFormsEditor || state.role !== 'admin') return;

    dom.proposalFormsEditor.innerHTML = '';

    if (!(state.proposalFormSettings.types || []).length) {
        dom.proposalFormsEditor.innerHTML = '<div class="form-hint">No proposal forms yet. Click Add type to create one.</div>';
        return;
    }

    (state.proposalFormSettings.types || []).forEach((type, typeIndex) => {
        const row = document.createElement('button');
        row.type = 'button';
        row.className = 'btn btn-outline form-editor-list-item';
        row.dataset.action = 'edit-proposal-form-type';
        row.dataset.typeIndex = String(typeIndex);
        row.innerHTML = `
            <span class="form-editor-list-title">${escapeHtml(type.label || 'Untitled proposal form')}</span>
            <span class="form-editor-question-count">${escapeHtml(String((type.questions || []).length))} questions</span>
        `;
        dom.proposalFormsEditor.appendChild(row);
    });
}

function renderProposalFormEdit() {
    if (!dom.proposalFormEditEditor || state.role !== 'admin') return;

    const typeIndex = Number(state.editing.proposalFormTypeIndex);
    const proposalType = state.proposalFormSettings.types?.[typeIndex];

    if (!proposalType) {
        setActiveView('admin');
        return;
    }

    if (dom.proposalFormEditTitle) {
        dom.proposalFormEditTitle.textContent = `Edit ${proposalType.label || 'proposal form'}`;
    }
    if (dom.proposalFormEditLabel) {
        dom.proposalFormEditLabel.value = proposalType.label || '';
    }

    setFormStatus(dom.proposalFormEditStatus, '');
    dom.proposalFormEditEditor.innerHTML = '';

    (proposalType.questions || []).forEach((question, questionIndex) => {
        dom.proposalFormEditEditor.appendChild(buildProposalQuestionEditor(question, questionIndex));
    });

    if (!(proposalType.questions || []).length) {
        dom.proposalFormEditEditor.innerHTML = '<div class="form-hint">No questions yet. Click Add question to create one.</div>';
    }
}

function buildProposalQuestionEditor(question = {}, questionIndex = 0, removeAction = 'remove-proposal-question') {
    const row = document.createElement('div');
    row.className = 'line-item';
    row.dataset.questionIndex = String(questionIndex);
    row.innerHTML = `
        <input type="text" data-question-label placeholder="Question" value="${escapeHtml(question.label || '')}" required>
        <select data-question-type>
            ${['text', 'textarea', 'number', 'date', 'select', 'checkbox'].map((type) => `<option value="${type}"${(question.type || 'text') === type ? ' selected' : ''}>${type}</option>`).join('')}
        </select>
        <select data-question-required>
            <option value="0"${question.required ? '' : ' selected'}>Optional</option>
            <option value="1"${question.required ? ' selected' : ''}>Required</option>
        </select>
        <input type="text" data-question-options placeholder="Options, comma-separated" value="${escapeHtml((question.options || []).join(', '))}">
        <button type="button" class="btn btn-ghost btn-small" data-action="${removeAction}">Remove</button>
    `;

    return row;
}

function collectProposalFormsEditorPayload() {
    const types = [...(state.proposalFormSettings.types || [])];
    const typeIndex = Number(state.editing.proposalFormTypeIndex);
    const existingType = types[typeIndex] || {};
    const label = dom.proposalFormEditLabel?.value?.trim() || '';
    const questions = [];

    dom.proposalFormEditEditor?.querySelectorAll('[data-question-index]').forEach((questionRow, questionIndex) => {
        const questionLabel = questionRow.querySelector('[data-question-label]')?.value?.trim() || '';
        if (!questionLabel) return;

        const options = String(questionRow.querySelector('[data-question-options]')?.value || '')
            .split(',')
            .map((option) => option.trim())
            .filter(Boolean);

        questions.push({
            label: questionLabel,
            key: String(existingType.questions?.[questionIndex]?.key || '').length <= 100
                ? existingType.questions?.[questionIndex]?.key || ''
                : '',
            type: questionRow.querySelector('[data-question-type]')?.value || 'text',
            required: questionRow.querySelector('[data-question-required]')?.value === '1',
            options,
            sort_order: questionIndex,
        });
    });

    if (types[typeIndex]) {
        types[typeIndex] = {
            label,
            slug: existingType.slug || '',
            sort_order: typeIndex,
            questions,
        };
    }

    return { types };
}

async function handleProposalFormsSettingsSubmit(event) {
    event.preventDefault();
    if (!dom.proposalFormsSettingsForm || state.role !== 'admin') return;

    const payload = collectProposalFormsEditorPayload();
    if (!payload.types.length) {
        setFormStatus(dom.proposalFormEditStatus, 'At least one proposal type is required.', true);
        return;
    }

    const typeIndex = Number(state.editing.proposalFormTypeIndex);
    if (!payload.types[typeIndex]?.label) {
        setFormStatus(dom.proposalFormEditStatus, 'Proposal type name is required.', true);
        return;
    }

    try {
        const response = await api.put('/api/admin/proposal-forms', payload);
        state.proposalFormSettings = response?.data?.data ?? { types: [] };
        renderProposalTypeOptions();
        renderProposalFormsEditor();
        renderProposalFormEdit();
        setFormStatus(dom.proposalFormEditStatus, 'Proposal form updated.');
        showToast('Proposal form saved');
    } catch (error) {
        setFormStatus(dom.proposalFormEditStatus, getErrorMessage(error, 'Unable to update proposal form.'), true);
    }
}

async function loadAdminCustomerForms() {
    if (!dom.customerFormsEditor || state.role !== 'admin') return;

    try {
        const response = await api.get('/api/admin/customer-forms');
        state.customerFormSettings = response?.data?.data ?? { types: [] };
        renderCustomerFormsEditor();
    } catch (error) {
        setFormStatus(dom.customerFormsSettingsStatus, 'Unable to load customer forms.', true);
    }
}

function renderCustomerFormsEditor() {
    if (!dom.customerFormsEditor || state.role !== 'admin') return;
    dom.customerFormsEditor.innerHTML = '';

    if (!(state.customerFormSettings.types || []).length) {
        dom.customerFormsEditor.innerHTML = '<div class="form-hint">No customer forms yet. Click Add form to create one.</div>';
        return;
    }

    state.customerFormSettings.types.forEach((type, typeIndex) => {
        const row = document.createElement('button');
        row.type = 'button';
        row.className = 'btn btn-outline form-editor-list-item';
        row.dataset.action = 'edit-customer-form-type';
        row.dataset.typeIndex = String(typeIndex);
        row.innerHTML = `
            <span class="form-editor-list-title">${escapeHtml(type.label || 'Untitled customer form')}</span>
            <span class="form-editor-question-count">${escapeHtml(String((type.questions || []).length))} questions</span>
        `;
        dom.customerFormsEditor.appendChild(row);
    });
}

function renderCustomerFormEdit() {
    if (!dom.customerFormEditEditor || state.role !== 'admin') return;
    const typeIndex = Number(state.editing.customerFormTypeIndex);
    const formType = state.customerFormSettings.types?.[typeIndex];
    if (!formType) {
        setActiveView('admin');
        return;
    }

    if (dom.customerFormEditTitle) dom.customerFormEditTitle.textContent = `Edit ${formType.label || 'customer form'}`;
    if (dom.customerFormEditLabel) dom.customerFormEditLabel.value = formType.label || '';
    setFormStatus(dom.customerFormEditStatus, '');
    dom.customerFormEditEditor.innerHTML = '';

    (formType.questions || []).forEach((question, questionIndex) => {
        dom.customerFormEditEditor.appendChild(buildProposalQuestionEditor(question, questionIndex, 'remove-customer-form-question'));
    });
    if (!(formType.questions || []).length) {
        dom.customerFormEditEditor.innerHTML = '<div class="form-hint">No questions yet. Click Add question to create one.</div>';
    }
}

function collectCustomerFormsEditorPayload() {
    const types = [...(state.customerFormSettings.types || [])];
    const typeIndex = Number(state.editing.customerFormTypeIndex);
    const existingType = types[typeIndex] || {};
    const label = dom.customerFormEditLabel?.value?.trim() || '';
    const questions = [];

    dom.customerFormEditEditor?.querySelectorAll('[data-question-index]').forEach((questionRow, questionIndex) => {
        const questionLabel = questionRow.querySelector('[data-question-label]')?.value?.trim() || '';
        if (!questionLabel) return;
        const options = String(questionRow.querySelector('[data-question-options]')?.value || '')
            .split(',').map((option) => option.trim()).filter(Boolean);
        questions.push({
            label: questionLabel,
            key: String(existingType.questions?.[questionIndex]?.key || '').length <= 100
                ? existingType.questions?.[questionIndex]?.key || ''
                : '',
            type: questionRow.querySelector('[data-question-type]')?.value || 'text',
            required: questionRow.querySelector('[data-question-required]')?.value === '1',
            options,
            sort_order: questionIndex,
        });
    });

    if (types[typeIndex]) {
        types[typeIndex] = { label, slug: existingType.slug || '', sort_order: typeIndex, questions };
    }

    return { types };
}

async function handleCustomerFormsSettingsSubmit(event) {
    event.preventDefault();
    if (!dom.customerFormsSettingsForm || state.role !== 'admin') return;
    const payload = collectCustomerFormsEditorPayload();
    const typeIndex = Number(state.editing.customerFormTypeIndex);
    if (!payload.types[typeIndex]?.label) {
        setFormStatus(dom.customerFormEditStatus, 'Customer form name is required.', true);
        return;
    }

    try {
        const response = await api.put('/api/admin/customer-forms', payload);
        state.customerFormSettings = response?.data?.data ?? { types: [] };
        renderCustomerFormsEditor();
        renderCustomerFormEdit();
        setFormStatus(dom.customerFormEditStatus, 'Customer form updated.');
        showToast('Customer form saved');
    } catch (error) {
        setFormStatus(dom.customerFormEditStatus, getErrorMessage(error, 'Unable to update customer form.'), true);
    }
}

function renderStaffUsers() {
    if (!dom.staffUsersTable) return;
    resetTable(dom.staffUsersTable);

    if (!state.staffUsers.length) {
        const emptyRow = document.createElement('div');
        emptyRow.className = 'table-row table-empty staff-users';
        emptyRow.innerHTML = '<span>No staff users yet.</span><span></span><span></span><span></span>';
        dom.staffUsersTable.appendChild(emptyRow);
        return;
    }

    state.staffUsers.forEach((user) => {
        const row = document.createElement('div');
        row.className = 'table-row staff-users';
        row.innerHTML = `
            <span><button class="staff-user-link" type="button" data-action="view-staff-user" data-id="${user.id}">${escapeHtml(user.name || '')}</button></span>
            <span>${formatEmailLink(user.email, '')}</span>
            <span>${formatDate(user.created_at)}</span>
            <div class="row-actions">
                <button class="btn btn-outline btn-small" type="button" data-action="view-staff-user" data-id="${user.id}">View</button>
                <button class="btn btn-outline btn-small customer-form-delete" type="button" data-action="delete-staff-user" data-id="${user.id}">Delete</button>
            </div>
        `;
        dom.staffUsersTable.appendChild(row);
    });
}

async function loadStaffUsers() {
    if (!dom.staffUsersTable || !canManageOperations()) return;
    setFormStatus(dom.staffUserFormStatus, '');
    resetTable(dom.staffUsersTable);

    const loadingRow = document.createElement('div');
    loadingRow.className = 'table-row table-empty staff-users';
    loadingRow.innerHTML = '<span>Loading staff users...</span><span></span><span></span><span></span>';
    dom.staffUsersTable.appendChild(loadingRow);

    try {
        const response = await api.get('/api/admin/staff-users');
        state.staffUsers = response?.data?.data ?? [];
        renderStaffUsers();
        populateTaskSelects();
    } catch (error) {
        state.staffUsers = [];
        const emptyRow = document.createElement('div');
        emptyRow.className = 'table-row table-empty staff-users';
        emptyRow.innerHTML = '<span>Unable to load staff users.</span><span></span><span></span><span></span>';
        resetTable(dom.staffUsersTable);
        dom.staffUsersTable.appendChild(emptyRow);
    }
}

function closeStaffUserDetail() {
    if (dom.staffUserDetailModal) dom.staffUserDetailModal.hidden = true;
    if (dom.staffUserDetailContent) dom.staffUserDetailContent.innerHTML = '';
}

function renderStaffUserDetail(data) {
    if (!dom.staffUserDetailModal || !dom.staffUserDetailContent) return;
    const user = data?.user || {};
    const summary = data?.summary || {};
    const tasks = Array.isArray(data?.recent_tasks) ? data.recent_tasks : [];
    if (dom.staffUserDetailTitle) dom.staffUserDetailTitle.textContent = user.name || 'Staff overview';
    if (dom.staffUserDetailSubtitle) dom.staffUserDetailSubtitle.textContent = `${user.email || ''} · Staff since ${formatDate(user.created_at)}`;

    const stats = [
        ['Active tasks', Number(summary.pending_tasks || 0) + Number(summary.in_progress_tasks || 0)],
        ['Completed tasks', summary.completed_tasks || 0],
        ['Total hours', `${Number(summary.total_hours || 0).toFixed(2)}h`],
        ['Overdue tasks', summary.overdue_tasks || 0],
        ['Completed this month', summary.completed_this_month || 0],
        ['Hours this month', `${Number(summary.hours_this_month || 0).toFixed(2)}h`],
        ['Pending', summary.pending_tasks || 0],
        ['In progress', summary.in_progress_tasks || 0],
    ];
    const taskRows = tasks.map((task) => `
        <div class="staff-recent-task">
            <span><strong>${escapeHtml(task.title || 'Task')}</strong><small>${escapeHtml(task.job?.customer_name || task.job?.description || 'No linked job')}</small></span>
            <span>${escapeHtml(String(task.status || '').replace('_', ' '))}</span>
            <span>${formatTaskTime(task)}</span>
            <span>${task.completed_at ? formatDate(task.completed_at) : formatDate(task.due_date)}</span>
        </div>
    `).join('');

    dom.staffUserDetailContent.innerHTML = `
        <div class="staff-overview-grid">${stats.map(([label, value]) => `<div class="staff-overview-stat"><span>${escapeHtml(label)}</span><strong>${escapeHtml(String(value))}</strong></div>`).join('')}</div>
        <div class="staff-recent-tasks"><div class="card-title">Recent tasks</div>${taskRows || '<div class="form-hint">No tasks assigned yet.</div>'}</div>
    `;
    dom.staffUserDetailModal.hidden = false;
}

async function openStaffUserDetail(userId) {
    if (!userId || !dom.staffUserDetailModal || !dom.staffUserDetailContent) return;
    dom.staffUserDetailModal.hidden = false;
    dom.staffUserDetailContent.innerHTML = '<div class="form-hint">Loading staff overview...</div>';
    try {
        const response = await api.get(`/api/admin/staff-users/${userId}`);
        renderStaffUserDetail(response?.data?.data || {});
    } catch (error) {
        dom.staffUserDetailContent.innerHTML = `<div class="form-error">${escapeHtml(getErrorMessage(error, 'Unable to load staff overview.'))}</div>`;
    }
}

async function handleStaffUserAction(event) {
    const button = event.target.closest('[data-action]');
    if (!button) return;
    const userId = Number(button.dataset.id);
    if (!userId) return;

    if (button.dataset.action === 'view-staff-user') {
        await openStaffUserDetail(userId);
        return;
    }

    if (button.dataset.action === 'delete-staff-user') {
        const user = state.staffUsers.find((item) => Number(item.id) === userId);
        if (!window.confirm(`Delete ${user?.name || 'this staff user'}? This cannot be undone.`)) return;
        try {
            await api.delete(`/api/admin/staff-users/${userId}`);
            closeStaffUserDetail();
            showToast('Staff user deleted');
            await Promise.all([loadStaffUsers(), loadStaffTracking()]);
        } catch (error) {
            setFormStatus(dom.staffUserFormStatus, getErrorMessage(error, 'Unable to delete staff user.'), true);
        }
    }
}

async function handleStaffUserSubmit(event) {
    event.preventDefault();
    if (!dom.staffUserForm) return;

    const formData = new FormData(dom.staffUserForm);
    const payload = {
        name: String(formData.get('name') || '').trim(),
        email: String(formData.get('email') || '').trim(),
        password: String(formData.get('password') || ''),
    };

    if (!payload.name || !payload.email || !payload.password) {
        setFormStatus(dom.staffUserFormStatus, 'Name, email, and password are required.', true);
        return;
    }

    try {
        await api.post('/api/admin/staff-users', payload);
        dom.staffUserForm.reset();
        setFormStatus(dom.staffUserFormStatus, 'Staff user created.');
        await loadStaffUsers();
    } catch (error) {
        setFormStatus(dom.staffUserFormStatus, getErrorMessage(error, 'Unable to create staff user.'), true);
    }
}

function populateCustomerSelects(customers) {
    const selects = [dom.jobCustomerSelect, dom.subscriptionCustomerSelect, dom.proposalCustomerSelect, dom.invoiceCustomerSelect, dom.opportunityCustomerSelect, dom.seoReportCustomerSelect, dom.socialReportCustomerSelect];
    selects.forEach((select) => {
        if (!select) return;
        const currentValue = select.value;
        select.innerHTML = '';
        const placeholder = document.createElement('option');
        placeholder.value = '';
        placeholder.textContent = 'Select customer';
        placeholder.disabled = true;
        placeholder.selected = true;
        select.appendChild(placeholder);
        customers.forEach((customer) => {
            const option = document.createElement('option');
            option.value = customer.id;
            option.textContent = customer.name;
            select.appendChild(option);
        });
        if (currentValue) {
            select.value = currentValue;
        }
    });
}

function populateCustomerFilterSelects(customers) {
    const selects = [dom.jobsFilterCustomer, dom.subscriptionsFilterCustomer, dom.proposalsFilterCustomer, dom.invoicesFilterCustomer, dom.seoReportsFilterCustomer, dom.socialReportsFilterCustomer];
    selects.forEach((select) => {
        if (!select) return;
        const currentValue = select.value || 'all';
        select.innerHTML = '';
        const placeholder = document.createElement('option');
        placeholder.value = 'all';
        placeholder.textContent = 'All customers';
        select.appendChild(placeholder);
        customers.forEach((customer) => {
            const option = document.createElement('option');
            option.value = customer.id;
            option.textContent = customer.name;
            select.appendChild(option);
        });
        select.value = currentValue;
    });
}

function getCustomerName(id) {
    const source = state.customerOptions.length ? state.customerOptions : state.customers;
    return source.find((customer) => customer.id === id)?.name || 'Unknown';
}

function populateOpportunityCustomerSelect() {
    populateCustomerSelects(state.customerOptions.length ? state.customerOptions : state.customers);
}

async function loadOpportunitySummary() {
    try {
        const response = await api.get('/api/revenue-opportunities/summary');
        const data = response?.data ?? {};
        if (dom.dashboardPotentialMrr) dom.dashboardPotentialMrr.textContent = formatCurrency(Number(data.potential_mrr || 0));
        if (dom.dashboardOpportunityValue) dom.dashboardOpportunityValue.textContent = formatCurrency(Number(data.pipeline_project_value || 0));
        if (dom.dashboardOpportunityCount) dom.dashboardOpportunityCount.textContent = String(data.open_count || 0);
        if (dom.opportunityPotentialMrr) dom.opportunityPotentialMrr.textContent = formatCurrency(Number(data.potential_mrr || 0));
        if (dom.opportunityWeightedMrr) dom.opportunityWeightedMrr.textContent = formatCurrency(Number(data.weighted_mrr || 0));
        if (dom.opportunityProjectValue) dom.opportunityProjectValue.textContent = formatCurrency(Number(data.pipeline_project_value || 0));
        if (dom.opportunityRenewals) dom.opportunityRenewals.textContent = String(data.renewals_due_30_days || 0);
    } catch (error) {
        [dom.dashboardPotentialMrr, dom.dashboardOpportunityValue, dom.dashboardOpportunityCount].forEach((element) => {
            if (element) element.textContent = '--';
        });
    }
}

async function loadLeadDiscoveryData() {
    if (!dom.discoveredLeadsTable || !dom.leadDiscoveryRuns) return;
    try {
        const [leadsResponse, runsResponse, contactorsResponse] = await Promise.all([
            api.get('/api/businesses', { params: {
                source: 'google_places',
                contacted: state.showingContactedLeads ? 1 : 0,
                contacted_by_user_id: state.showingContactedLeads && state.contactedLeadUser !== 'all'
                    ? state.contactedLeadUser
                    : undefined,
                per_page: 100,
            } }),
            api.get('/api/lead-discovery', { params: { per_page: 20 } }),
            state.showingContactedLeads ? api.get('/api/businesses/contactors') : Promise.resolve(null),
        ]);
        state.discoveredLeads = leadsResponse?.data?.data || [];
        state.leadDiscoveryRuns = runsResponse?.data?.data || [];
        if (state.showingContactedLeads) {
            state.contactedLeadUsers = contactorsResponse?.data?.data || [];
        }
        renderDiscoveredLeads();
        renderDiscoveryRuns();
        if (state.view === 'lead-discovery' && state.leadDiscoveryRuns.some((run) => ['pending', 'running'].includes(run.status))) {
            window.setTimeout(loadLeadDiscoveryData, 3000);
        }
    } catch (error) {
        showToast(getErrorMessage(error, 'Unable to load discovered leads.'), true);
    }
}

function renderDiscoveredLeads() {
    if (dom.discoveredLeadsTitle) dom.discoveredLeadsTitle.textContent = state.showingContactedLeads ? 'Contacted leads' : 'Discovered leads';
    if (dom.discoveredLeadsSubtitle) dom.discoveredLeadsSubtitle.textContent = state.showingContactedLeads ? 'Leads that have already been contacted.' : 'External businesses ready for review and conversion.';
    if (dom.leadDiscoveryContacted) {
        dom.leadDiscoveryContacted.textContent = state.showingContactedLeads ? 'Discovered leads' : 'Contacted';
        dom.leadDiscoveryContacted.classList.toggle('btn-primary', state.showingContactedLeads);
        dom.leadDiscoveryContacted.classList.toggle('btn-outline', !state.showingContactedLeads);
    }
    renderContactedLeadUserFilter();
    resetTable(dom.discoveredLeadsTable);
    if (!state.discoveredLeads.length) {
        const row = document.createElement('div');
        row.className = 'table-row table-empty discovered-leads';
        row.innerHTML = `<span>${state.showingContactedLeads ? 'No contacted leads yet.' : 'No external leads discovered yet.'}</span><span></span><span></span><span></span><span></span>`;
        dom.discoveredLeadsTable.appendChild(row);
        return;
    }
    state.discoveredLeads.forEach((lead) => {
        const row = document.createElement('div');
        row.className = 'table-row discovered-leads';
        const website = lead.website_url ? `<a href="${escapeHtml(lead.website_url)}" target="_blank" rel="noopener">${escapeHtml(new URL(lead.website_url).hostname)}</a>` : '<span class="text-muted">No website</span>';
        const contactedBy = lead.contacted_by?.name
            ? `Contacted by ${escapeHtml(lead.contacted_by.name)}`
            : 'Contacted · user not recorded';
        const contactedAction = state.showingContactedLeads
            ? `<span class="lead-contacted-label">${contactedBy}</span>`
            : `<button class="btn btn-primary lead-contacted-button" type="button" data-lead-contacted="${escapeHtml(lead.id)}">Contacted</button>`;
        row.innerHTML = `<span><button class="lead-business-link" type="button" data-lead-view="${escapeHtml(lead.id)}">${escapeHtml(lead.name)}</button><small>${escapeHtml(lead.address || '')}</small></span><span>${website}</span><span>${lead.google_rating ? `${escapeHtml(lead.google_rating)} ★ (${escapeHtml(lead.google_review_count || 0)})` : '--'}</span><span>${contactedAction}</span><span class="lead-row-actions"><button class="btn btn-danger lead-row-delete" type="button" data-lead-delete="${escapeHtml(lead.id)}">Delete</button></span>`;
        dom.discoveredLeadsTable.appendChild(row);
    });
}

function renderContactedLeadUserFilter() {
    if (dom.leadContactedFilters) {
        dom.leadContactedFilters.hidden = !state.showingContactedLeads;
    }
    if (!dom.leadContactedUserFilter || !state.showingContactedLeads) return;

    const selectedUserExists = state.contactedLeadUsers.some((user) => String(user.id) === String(state.contactedLeadUser));
    if (state.contactedLeadUser !== 'all' && !selectedUserExists) {
        state.contactedLeadUser = 'all';
    }

    dom.leadContactedUserFilter.innerHTML = [
        '<option value="all">All users</option>',
        ...state.contactedLeadUsers.map((user) => `<option value="${escapeHtml(user.id)}">${escapeHtml(user.name || 'Unnamed user')}</option>`),
    ].join('');
    dom.leadContactedUserFilter.value = String(state.contactedLeadUser);
}

function renderDiscoveryRuns() {
    resetTable(dom.leadDiscoveryRuns);
    if (!state.leadDiscoveryRuns.length) {
        const row = document.createElement('div');
        row.className = 'table-row table-empty discovery-runs';
        row.innerHTML = '<span>No discovery searches yet.</span><span></span><span></span><span></span><span></span><span></span>';
        dom.leadDiscoveryRuns.appendChild(row);
        return;
    }
    state.leadDiscoveryRuns.forEach((run) => {
        const row = document.createElement('div');
        row.className = 'table-row discovery-runs';
        const failure = run.failure_message ? `<small>${escapeHtml(run.failure_message)}</small>` : '';
        row.innerHTML = `<span><strong>${escapeHtml(run.query)}</strong><small>${escapeHtml(run.location)}</small></span><span><span class="badge">${escapeHtml(run.status)}</span>${failure}</span><span>${run.results_found}</span><span>${run.leads_created}</span><span>${run.leads_updated}</span><span>${formatDate(run.started_at || run.created_at)}</span><span><button class="btn btn-danger" type="button" data-discovery-delete="${escapeHtml(run.id)}">Delete</button></span>`;
        dom.leadDiscoveryRuns.appendChild(row);
    });
}

async function handleDiscoveredLeadAction(event) {
    const contactedButton = event.target.closest('[data-lead-contacted]');
    const deleteButton = event.target.closest('[data-lead-delete]');
    const viewButton = event.target.closest('[data-lead-view]');
    try {
        if (viewButton) {
            openLeadDetail(viewButton.dataset.leadView);
            return;
        } else if (contactedButton) {
            contactedButton.disabled = true;
            await api.patch(`/api/businesses/${contactedButton.dataset.leadContacted}/contacted`, { contacted: true });
            showToast('Lead moved to contacted leads.');
        } else if (deleteButton) {
            if (!window.confirm('Delete this lead? This will remove it from the lead list.')) return;
            deleteButton.disabled = true;
            await api.delete(`/api/businesses/${deleteButton.dataset.leadDelete}`);
            showToast('Lead deleted.');
        } else return;
        await loadLeadDiscoveryData();
    } catch (error) {
        if (contactedButton) contactedButton.disabled = false;
        showToast(getErrorMessage(error, 'Unable to update the lead.'), true);
        await loadLeadDiscoveryData();
    }
}

async function handleDiscoveryRunAction(event) {
    const button = event.target.closest('[data-discovery-delete]');
    if (!button || !window.confirm('Delete this discovery activity? Imported leads will be kept.')) return;
    button.disabled = true;
    try {
        await api.delete(`/api/lead-discovery/${button.dataset.discoveryDelete}`);
        showToast('Discovery activity deleted.');
        await loadLeadDiscoveryData();
    } catch (error) {
        button.disabled = false;
        showToast(getErrorMessage(error, 'Unable to delete discovery activity.'), true);
    }
}

function openLeadDetail(leadId) {
    if (!leadId) return;
    state.currentLead = { id: leadId };
    setActiveView('lead-detail');
}

async function loadLeadDetail(leadId) {
    try {
        const response = await api.get(`/api/businesses/${leadId}/intelligence`);
        const intelligence = response?.data?.data || {};
        state.currentLead = intelligence.lead || { id: leadId };
        state.currentLead.intelligence = intelligence;
        renderLeadDetail(intelligence);
        if ((intelligence.audit_history || []).some((audit) => ['pending', 'running'].includes(audit.status)) && state.view === 'lead-detail') {
            window.setTimeout(() => loadLeadDetail(leadId), 5000);
        }
    } catch (error) {
        showToast(getErrorMessage(error, 'Unable to load lead intelligence.'), true);
    }
}

function renderLeadDetail(intelligence) {
    const lead = intelligence.lead || {};
    const audit = intelligence.latest_audit || null;
    if (dom.leadDetailTitle) dom.leadDetailTitle.textContent = lead.name || 'Lead';
    if (dom.leadDetailCategory) dom.leadDetailCategory.textContent = lead.primary_category ? lead.primary_category.replaceAll('_', ' ') : 'Discovered business';
    if (dom.leadDetailWebsite) dom.leadDetailWebsite.innerHTML = lead.website_url ? `<a href="${escapeHtml(lead.website_url)}" target="_blank" rel="noopener">${escapeHtml(lead.website_url)}</a>` : '--';
    if (dom.leadDetailPhone) dom.leadDetailPhone.textContent = lead.phone || '--';
    if (dom.leadDetailAddress) dom.leadDetailAddress.textContent = lead.address || '--';
    if (dom.leadDetailGoogle) dom.leadDetailGoogle.innerHTML = lead.google_maps_url ? `<a href="${escapeHtml(lead.google_maps_url)}" target="_blank" rel="noopener">${lead.google_rating ? `${escapeHtml(lead.google_rating)} ★ · ${escapeHtml(lead.google_review_count || 0)} reviews` : 'Open Google Maps'}</a>` : '--';
    if (dom.leadDetailContacted) dom.leadDetailContacted.textContent = lead.contacted ? 'Contacted ✓' : 'Mark contacted';
    if (dom.leadDetailConvert) { dom.leadDetailConvert.disabled = Boolean(lead.customer_id); dom.leadDetailConvert.textContent = lead.customer_id ? 'Converted' : 'Convert to customer'; }
    if (dom.leadDetailAudit) dom.leadDetailAudit.disabled = !lead.website_url;

    dom.leadDetailScores?.querySelectorAll('[data-score]').forEach((element) => {
        const value = audit?.scores?.[element.dataset.score];
        element.textContent = value === null || value === undefined ? '--' : `${Math.round(Number(value))}/100`;
    });
    if (dom.leadDetailAuditDate) dom.leadDetailAuditDate.textContent = audit ? `${audit.status} · ${formatDateWithYear(audit.completed_at || audit.created_at)}` : 'No audit has been completed yet.';
    renderLeadAuditFacts(audit);
    renderLeadFindings(audit?.findings || []);
    renderLeadAuditHistory(intelligence.audit_history || []);
    if (dom.pageTitle) dom.pageTitle.textContent = lead.name || 'Lead Intelligence';
    if (dom.pageSubtitle) dom.pageSubtitle.textContent = 'Website issues, recommendations, and sales opportunities.';
}

function renderLeadAuditFacts(audit) {
    if (!dom.leadDetailFacts) return;
    if (!audit) { dom.leadDetailFacts.innerHTML = '<div class="table-empty">Run a website audit to generate detailed intelligence.</div>'; return; }
    const seo = audit.seo || {};
    const performance = audit.performance || {};
    const security = audit.security || {};
    const facts = [
        ['Meta title', seo.meta_title || 'Missing'], ['Meta description', seo.meta_description || 'Missing'],
        ['Broken links', seo.broken_link_count ?? '--'], ['Images missing alt text', seo.images_missing_alt ?? '--'],
        ['Sitemap', seo.has_sitemap ? 'Found' : 'Missing'], ['Robots.txt', seo.has_robots_txt ? 'Found' : 'Missing'],
        ['Page size', performance.page_size_bytes ? `${(Number(performance.page_size_bytes) / 1048576).toFixed(2)} MB` : '--'],
        ['Response time', performance.response_time_ms ? `${performance.response_time_ms} ms` : '--'],
        ['HTTPS', security.uses_https ? 'Enabled' : 'Missing'], ['SSL certificate', security.ssl_valid ? 'Valid' : 'Issue detected'],
        ['Server technology', security.server_technology || 'Not detected'], ['Schema items', seo.schema_item_count ?? '--'],
    ];
    dom.leadDetailFacts.innerHTML = facts.map(([label, value]) => `<div class="lead-audit-fact"><span class="meta-label">${escapeHtml(label)}</span><strong>${escapeHtml(value)}</strong></div>`).join('');
}

function renderLeadFindings(findings) {
    if (!dom.leadDetailFindings) return;
    const issues = findings.filter((finding) => !['passed', 'pass'].includes(String(finding.status).toLowerCase()));
    if (!issues.length) { dom.leadDetailFindings.innerHTML = '<div class="table-empty">No actionable issues were found in the latest completed audit.</div>'; return; }
    const rank = { critical: 0, high: 1, medium: 2, low: 3, info: 4 };
    issues.sort((a, b) => (rank[a.severity] ?? 5) - (rank[b.severity] ?? 5));
    dom.leadDetailFindings.innerHTML = issues.map((finding) => `<article class="lead-finding severity-${escapeHtml(finding.severity)}"><div class="lead-finding-head"><div><strong>${escapeHtml(finding.title)}</strong><div class="lead-finding-category">${escapeHtml(finding.category)} issue</div></div><input class="lead-finding-checkbox" type="checkbox" data-finding-resolved="${escapeHtml(finding.id)}" aria-label="Mark ${escapeHtml(finding.title)} as resolved" ${finding.status === 'resolved' ? 'checked' : ''}></div>${finding.description ? `<p><strong>Why it matters:</strong> ${escapeHtml(finding.description)}</p>` : ''}${finding.recommendation ? `<p class="recommendation"><strong>Recommended improvement:</strong> ${escapeHtml(finding.recommendation)}</p>` : ''}</article>`).join('');
}

async function handleLeadFindingChange(event) {
    const checkbox = event.target.closest('[data-finding-resolved]');
    if (!checkbox) return;
    checkbox.disabled = true;
    try {
        await api.patch(`/api/audit-findings/${checkbox.dataset.findingResolved}`, { resolved: checkbox.checked });
    } catch (error) {
        checkbox.checked = !checkbox.checked;
        showToast(getErrorMessage(error, 'Unable to update this issue.'), true);
    } finally {
        checkbox.disabled = false;
    }
}

function renderLeadAuditHistory(history) {
    if (!dom.leadDetailHistory) return;
    resetTable(dom.leadDetailHistory);
    if (!history.length) { const row = document.createElement('div'); row.className = 'table-row table-empty lead-audit-history'; row.innerHTML = '<span>No audit history yet.</span><span></span><span></span><span></span><span></span><span></span><span></span>'; dom.leadDetailHistory.appendChild(row); return; }
    history.forEach((audit) => {
        const row = document.createElement('div'); row.className = 'table-row lead-audit-history';
        row.innerHTML = `<span>${formatDateWithYear(audit.completed_at || audit.created_at)}</span><span><span class="pill outline">${escapeHtml(audit.status)}</span></span>${['overall','seo','performance','accessibility','security'].map((key) => `<span>${audit.scores?.[key] ?? '--'}</span>`).join('')}`;
        dom.leadDetailHistory.appendChild(row);
    });
}

async function handleLeadDetailAction(action) {
    const lead = state.currentLead;
    if (!lead?.id) return;
    try {
        if (action === 'back') return setActiveView('lead-discovery');
        if (action === 'contacted') await api.patch(`/api/businesses/${lead.id}/contacted`, { contacted: !lead.contacted });
        if (action === 'convert') { if (!window.confirm('Convert this lead into a CRM customer?')) return; await api.post(`/api/businesses/${lead.id}/convert`); state.customers = []; state.customerOptions = []; showToast('Lead converted to a customer.'); }
        if (action === 'audit') { await api.post(`/api/businesses/${lead.id}/audit`); showToast('Website audit queued.'); }
        if (action === 'delete') { if (!window.confirm('Delete this lead?')) return; await api.delete(`/api/businesses/${lead.id}`); state.currentLead = null; showToast('Lead deleted.'); return setActiveView('lead-discovery'); }
        await loadLeadDetail(lead.id);
    } catch (error) { showToast(getErrorMessage(error, 'Unable to update the lead.'), true); }
}

async function handleLeadDiscoverySubmit(event) {
    event.preventDefault();
    const form = new FormData(dom.leadDiscoveryForm);
    const submit = dom.leadDiscoveryForm.querySelector('button[type="submit"]');
    submit.disabled = true;
    setFormStatus(dom.leadDiscoveryStatus, 'Queueing business search...');
    try {
        await api.post('/api/lead-discovery', {
            query: form.get('query'), location: form.get('location'), limit: Number(form.get('limit')),
            auto_audit: form.get('auto_audit') === 'on',
        });
        setFormStatus(dom.leadDiscoveryStatus, 'Search queued. Keep the queue worker running; results will appear automatically.');
        showToast('External lead discovery queued.');
        await loadLeadDiscoveryData();
    } catch (error) {
        setFormStatus(dom.leadDiscoveryStatus, getErrorMessage(error, 'Unable to start lead discovery.'), true);
    } finally {
        submit.disabled = false;
    }
}

async function loadRevenueOpportunities() {
    if (!dom.opportunitiesTable) return;
    resetTable(dom.opportunitiesTable);
    const loading = document.createElement('div');
    loading.className = 'table-row table-empty opportunities';
    loading.innerHTML = '<span>Loading opportunities...</span><span></span><span></span><span></span><span></span><span></span><span></span>';
    dom.opportunitiesTable.appendChild(loading);
    try {
        const query = buildQuery({
            per_page: 100,
            status: state.filters.revenueOpportunities.status === 'all' ? null : state.filters.revenueOpportunities.status,
            type: state.filters.revenueOpportunities.type === 'all' ? null : state.filters.revenueOpportunities.type,
        });
        const response = await api.get(`/api/revenue-opportunities${query}`);
        state.revenueOpportunities = response?.data?.data ?? [];
        renderRevenueOpportunities();
        await loadOpportunitySummary();
    } catch (error) {
        resetTable(dom.opportunitiesTable);
        const empty = document.createElement('div');
        empty.className = 'table-row table-empty opportunities';
        empty.innerHTML = '<span>Unable to load opportunities.</span><span></span><span></span><span></span><span></span><span></span><span></span>';
        dom.opportunitiesTable.appendChild(empty);
    }
}

function renderRevenueOpportunities() {
    if (!dom.opportunitiesTable) return;
    resetTable(dom.opportunitiesTable);
    if (!state.revenueOpportunities.length) {
        const empty = document.createElement('div');
        empty.className = 'table-row table-empty opportunities';
        empty.innerHTML = '<span>No opportunities found.</span><span></span><span></span><span></span><span></span><span></span><span></span>';
        dom.opportunitiesTable.appendChild(empty);
        return;
    }
    state.revenueOpportunities.forEach((opportunity) => {
        const row = document.createElement('div');
        const selected = state.selectedOpportunityIds.has(opportunity.id);
        row.className = `table-row opportunities${state.opportunityBulkEdit ? ' opportunity-bulk-row' : ''}${selected ? ' selected' : ''}`;
        if (state.opportunityBulkEdit) row.dataset.opportunitySelectRow = opportunity.id;
        const customer = escapeHtml(opportunity.customer?.name || getCustomerName(opportunity.customer_id));
        const customerCell = state.opportunityBulkEdit
            ? `<label class="opportunity-select-control"><input type="checkbox" data-opportunity-select="${opportunity.id}" ${selected ? 'checked' : ''}><span>${customer}</span></label>`
            : customer;
        const actions = state.opportunityBulkEdit
            ? '<span class="text-muted">Click row to select</span>'
            : `<div class="row-actions"><button class="btn btn-outline btn-small" data-action="edit" data-id="${opportunity.id}">Edit</button>${opportunity.status !== 'won' ? `<button class="btn btn-primary btn-small" data-action="won" data-id="${opportunity.id}">Won</button>` : ''}<button class="btn btn-outline btn-small" data-action="follow-up" data-id="${opportunity.id}">Follow up</button><button class="btn btn-outline btn-small opportunity-delete" data-action="delete" data-id="${opportunity.id}">Delete</button></div>`;
        row.innerHTML = `
            <span>${customerCell}</span>
            <span><strong>${escapeHtml(opportunity.type_label)}</strong><small>${escapeHtml(opportunity.title)}</small></span>
            <span><span class="pill ${opportunity.status === 'won' ? 'success' : 'outline'}">${escapeHtml(opportunity.status)}</span></span>
            <span>${formatCurrency(Number(opportunity.estimated_project_value || 0))}</span>
            <span>${formatCurrency(Number(opportunity.estimated_monthly_revenue || 0))}</span>
            <span>${formatDate(opportunity.next_action_at)}</span>
            ${actions}
        `;
        dom.opportunitiesTable.appendChild(row);
    });
    updateOpportunityBulkControls();
}

function updateOpportunityBulkControls() {
    const count = state.selectedOpportunityIds.size;
    if (dom.opportunitiesBulkEdit) dom.opportunitiesBulkEdit.textContent = state.opportunityBulkEdit ? 'Cancel' : 'Bulk Edit';
    if (dom.opportunitiesBulkDelete) {
        dom.opportunitiesBulkDelete.hidden = !state.opportunityBulkEdit;
        dom.opportunitiesBulkDelete.disabled = count === 0;
        dom.opportunitiesBulkDelete.textContent = `Delete selected (${count})`;
    }
}

function setOpportunityBulkEdit(enabled) {
    state.opportunityBulkEdit = enabled;
    state.selectedOpportunityIds.clear();
    renderRevenueOpportunities();
}

function setOpportunitySelected(id, selected) {
    if (selected) state.selectedOpportunityIds.add(id);
    else state.selectedOpportunityIds.delete(id);
    const checkbox = dom.opportunitiesTable?.querySelector(`[data-opportunity-select="${id}"]`);
    const row = dom.opportunitiesTable?.querySelector(`[data-opportunity-select-row="${id}"]`);
    if (checkbox) checkbox.checked = selected;
    if (row) row.classList.toggle('selected', selected);
    updateOpportunityBulkControls();
}

function handleOpportunitySelection(event) {
    if (!state.opportunityBulkEdit) return;
    const checkbox = event.target.closest('[data-opportunity-select]');
    if (!checkbox) return;
    setOpportunitySelected(checkbox.dataset.opportunitySelect, checkbox.checked);
}

async function deleteSelectedOpportunities() {
    const ids = [...state.selectedOpportunityIds];
    if (!ids.length) return;
    const label = ids.length === 1 ? 'revenue opportunity' : 'revenue opportunities';
    if (!window.confirm(`Delete ${ids.length} selected ${label}? This cannot be undone.`)) return;
    dom.opportunitiesBulkDelete.disabled = true;
    try {
        const response = await api.delete('/api/revenue-opportunities/bulk', { data: { ids } });
        showToast(response?.data?.message || `${ids.length} revenue opportunities deleted.`);
        state.opportunityBulkEdit = false;
        state.selectedOpportunityIds.clear();
        await loadRevenueOpportunities();
    } catch (error) {
        showToast(getErrorMessage(error, 'Unable to delete the selected opportunities.'), true);
        updateOpportunityBulkControls();
    }
}

function resetOpportunityForm() {
    if (!dom.opportunityForm) return;
    dom.opportunityForm.reset();
    state.editing.revenueOpportunity = null;
    if (dom.opportunityFormTitle) dom.opportunityFormTitle.textContent = 'New opportunity';
    setFormStatus(dom.opportunityFormStatus, '');
    populateOpportunityCustomerSelect();
}

function editRevenueOpportunity(opportunity) {
    if (!dom.opportunityForm || !opportunity) return;
    state.editing.revenueOpportunity = opportunity.id;
    if (dom.opportunityFormTitle) dom.opportunityFormTitle.textContent = 'Edit opportunity';
    ['customer_id', 'type', 'title', 'estimated_project_value', 'estimated_monthly_revenue', 'confidence', 'status', 'recommendation', 'notes'].forEach((name) => {
        const field = dom.opportunityForm.elements.namedItem(name);
        if (field) field.value = opportunity[name] ?? '';
    });
    const nextAction = dom.opportunityForm.elements.namedItem('next_action_at');
    if (nextAction) nextAction.value = opportunity.next_action_at ? String(opportunity.next_action_at).slice(0, 10) : '';
}

async function handleOpportunitySubmit(event) {
    event.preventDefault();
    const formData = new FormData(dom.opportunityForm);
    const payload = {
        customer_id: Number(formData.get('customer_id')), type: formData.get('type'), title: String(formData.get('title') || '').trim(),
        estimated_project_value: Number(formData.get('estimated_project_value') || 0), estimated_monthly_revenue: Number(formData.get('estimated_monthly_revenue') || 0),
        confidence: Number(formData.get('confidence') || 0), status: formData.get('status'),
        next_action_at: formData.get('next_action_at') || null, recommendation: String(formData.get('recommendation') || '').trim() || null,
        notes: String(formData.get('notes') || '').trim() || null,
    };
    try {
        if (state.editing.revenueOpportunity) await api.put(`/api/revenue-opportunities/${state.editing.revenueOpportunity}`, payload);
        else await api.post('/api/revenue-opportunities', payload);
        showToast(state.editing.revenueOpportunity ? 'Opportunity updated.' : 'Opportunity created.');
        resetOpportunityForm();
        await loadRevenueOpportunities();
    } catch (error) {
        setFormStatus(dom.opportunityFormStatus, getErrorMessage(error, 'Unable to save opportunity.'), true);
    }
}

async function handleOpportunityAction(event) {
    if (state.opportunityBulkEdit) {
        if (event.target.closest('[data-opportunity-select]')) return;
        const row = event.target.closest('[data-opportunity-select-row]');
        if (row) setOpportunitySelected(row.dataset.opportunitySelectRow, !state.selectedOpportunityIds.has(row.dataset.opportunitySelectRow));
        return;
    }
    const button = event.target.closest('[data-action][data-id]');
    if (!button) return;
    const opportunity = state.revenueOpportunities.find((item) => item.id === button.dataset.id);
    if (!opportunity) return;
    if (button.dataset.action === 'edit') return editRevenueOpportunity(opportunity);
    if (button.dataset.action === 'follow-up') return openOpportunityFollowUp(opportunity);
    try {
        if (button.dataset.action === 'won') await api.put(`/api/revenue-opportunities/${opportunity.id}`, { status: 'won' });
        if (button.dataset.action === 'delete') {
            if (!window.confirm(`Delete the ${opportunity.type_label} opportunity for ${opportunity.customer?.name || 'this customer'}?`)) return;
            await api.delete(`/api/revenue-opportunities/${opportunity.id}`);
            showToast('Opportunity deleted.');
        }
        await loadRevenueOpportunities();
    } catch (error) {
        showToast(getErrorMessage(error, 'Unable to update opportunity.'), true);
    }
}

function openOpportunityFollowUp(opportunity) {
    if (!dom.opportunityFollowUpModal || !dom.opportunityFollowUpForm) return;
    state.editing.opportunityFollowUp = opportunity.id;
    dom.opportunityFollowUpForm.reset();
    const suggestedDate = new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10);
    if (dom.opportunityFollowUpDate) {
        dom.opportunityFollowUpDate.min = new Date().toISOString().slice(0, 10);
        dom.opportunityFollowUpDate.value = opportunity.next_action_at ? String(opportunity.next_action_at).slice(0, 10) : suggestedDate;
    }
    if (dom.opportunityFollowUpSubtitle) dom.opportunityFollowUpSubtitle.textContent = `${opportunity.customer?.name || 'Customer'} · ${opportunity.type_label}`;
    setFormStatus(dom.opportunityFollowUpStatus, 'An administrator email will be sent on the selected date.');
    dom.opportunityFollowUpModal.hidden = false;
    window.setTimeout(() => dom.opportunityFollowUpDate?.focus(), 0);
}

function closeOpportunityFollowUp() {
    if (dom.opportunityFollowUpModal) dom.opportunityFollowUpModal.hidden = true;
    state.editing.opportunityFollowUp = null;
    setFormStatus(dom.opportunityFollowUpStatus, '');
}

async function handleOpportunityFollowUpSubmit(event) {
    event.preventDefault();
    const opportunityId = state.editing.opportunityFollowUp;
    if (!opportunityId) return;
    const data = new FormData(dom.opportunityFollowUpForm);
    const submit = dom.opportunityFollowUpForm.querySelector('button[type="submit"]');
    submit.disabled = true;
    try {
        await api.post(`/api/revenue-opportunities/${opportunityId}/follow-up`, {
            due_date: data.get('due_date'), notes: String(data.get('notes') || '').trim() || null,
        });
        closeOpportunityFollowUp();
        showToast('Follow-up saved. The administrator will be emailed on that date.');
        await loadRevenueOpportunities();
    } catch (error) {
        setFormStatus(dom.opportunityFollowUpStatus, getErrorMessage(error, 'Unable to save the follow-up.'), true);
    } finally {
        submit.disabled = false;
    }
}

function isViewingArchivedCustomers() {
    return state.filters.customers.archived === true;
}

function updateCustomerArchiveControls() {
    if (dom.customersArchivedToggle) {
        const viewingArchived = isViewingArchivedCustomers();
        dom.customersArchivedToggle.textContent = viewingArchived ? 'Active customers' : 'Archived customers';
        dom.customersArchivedToggle.classList.toggle('is-active', viewingArchived);
    }

    if (dom.customerDetailArchive) {
        const isArchived = state.currentCustomer?.is_archived === true;
        dom.customerDetailArchive.textContent = isArchived ? 'Unarchive' : 'Archive';
    }
}

function isViewingArchivedJobs() {
    return state.filters.jobs.archived === true;
}

function updateJobArchiveControls() {
    if (!dom.jobsArchivedToggle) return;
    const viewingArchived = isViewingArchivedJobs();
    dom.jobsArchivedToggle.textContent = viewingArchived ? 'Active jobs' : 'Archived jobs';
    dom.jobsArchivedToggle.classList.toggle('is-active', viewingArchived);
}

function setJobsArchivedMode(showArchived) {
    state.filters.jobs.archived = showArchived === true;
    updateJobArchiveControls();
    loadJobs();
}

function isViewingPaidInvoices() {
    return state.filters.invoices.paid === true;
}

function updateInvoicePaidControls() {
    const viewingPaid = isViewingPaidInvoices();
    if (dom.invoicesPaidToggle) {
        dom.invoicesPaidToggle.textContent = viewingPaid ? 'Current invoices' : 'Paid invoices';
        dom.invoicesPaidToggle.classList.toggle('is-active', viewingPaid);
    }
    if (dom.invoicesFilterStatus) {
        dom.invoicesFilterStatus.disabled = viewingPaid;
    }
}

function setInvoicesPaidMode(showPaid) {
    state.filters.invoices.paid = showPaid === true;
    state.filters.invoices.status = 'all';
    if (dom.invoicesFilterStatus) dom.invoicesFilterStatus.value = 'all';
    updateInvoicePaidControls();
    loadInvoices();
}

async function loadCustomerOptions() {
    try {
        const perPage = 200;
        let page = 1;
        let lastPage = 1;
        const customers = [];

        do {
            const query = buildQuery({ per_page: perPage, page });
            const response = await api.get(`/api/customers${query}`);
            const items = response?.data?.data ?? [];
            customers.push(...items);
            const meta = response?.data?.meta || {};
            lastPage = meta.last_page ?? page;
            page += 1;
        } while (page <= lastPage);

        state.customerOptions = customers;
        populateCustomerSelects(customers);
        populateCustomerFilterSelects(customers);
    } catch (error) {
        // Keep existing options if the full list cannot be loaded.
    }
}

async function ensureCustomersLoaded() {
    if (!state.customerOptions.length) {
        await loadCustomerOptions();
    }
    if (!state.customers.length) {
        await loadCustomers();
    }
}

async function ensureJobsLoaded() {
    if (state.role !== 'admin') return;
    if (state.jobs.length && state.jobs.every((job) => job?.is_archived !== true)) return;

    const response = await api.get('/api/jobs?per_page=200');
    state.jobs = response?.data?.data ?? [];
}

function populateTaskSelects() {
    if (dom.taskStaffSelect) {
        const current = dom.taskStaffSelect.value;
        dom.taskStaffSelect.innerHTML = '<option value="" selected disabled>Select staff user</option>';
        state.staffUsers.forEach((staff) => {
            const option = document.createElement('option');
            option.value = String(staff.id);
            option.textContent = staff.name || staff.email || `Staff #${staff.id}`;
            dom.taskStaffSelect.appendChild(option);
        });
        if (current) dom.taskStaffSelect.value = current;
    }

    if (dom.tasksFilterStaff) {
        const current = dom.tasksFilterStaff.value || 'all';
        dom.tasksFilterStaff.innerHTML = '<option value="all">All staff</option>';
        state.staffUsers.forEach((staff) => {
            const option = document.createElement('option');
            option.value = String(staff.id);
            option.textContent = staff.name || staff.email || `Staff #${staff.id}`;
            dom.tasksFilterStaff.appendChild(option);
        });
        dom.tasksFilterStaff.value = current;
    }

    if (dom.taskJobSelect) {
        const current = dom.taskJobSelect.value;
        dom.taskJobSelect.innerHTML = '<option value="">No linked job</option>';
        state.jobs.forEach((job) => {
            const option = document.createElement('option');
            option.value = String(job.id);
            option.textContent = `#${job.id} - ${truncate(job.description || 'Job', 60)}`;
            dom.taskJobSelect.appendChild(option);
        });
        if (current) dom.taskJobSelect.value = current;
    }
}

function formatTaskTime(task) {
    const hours = Number(task?.hours || 0);
    const minutes = Number(task?.minutes || 0);
    return `${hours}h ${String(minutes).padStart(2, '0')}m`;
}

function isViewingCompletedTasks() {
    return state.filters.tasks.completed === true;
}

function updateTaskCompletedControls() {
    const viewingCompleted = isViewingCompletedTasks();
    if (dom.tasksCompletedToggle) {
        dom.tasksCompletedToggle.textContent = viewingCompleted ? 'Active tasks' : 'Completed';
        dom.tasksCompletedToggle.classList.toggle('is-active', viewingCompleted);
    }
    if (dom.tasksFilterStatus) {
        dom.tasksFilterStatus.disabled = viewingCompleted;
    }
}

function setTasksCompletedMode(showCompleted) {
    state.filters.tasks.completed = showCompleted === true;
    state.filters.tasks.status = 'all';
    if (dom.tasksFilterStatus) dom.tasksFilterStatus.value = 'all';
    resetTaskForm();
    updateTaskCompletedControls();
    loadTasks();
}

async function loadTasks() {
    if (!dom.tasksTable) return;
    updateTaskCompletedControls();
    resetTable(dom.tasksTable);
    const loadingRow = document.createElement('div');
    loadingRow.className = 'table-row table-empty tasks';
    loadingRow.innerHTML = '<span>Loading tasks...</span><span></span><span></span><span></span><span></span><span></span><span></span><span></span>';
    dom.tasksTable.appendChild(loadingRow);

    try {
        const query = buildQuery({
            per_page: 100,
            status: state.filters.tasks.status,
            staff_id: canManageOperations() ? state.filters.tasks.staff : undefined,
            task_view: isViewingCompletedTasks() ? 'completed' : 'current',
        });
        const response = await api.get(`/api/tasks${query}`);
        state.tasks = response?.data?.data ?? [];
        renderTasks();
    } catch (error) {
        resetTable(dom.tasksTable);
        const row = document.createElement('div');
        row.className = 'table-row table-empty tasks';
        row.innerHTML = '<span>Unable to load tasks.</span><span></span><span></span><span></span><span></span><span></span><span></span><span></span>';
        dom.tasksTable.appendChild(row);
    }
}

function renderTasks() {
    if (!dom.tasksTable) return;
    resetTable(dom.tasksTable);

    if (!state.tasks.length) {
        const row = document.createElement('div');
        row.className = 'table-row table-empty tasks';
        row.innerHTML = `<span>${isViewingCompletedTasks() ? 'No completed tasks yet.' : 'No active tasks yet.'}</span><span></span><span></span><span></span><span></span><span></span><span></span><span></span>`;
        dom.tasksTable.appendChild(row);
        return;
    }

    state.tasks.forEach((task) => {
        const row = document.createElement('div');
        row.className = 'table-row tasks';
        const jobText = task.job ? `#${task.job.id} - ${task.job.description || 'Job'}` : 'No linked job';
        const actions = [];
        if (canManageOperations()) {
            actions.push(`<button class="btn btn-outline btn-small" data-action="edit-task" data-id="${task.id}">Edit</button>`);
            actions.push(`<button class="btn btn-outline btn-small" data-action="delete-task" data-id="${task.id}">Delete</button>`);
        } else {
            actions.push(`<button class="btn btn-outline btn-small" data-action="update-task" data-id="${task.id}">Update</button>`);
        }

        row.innerHTML = `
            <span>${escapeHtml(task.title || '')}</span>
            <span>${escapeHtml(task.assigned_to?.name || 'Staff')}</span>
            <span>${escapeHtml(task.priority || 'normal')}</span>
            <span>${escapeHtml((task.status || '').replace('_', ' '))}</span>
            <span>${formatDate(task.due_date)}</span>
            <span>${escapeHtml(truncate(jobText, 42))}</span>
            <span>${formatTaskTime(task)}</span>
            <div class="row-actions">${actions.join('')}</div>
        `;
        dom.tasksTable.appendChild(row);
    });
}

function resetTaskForm() {
    if (!dom.taskForm) return;
    dom.taskForm.reset();
    dom.taskForm.querySelector('input[name="id"]').value = '';
    state.editing.task = null;
    if (dom.taskFormTitle) {
        dom.taskFormTitle.textContent = canManageOperations() ? 'New task' : 'Update task';
    }
    setFormStatus(dom.taskFormStatus, '');
}

async function handleTaskSubmit(event) {
    event.preventDefault();
    if (!dom.taskForm) return;

    const formData = new FormData(dom.taskForm);
    const taskId = Number(formData.get('id') || state.editing.task || 0);
    const progressPayload = {
        status: formData.get('status') || 'pending',
        hours: Number(formData.get('hours') || 0),
        minutes: Number(formData.get('minutes') || 0),
        staff_notes: String(formData.get('staff_notes') || '').trim() || null,
    };

    if (!canManageOperations()) {
        if (!taskId) {
            setFormStatus(dom.taskFormStatus, 'Choose a task to update first.', true);
            return;
        }

        try {
            await api.put(`/api/tasks/${taskId}`, progressPayload);
            setFormStatus(dom.taskFormStatus, 'Task updated.');
            showToast(progressPayload.status === 'completed' ? 'Task completed' : 'Task updated');
            await loadTasks();
            if (state.view === 'dashboard') await loadStaffStats();
        } catch (error) {
            setFormStatus(dom.taskFormStatus, getErrorMessage(error, 'Unable to update task.'), true);
        }
        return;
    }

    const payload = {
        title: String(formData.get('title') || '').trim(),
        description: String(formData.get('description') || '').trim() || null,
        assigned_to_user_id: Number(formData.get('assigned_to_user_id')),
        job_id: formData.get('job_id') ? Number(formData.get('job_id')) : null,
        priority: formData.get('priority') || 'normal',
        due_date: formData.get('due_date') || null,
        ...progressPayload,
    };

    if (!payload.title || !payload.assigned_to_user_id) {
        setFormStatus(dom.taskFormStatus, 'Title and staff user are required.', true);
        return;
    }

    try {
        if (state.editing.task) {
            await api.put(`/api/tasks/${state.editing.task}`, payload);
            setFormStatus(dom.taskFormStatus, 'Task updated.');
        } else {
            await api.post('/api/tasks', payload);
            setFormStatus(dom.taskFormStatus, 'Task created.');
        }
        resetTaskForm();
        await loadTasks();
    } catch (error) {
        setFormStatus(dom.taskFormStatus, getErrorMessage(error, 'Unable to save task.'), true);
    }
}

async function handleTaskAction(event) {
    const button = event.target.closest('[data-action]');
    if (!button) return;
    const taskId = Number(button.dataset.id);
    const task = state.tasks.find((item) => Number(item.id) === taskId);
    if (!task) return;

    if (button.dataset.action === 'update-task' && dom.taskForm) {
        state.editing.task = task.id;
        dom.taskForm.querySelector('input[name="id"]').value = task.id;
        dom.taskForm.querySelector('select[name="status"]').value = task.status || 'pending';
        dom.taskForm.querySelector('input[name="hours"]').value = Number(task.hours || 0);
        dom.taskForm.querySelector('select[name="minutes"]').value = String(Number(task.minutes || 0));
        dom.taskForm.querySelector('textarea[name="staff_notes"]').value = task.staff_notes || '';
        if (dom.taskFormTitle) dom.taskFormTitle.textContent = `Update ${task.title}`;
        setFormStatus(dom.taskFormStatus, task.job ? `Linked job: #${task.job.id} - ${task.job.description || ''}` : 'No linked job.');
        return;
    }

    if (button.dataset.action === 'edit-task' && canManageOperations() && dom.taskForm) {
        state.editing.task = task.id;
        dom.taskForm.querySelector('input[name="id"]').value = task.id;
        dom.taskForm.querySelector('input[name="title"]').value = task.title || '';
        dom.taskForm.querySelector('textarea[name="description"]').value = task.description || '';
        dom.taskForm.querySelector('select[name="assigned_to_user_id"]').value = String(task.assigned_to_user_id || '');
        dom.taskForm.querySelector('select[name="job_id"]').value = task.job_id ? String(task.job_id) : '';
        dom.taskForm.querySelector('select[name="priority"]').value = task.priority || 'normal';
        dom.taskForm.querySelector('input[name="due_date"]').value = task.due_date || '';
        dom.taskForm.querySelector('select[name="status"]').value = task.status || 'pending';
        dom.taskForm.querySelector('input[name="hours"]').value = Number(task.hours || 0);
        dom.taskForm.querySelector('select[name="minutes"]').value = String(Number(task.minutes || 0));
        dom.taskForm.querySelector('textarea[name="staff_notes"]').value = task.staff_notes || '';
        if (dom.taskFormTitle) dom.taskFormTitle.textContent = `Edit ${task.title}`;
        setFormStatus(dom.taskFormStatus, 'Editing task.');
        return;
    }

    if (button.dataset.action === 'delete-task' && canManageOperations()) {
        if (!window.confirm('Delete this task?')) return;
        try {
            await api.delete(`/api/tasks/${task.id}`);
            await loadTasks();
        } catch (error) {
            showToast('Unable to delete task', true);
        }
    }
}

async function loadCustomers(append = false) {
    if (!dom.customersTable) return;
    setFormStatus(dom.customerFormStatus, '');
    updateCustomerArchiveControls();
    setLoadMoreLoading('customers', true);
    if (!append) {
        resetPagination('customers');
        resetTable(dom.customersTable);
        const loadingRow = document.createElement('div');
        loadingRow.className = 'table-row table-empty customers';
        loadingRow.innerHTML = '<span>Loading customers...</span><span></span><span></span><span></span><span></span><span></span>';
        dom.customersTable.appendChild(loadingRow);
    }

    try {
        const page = append ? state.pagination.customers.page + 1 : 1;
        const query = buildQuery({
            per_page: 20,
            page,
            search: state.filters.customers.search || undefined,
            archived: isViewingArchivedCustomers() ? 1 : undefined,
        });
        const response = await api.get(`/api/customers${query}`);
        const items = response?.data?.data ?? [];
        state.customers = append ? [...state.customers, ...items] : items;
        let optionsSource = state.customerOptions.filter((customer) => customer?.is_archived !== true);
        if (!optionsSource.length && !isViewingArchivedCustomers()) {
            optionsSource = state.customers.filter((customer) => customer?.is_archived !== true);
        }
        populateCustomerSelects(optionsSource);
        populateCustomerFilterSelects(optionsSource);
        updatePagination('customers', response, append);
        renderCustomers();
    } catch (error) {
        resetTable(dom.customersTable);
        const emptyRow = document.createElement('div');
        emptyRow.className = 'table-row table-empty customers';
        emptyRow.innerHTML = '<span>Unable to load customers.</span><span></span><span></span><span></span><span></span><span></span>';
        dom.customersTable.appendChild(emptyRow);
    } finally {
        setLoadMoreLoading('customers', false);
    }
}

function renderCustomers() {
    if (!dom.customersTable) return;
    resetTable(dom.customersTable);

    if (!state.customers.length) {
        const emptyRow = document.createElement('div');
        emptyRow.className = 'table-row table-empty customers';
        const emptyMessage = isViewingArchivedCustomers() ? 'No archived customers yet.' : 'No customers yet.';
        emptyRow.innerHTML = `<span>${emptyMessage}</span><span></span><span></span><span></span><span></span><span></span>`;
        dom.customersTable.appendChild(emptyRow);
        return;
    }

    state.customers.forEach((customer) => {
        const totalSpent = Number(customer.paid_invoices_sum_total || 0);
        const mrr = Number(customer.subscriptions_sum_monthly_cost || 0);
        const row = document.createElement('div');
        row.className = 'table-row customers clickable';
        row.dataset.id = customer.id;
        row.innerHTML = `
            <span>${escapeHtml(customer.name)}</span>
            <span>${formatEmailLink(customer.email, '')}</span>
            <span>${formatPhoneLink(customer.phone, '')}</span>
            <span>${escapeHtml(truncate(customer.billing_address, 38))}</span>
            <span>
                <span class="metric-pill">Spent <span>${formatCurrency(totalSpent)}</span></span>
                <span class="metric-pill">MRR <span>${formatCurrency(mrr)}</span></span>
            </span>
            <div class="row-actions">
                <button class="btn btn-outline btn-small" data-action="edit" data-id="${customer.id}">Edit</button>
                <button class="btn btn-outline btn-small" data-action="delete" data-id="${customer.id}">Delete</button>
            </div>
        `;
        dom.customersTable.appendChild(row);
    });
}

function renderCustomerJobs(jobs = []) {
    if (!dom.customerJobsTable) return;
    resetTable(dom.customerJobsTable);

    if (!jobs.length) {
        const emptyRow = document.createElement('div');
        emptyRow.className = 'table-row table-empty jobs-detail';
        emptyRow.innerHTML = '<span>No jobs yet.</span><span></span><span></span><span></span><span></span>';
        dom.customerJobsTable.appendChild(emptyRow);
        return;
    }

    jobs.forEach((job) => {
        const row = document.createElement('div');
        row.className = 'table-row jobs-detail';
        row.innerHTML = `
            <span>#${job.id}</span>
            <span>${escapeHtml(truncate(job.description, 50))}</span>
            <span>${formatCurrency(Number(job.cost))}</span>
            <span>${escapeHtml(job.status)}</span>
            <span>${formatDate(job.completed_at)}</span>
        `;
        dom.customerJobsTable.appendChild(row);
    });
}

function renderCustomerSubscriptions(subscriptions = []) {
    if (!dom.customerSubscriptionsTable) return;
    resetTable(dom.customerSubscriptionsTable);

    if (!subscriptions.length) {
        const emptyRow = document.createElement('div');
        emptyRow.className = 'table-row table-empty subscriptions-detail';
        emptyRow.innerHTML = '<span>No subscriptions yet.</span><span></span><span></span><span></span><span></span>';
        dom.customerSubscriptionsTable.appendChild(emptyRow);
        return;
    }

    subscriptions.forEach((subscription) => {
        const row = document.createElement('div');
        row.className = 'table-row subscriptions-detail';
        row.innerHTML = `
            <span>#${subscription.id}</span>
            <span>${escapeHtml(truncate(subscription.description, 45))}</span>
            <span>${formatCurrency(Number(subscription.monthly_cost))}</span>
            <span>${escapeHtml(subscription.status)}</span>
            <span>${formatDate(subscription.next_invoice_date)}</span>
        `;
        dom.customerSubscriptionsTable.appendChild(row);
    });
}

function renderCustomerWebsites(websites = []) {
    if (!dom.customerWebsitesList) return;
    dom.customerWebsitesList.innerHTML = '';

    if (!websites.length) {
        const emptyCard = document.createElement('div');
        emptyCard.className = 'site-card';
        emptyCard.innerHTML = `
            <div>
                <div class="site-name">No websites yet</div>
                <div class="site-url">Select Add website to create or connect one.</div>
            </div>
        `;
        dom.customerWebsitesList.appendChild(emptyCard);
        return;
    }

    websites.forEach((website) => {
        const card = document.createElement('div');
        card.className = 'site-card';
        const hostingState = website.hosting_connected
            ? '<span class="setup-pill setup-pill-success">Krystal hosting connected</span>'
            : website.hosting_setup_dismissed
            ? '<span class="setup-pill">Hosting managed manually</span>'
            : (website.hosting_enabled ? '<span class="setup-pill setup-pill-warning">Hosting setup needed</span>' : '<span class="setup-pill">External hosting</span>');
        const monitoringState = website.agent_connected
            ? '<span class="setup-pill setup-pill-success">Monitoring connected</span>'
            : (website.agent_linked
                ? '<span class="setup-pill setup-pill-danger">Monitoring offline</span>'
                : (website.wordpress_enabled ? '<span class="setup-pill setup-pill-warning">Monitoring setup needed</span>' : ''));
        card.innerHTML = `
            <div>
                <div class="site-name">${escapeHtml(website.name)}</div>
                <div class="site-url">${escapeHtml(website.login_url)}</div>
                <div class="website-connection-states">${hostingState}${monitoringState}</div>
            </div>
            <div class="site-actions">
                <button class="btn btn-primary btn-small" data-action="view" data-id="${website.id}">View details</button>
                <a class="btn btn-primary btn-small" href="${escapeHtml(website.login_url)}" target="_blank" rel="noopener">Quick login</a>
                <button class="btn btn-outline btn-small" data-action="edit" data-id="${website.id}">Edit</button>
                <button class="btn btn-outline btn-small" data-action="delete" data-id="${website.id}">Delete</button>
            </div>
        `;
        dom.customerWebsitesList.appendChild(card);
    });
}

function customerFormAnswerDisplay(question, answers = {}) {
    const key = String(question?.key || '');
    const value = answers?.[key];
    if (question?.type === 'checkbox') return value ? 'Yes' : 'No';
    if (value === null || value === undefined || value === '') return 'Not provided';
    return String(value);
}

function renderCustomerFormReview(formRequest) {
    if (!dom.customerFormReview) return;
    if (!formRequest) {
        dom.customerFormReview.hidden = true;
        dom.customerFormReview.innerHTML = '';
        return;
    }

    const questions = Array.isArray(formRequest.form_schema) ? formRequest.form_schema : [];
    const answers = formRequest.answers || {};
    const answerRows = questions.map((question) => `
        <div class="customer-form-answer">
            <div class="customer-form-answer-label">${escapeHtml(question.label || question.key || 'Field')}</div>
            <div class="customer-form-answer-value">${escapeHtml(
                formRequest.status === 'completed'
                    ? customerFormAnswerDisplay(question, answers)
                    : 'Awaiting customer response'
            )}</div>
        </div>
    `).join('');

    dom.customerFormReview.innerHTML = `
        <div class="card-header">
            <div>
                <div class="card-title">${escapeHtml(formRequest.template_name || 'Customer form')}</div>
                <div class="card-subtitle">${formRequest.status === 'completed' ? `Completed ${escapeHtml(formatDateWithYear(formRequest.completed_at))}` : 'Pending customer completion'}</div>
            </div>
            <button class="btn btn-outline btn-small" type="button" data-action="close-customer-form-review">Close</button>
        </div>
        <div class="customer-form-review-grid">${answerRows || '<div class="form-hint">No fields in this form.</div>'}</div>
    `;
    dom.customerFormReview.hidden = false;
}

function populateCustomerFormTemplates(templates = []) {
    if (!dom.customerFormTemplate) return;
    dom.customerFormTemplate.innerHTML = '<option value="">Select a form</option>';
    templates.forEach((template) => {
        const option = document.createElement('option');
        option.value = template.slug;
        option.textContent = `${template.label} (${template.questions_count || 0} fields)`;
        dom.customerFormTemplate.appendChild(option);
    });
}

function renderCustomerForms(forms = []) {
    if (!dom.customerFormsTable) return;
    resetTable(dom.customerFormsTable);

    if (!forms.length) {
        const emptyRow = document.createElement('div');
        emptyRow.className = 'table-row table-empty customer-forms';
        emptyRow.innerHTML = '<span>No forms sent yet.</span><span></span><span></span><span></span><span></span>';
        dom.customerFormsTable.appendChild(emptyRow);
        return;
    }

    forms.forEach((formRequest) => {
        const row = document.createElement('div');
        row.className = 'table-row customer-forms';
        row.innerHTML = `
            <span>${escapeHtml(formRequest.template_name || 'Customer form')}</span>
            <span>${escapeHtml(formRequest.status === 'completed' ? 'Completed' : 'Pending')}</span>
            <span>${escapeHtml(formatDateWithYear(formRequest.sent_at))}</span>
            <span>${escapeHtml(formatDateWithYear(formRequest.completed_at) || '--')}</span>
            <div class="row-actions">
                <button class="btn btn-outline btn-small" type="button" data-action="view-customer-form" data-id="${formRequest.id}">View</button>
                <button class="btn btn-outline btn-small customer-form-delete" type="button" data-action="delete-customer-form" data-id="${formRequest.id}">Delete</button>
            </div>
        `;
        dom.customerFormsTable.appendChild(row);
    });
}

async function loadCustomerForms(customerId) {
    if (!customerId) return;
    try {
        const response = await api.get(`/api/customers/${customerId}/forms`);
        state.customerForms = response?.data?.data ?? [];
        state.customerFormTemplates = response?.data?.templates ?? [];
        populateCustomerFormTemplates(state.customerFormTemplates);
        renderCustomerForms(state.customerForms);
    } catch (error) {
        state.customerForms = [];
        renderCustomerForms([]);
        setFormStatus(dom.customerFormRequestStatus, getErrorMessage(error, 'Unable to load customer forms.'), true);
    }
}

async function handleCustomerFormRequestSubmit(event) {
    event.preventDefault();
    const customerId = state.currentCustomer?.id;
    const templateSlug = dom.customerFormTemplate?.value || '';
    if (!customerId || !templateSlug) {
        setFormStatus(dom.customerFormRequestStatus, 'Select a form template first.', true);
        return;
    }

    setFormStatus(dom.customerFormRequestStatus, 'Sending form...');
    try {
        const response = await api.post(`/api/customers/${customerId}/forms`, {
            template_slug: templateSlug,
        });
        dom.customerFormRequestForm?.reset();
        const warning = response?.data?.warning;
        setFormStatus(
            dom.customerFormRequestStatus,
            warning || 'Form sent and added to the customer portal.',
            Boolean(warning)
        );
        await loadCustomerForms(customerId);
    } catch (error) {
        setFormStatus(dom.customerFormRequestStatus, getErrorMessage(error, 'Unable to send customer form.'), true);
    }
}

async function deleteCustomerFormRequest(formRequest) {
    const customerId = state.currentCustomer?.id;
    if (!customerId || !formRequest?.id) return;

    const confirmed = window.confirm(`Delete “${formRequest.template_name || 'Customer form'}”? It will be removed from the customer portal.`);
    if (!confirmed) return;

    setFormStatus(dom.customerFormRequestStatus, 'Deleting form...');
    try {
        await api.delete(`/api/customers/${customerId}/forms/${formRequest.id}`);
        renderCustomerFormReview(null);
        await loadCustomerForms(customerId);
        setFormStatus(dom.customerFormRequestStatus, 'Form deleted.');
        showToast('Customer form deleted');
    } catch (error) {
        setFormStatus(dom.customerFormRequestStatus, getErrorMessage(error, 'Unable to delete customer form.'), true);
    }
}

async function loadCustomerDetail(customerId) {
    if (!customerId) return;
    setFormStatus(dom.customerWebsiteStatus, '');

    try {
        const response = await api.get(`/api/customers/${customerId}`);
        const customer = response?.data?.data ?? response?.data ?? null;
        if (!customer) return;

        state.currentCustomer = customer;
        updateCustomerArchiveControls();

        if (dom.customerDetailTitle) dom.customerDetailTitle.textContent = customer.name || 'Customer';
        if (dom.customerDetailEmail) dom.customerDetailEmail.innerHTML = formatEmailLink(customer.email, 'No email address');
        if (dom.customerDetailPhone) dom.customerDetailPhone.innerHTML = formatPhoneLink(customer.phone, 'No phone number');
        if (dom.customerDetailBilling) dom.customerDetailBilling.textContent = customer.billing_address || '--';
        if (dom.customerDetailNotes) dom.customerDetailNotes.textContent = customer.notes || '--';
        if (dom.pageTitle) dom.pageTitle.textContent = customer.name || 'Customer';
        if (dom.pageSubtitle) dom.pageSubtitle.textContent = 'Customer overview';

        const jobs = customer.jobs || [];
        const subscriptions = customer.subscriptions || [];
        const invoices = customer.invoices || [];
        const websites = customer.websites || [];

        const totalSpent = Number(customer.paid_invoices_sum_total || 0)
            || invoices
                .filter((invoice) => invoice.status === 'paid')
                .reduce((sum, invoice) => sum + Number(invoice.total || 0), 0);
        const monthlyRecurring = subscriptions.reduce((sum, sub) => sum + Number(sub.monthly_cost || 0), 0);
        const activeCount = subscriptions.filter((sub) => sub.status === 'active').length;

        if (dom.customerTotalSpent) dom.customerTotalSpent.textContent = formatCurrency(totalSpent);
        if (dom.customerMRR) dom.customerMRR.textContent = formatCurrency(monthlyRecurring);
        if (dom.customerSubscriptionCount) dom.customerSubscriptionCount.textContent = String(activeCount);

        renderCustomerJobs(jobs);
        renderCustomerSubscriptions(subscriptions);
        renderCustomerWebsites(websites);
        renderCustomerFormReview(null);
        loadCustomerForms(customer.id);
    } catch (error) {
        setFormStatus(dom.customerWebsiteStatus, 'Unable to load customer.', true);
    }
}

function openCustomerDetail(customerId) {
    if (!customerId) return;
    resetCustomerWebsiteForm();
    state.currentCustomer = { id: customerId };
    updateCustomerArchiveControls();
    setActiveView('customer-detail');
    loadCustomerDetail(customerId);
}

function setCustomersArchivedMode(showArchived) {
    state.filters.customers.archived = showArchived === true;
    updateCustomerArchiveControls();
    loadCustomers();
}

function resetCustomerForm() {
    if (!dom.customerForm) return;
    dom.customerForm.reset();
    dom.customerForm.querySelector('input[name="id"]').value = '';
    state.editing.customer = null;
    if (dom.customerFormTitle) dom.customerFormTitle.textContent = 'New customer';
    setFormStatus(dom.customerFormStatus, '');
}

function resetCustomerWebsiteForm() {
    if (!dom.customerWebsiteForm) return;
    dom.customerWebsiteForm.reset();
    const idField = dom.customerWebsiteForm.querySelector('input[name="id"]');
    if (idField) idField.value = '';
    state.editing.website = null;
    if (dom.customerWebsiteTitle) dom.customerWebsiteTitle.textContent = 'Add website';
    setFormStatus(dom.customerWebsiteStatus, '');
}

function setCustomerWebsiteMode(mode = 'choice') {
    if (dom.customerWebsiteCustomerStep) dom.customerWebsiteCustomerStep.hidden = true;
    if (dom.customerWebsiteChoice) dom.customerWebsiteChoice.hidden = mode !== 'choice';
    if (dom.customerWebsiteKrystalForm) dom.customerWebsiteKrystalForm.hidden = mode !== 'create';
    if (dom.customerWebsiteConnectPanel) dom.customerWebsiteConnectPanel.hidden = mode !== 'connect';
    if (dom.customerWebsiteForm) dom.customerWebsiteForm.hidden = mode !== 'external' && mode !== 'edit';
    if (dom.customerWebsiteTitle) dom.customerWebsiteTitle.textContent = mode === 'edit' ? 'Edit website' : 'Add website';
    if (dom.customerWebsiteModalSubtitle) {
        dom.customerWebsiteModalSubtitle.textContent = mode === 'create'
            ? 'Create the hosting account and CRM website together.'
            : (mode === 'connect'
                ? 'Select a domain already hosted in Krystal.'
                : (mode === 'external' ? 'Add a website hosted somewhere else.' : (mode === 'edit' ? 'Update the website details.' : 'Choose how this website should be connected.')));
    }
}

/** Custom code websites skip the WordPress fields; the review text says what will actually be created. */
function showCustomerWebsiteType() {
    const form = dom.customerWebsiteKrystalForm;
    if (!form) return;
    const type = form.elements.website_type?.value || 'wordpress';
    form.querySelectorAll('[data-wordpress-only]').forEach((element) => { element.hidden = type !== 'wordpress'; });
    form.querySelectorAll('[data-custom-only]').forEach((element) => { element.hidden = type !== 'custom'; });
    const review = document.getElementById('customer-website-review-text');
    if (review) review.textContent = {
        wordpress: 'The CRM will create the cPanel account, install and configure WordPress, then check DNS and SSL. No existing files will be overwritten.',
        custom: 'The CRM will create the cPanel account, write ws-config.php (address, development mode and CRM connection), then check DNS and SSL. You then upload the website files to public_html.',
        blank: 'The CRM will create an empty cPanel account, then check DNS and SSL.',
    }[type] || '';
}

function setCustomerProvisioningStage(stage = 1) {
    showCustomerWebsiteType();
    state.customerProvisioningStage = Math.max(1, Math.min(5, stage));
    dom.customerWebsiteKrystalForm?.querySelectorAll('[data-provision-stage]').forEach((panel) => { panel.hidden = Number(panel.dataset.provisionStage) !== state.customerProvisioningStage; });
    dom.customerWebsiteProvisioningSteps?.querySelectorAll(':scope > div').forEach((item, index) => { item.classList.toggle('active', index + 1 === state.customerProvisioningStage); item.classList.toggle('complete', index + 1 < state.customerProvisioningStage); });
}

function customerWebsiteEnvironment() {
    return dom.customerWebsiteKrystalForm?.querySelector('input[name="environment"]:checked')?.value || 'development';
}

function showCustomerWebsiteEnvironment() {
    const development = customerWebsiteEnvironment() === 'development';
    const live = dom.customerWebsiteKrystalForm?.querySelector('[data-live-domain]');
    const preview = dom.customerWebsiteKrystalForm?.querySelector('[data-development-domain]');
    if (live) live.hidden = development;
    if (preview) preview.hidden = !development;
    if (dom.customerWebsiteKrystalForm?.elements.domain) dom.customerWebsiteKrystalForm.elements.domain.required = !development;
    if (dom.customerWebsiteKrystalForm?.elements.discourage_search_engines) {
        dom.customerWebsiteKrystalForm.elements.discourage_search_engines.checked = development;
        dom.customerWebsiteKrystalForm.elements.discourage_search_engines.disabled = development;
    }
}

async function generateCustomerDevelopmentDomain() {
    const server = state.hostingOptions.servers?.[0];
    const name = dom.customerWebsiteKrystalForm?.elements.name.value.trim();
    if (!server || !name) {
        state.customerDevelopmentDomain = null;
        if (dom.customerWebsiteDevelopmentDomain) dom.customerWebsiteDevelopmentDomain.textContent = 'Enter a website name to generate an address';
        return;
    }
    if (dom.customerWebsiteRegenerateDomain) dom.customerWebsiteRegenerateDomain.disabled = true;
    try {
        const response = await api.post('/api/website-provisioning/development-domain', { hosting_server_id: server.id, name });
        state.customerDevelopmentDomain = response?.data?.data?.domain || null;
        if (dom.customerWebsiteDevelopmentDomain) dom.customerWebsiteDevelopmentDomain.textContent = state.customerDevelopmentDomain || 'Unable to generate address';
    } catch (error) {
        state.customerDevelopmentDomain = null;
        setFormStatus(dom.customerWebsiteKrystalStatus, getErrorMessage(error, 'Unable to generate a development address.'), true);
    } finally { if (dom.customerWebsiteRegenerateDomain) dom.customerWebsiteRegenerateDomain.disabled = false; }
}

function closeCustomerWebsiteModal() {
    if (dom.customerWebsiteModal) dom.customerWebsiteModal.hidden = true;
    if (state.customerProvisioningRunId && !['complete', 'failed'].includes(state.customerProvisioningRunState)) {
        // A creation is still running in the background — minimize instead of losing track of it.
        updateBackgroundTaskPills();
        return;
    }
    resetCustomerWebsiteForm();
    dom.customerWebsiteKrystalForm?.reset();
    state.customerProvisioningRunId = null;
    state.customerProvisioningRunState = null;
    state.customerDevelopmentDomain = null;
    state.customerWebsiteTargetCustomer = null;
    setCustomerProvisioningStage(1);
    setCustomerWebsiteMode('choice');
    updateBackgroundTaskPills();
}

function populateCustomerKrystalPackages() {
    if (!dom.customerWebsiteKrystalPackage) return;
    const server = state.hostingOptions.servers?.[0];
    dom.customerWebsiteKrystalPackage.innerHTML = '<option value="">Select package</option>'
        + (server?.packages || []).map((item) => `<option value="${item.id}">${escapeHtml(item.name)}${item.shell_access === false ? ' · Shell Access off' : ''}</option>`).join('');
    if (dom.customerWebsiteKrystalProfile) dom.customerWebsiteKrystalProfile.innerHTML = '<option value="">Standard defaults</option>' + (state.hostingOptions.profiles || []).map((item) => `<option value="${item.id}">${escapeHtml(item.name)}</option>`).join('');
    const createChoice = dom.customerWebsiteChoice?.querySelector('[data-customer-website-mode="create"]');
    const provisioningAvailable = state.hostingOptions.provisioning_available !== false;
    if (createChoice) {
        createChoice.disabled = !provisioningAvailable;
        createChoice.title = provisioningAvailable ? '' : (state.hostingOptions.blocking_reason || 'Live provisioning is not available.');
    }
    if (dom.customerWebsiteKrystalStatus) {
        if (!server) setFormStatus(dom.customerWebsiteKrystalStatus, 'Save the Krystal connection in Websites before creating hosted sites.', true);
        else if (!server.packages?.length) setFormStatus(dom.customerWebsiteKrystalStatus, 'No Krystal packages are available. Scan Krystal from the Websites page first.', true);
        else if (!provisioningAvailable) setFormStatus(dom.customerWebsiteKrystalStatus, state.hostingOptions.blocking_reason || 'Live provisioning is not available.', true);
        else {
            const mode = state.hostingOptions.mode || 'mock';
            const live = Boolean(state.hostingOptions.live_enabled);
            setFormStatus(dom.customerWebsiteKrystalStatus, mode === 'live' && live
                ? 'This will create a real cPanel account in Krystal.'
                : 'Preview mode is active. Enable live provisioning before creating a real Krystal account.');
        }
    }
}

function getCustomerWebsiteTarget() {
    return state.customerWebsiteTargetCustomer || state.currentCustomer;
}

function applyCustomerWebsiteTarget(customer) {
    state.customerWebsiteTargetCustomer = customer || null;
    const name = customer?.name || 'Selected customer';
    if (dom.customerWebsiteKrystalCustomer) dom.customerWebsiteKrystalCustomer.textContent = name;
    if (dom.customerWebsiteConnectCustomer) dom.customerWebsiteConnectCustomer.textContent = name;
}

async function refreshWebsiteWizardViews(customerId) {
    if (state.currentCustomer?.id && Number(state.currentCustomer.id) === Number(customerId)) {
        await loadCustomerDetail(customerId);
    }
    if (state.view === 'websites') await loadManagedWebsites();
}

async function openCustomerWebsiteModal({ chooseCustomer = false } = {}) {
    if (!dom.customerWebsiteModal || (!chooseCustomer && !state.currentCustomer?.id)) return;
    if (!chooseCustomer && state.customerProvisioningRunId && !['complete', 'failed'].includes(state.customerProvisioningRunState)) {
        // Resume the creation already running in the background instead of resetting it.
        dom.customerWebsiteModal.hidden = false;
        setCustomerProvisioningStage(5);
        updateBackgroundTaskPills();
        refreshCustomerProvisioningRun(false).catch(() => {});
        return;
    }
    resetCustomerWebsiteForm();
    dom.customerWebsiteModal.hidden = false;
    await loadHostingOptions();
    populateCustomerKrystalPackages();
    setCustomerProvisioningStage(1);
    showCustomerWebsiteEnvironment();
    if (chooseCustomer) {
        await ensureCustomersLoaded();
        state.customerWebsiteTargetCustomer = null;
        setCustomerWebsiteMode('choice');
        if (dom.customerWebsiteChoice) dom.customerWebsiteChoice.hidden = true;
        if (dom.customerWebsiteCustomerStep) dom.customerWebsiteCustomerStep.hidden = false;
        if (dom.customerWebsiteTitle) dom.customerWebsiteTitle.textContent = 'Create new website';
        if (dom.customerWebsiteModalSubtitle) dom.customerWebsiteModalSubtitle.textContent = 'First choose the customer, then follow the guided setup.';
        const customers = (state.customerOptions.length ? state.customerOptions : state.customers).filter((customer) => customer?.is_archived !== true);
        if (dom.customerWebsiteCustomerSelect) dom.customerWebsiteCustomerSelect.innerHTML = '<option value="">Select customer</option>' + customers.map((customer) => `<option value="${customer.id}">${escapeHtml(customer.name)}</option>`).join('');
        setFormStatus(dom.customerWebsiteCustomerStatus, customers.length ? 'Choose the customer first, then the CRM will guide you through the correct setup.' : 'No active customers are available. Add a customer first.', !customers.length);
        return;
    }
    applyCustomerWebsiteTarget(state.currentCustomer);
    setCustomerWebsiteMode('choice');
}

function renderCustomerProvisioningRun(run) {
    if (!run) return;
    state.customerProvisioningRunId = run.id;
    state.customerProvisioningRunState = run.state;
    updateBackgroundTaskPills();
    const preview = run.mode === 'mock';
    const labels = { waiting_for_dns: 'DNS connection pending', waiting_for_ssl: 'SSL pending', complete: preview ? 'Preview complete — nothing was created' : 'Website online', failed: 'Setup needs attention' };
    const provider = run.dns_status?.provider?.label || run.dns_provider;
    const rootCurrent = run.dns_status?.root?.current?.join(', ') || 'No A record detected';
    const wwwInstructions = run.dns_status?.www_required === false ? '' : `<p><strong>CNAME</strong><br>Host: www<br>Value: ${escapeHtml(run.domain)}</p>`;
    const dnsInstructions = run.state === 'waiting_for_dns' ? `<div class="manual-action-card"><strong>Manual action required — DNS changes</strong><p>Your hosting and WordPress are ready. Update DNS wherever this domain is managed:</p><p><strong>A record</strong><br>Host: ${run.dns_status?.www_required === false ? escapeHtml(run.domain.split('.')[0]) : '@'}<br>Value: ${escapeHtml(run.expected_ip || 'Assigned Krystal IP')}</p>${wwwInstructions}<p>Current A record: ${escapeHtml(rootCurrent)}<br>${provider ? `DNS appears to be managed by ${escapeHtml(provider)}.` : 'DNS provider could not be identified automatically.'}<br>DNS changes may take time to propagate. The CRM will keep checking automatically.</p></div>` : '';
    const sslInstructions = run.state === 'waiting_for_ssl' ? '<div class="manual-action-card"><strong>SSL pending</strong><p>DNS is correct. Krystal AutoSSL is still issuing the certificate; the CRM will check again automatically.</p></div>' : '';
    const inProgress = !preview && !['waiting_for_dns', 'waiting_for_ssl', 'complete', 'failed', 'action_required'].includes(run.state)
        ? '<div class="manual-action-card"><strong>This is normal — no action needed</strong><p>This can take a couple of minutes. You don\'t need to keep this open — feel free to close it and carry on; this website\'s page will show the result as soon as it\'s ready.</p></div>'
        : '';
    const complete = run.state === 'complete' ? (preview
        ? '<div class="manual-action-card"><strong>Local preview only</strong><p>No WHM account, WordPress installation, DNS connection, SSL certificate, or monitoring connection was created.</p></div>'
        : `<div class="manual-action-card"><strong>Website created successfully</strong><p>Domain: ${escapeHtml(run.domain)}<br>Hosting: Verified in Krystal WHM<br>${run.website_type === 'custom' ? 'Custom code: ws-config.php written — upload the website files to public_html' : `WordPress: ${run.website_type === 'wordpress' ? 'Installed' : 'Not selected'}`}<br>DNS: Connected<br>SSL: Active</p><p><a class="btn btn-outline btn-small" href="https://${escapeHtml(run.domain)}" target="_blank" rel="noopener">Open website</a> ${run.website_type === 'wordpress' ? `<a class="btn btn-outline btn-small" href="https://${escapeHtml(run.domain)}/wp-admin/" target="_blank" rel="noopener">Open WordPress admin</a> ${wordpressLoginActions(run.wordpress_login, run.website?.id)}` : ''}${run.website_type === 'custom' ? `<a class="btn btn-outline btn-small" href="https://${escapeHtml(run.domain)}/ws-admin/" target="_blank" rel="noopener">Open website admin (after upload)</a>` : ''}</p></div>`) : '';
    if (dom.customerWebsiteProvisioningResult) dom.customerWebsiteProvisioningResult.innerHTML = `<strong>${escapeHtml(labels[run.state] || 'Setup in progress')}</strong><br>${run.expected_ip ? `Assigned IP: ${escapeHtml(run.expected_ip)}<br>` : ''}${provider ? `Detected DNS: ${escapeHtml(provider)}<br>` : ''}${run.safe_error ? escapeHtml(run.safe_error) : ''}${inProgress}${dnsInstructions}${sslInstructions}${complete}`;
    if (dom.customerWebsiteProvisioningChecklist) dom.customerWebsiteProvisioningChecklist.innerHTML = (run.steps || []).map((step) => `<div class="customer-connect-domain"><div><strong>${step.status === 'complete' ? '✓' : step.status === 'failed' ? '!' : step.status === 'waiting' ? '◷' : step.status === 'manual_action' ? '↗' : '○'} ${escapeHtml(step.step.replaceAll('_', ' '))}</strong><small>${escapeHtml(step.safe_message || step.status)}</small></div></div>`).join('');
    const check = dom.customerWebsiteKrystalForm?.querySelector('[data-provision-check]');
    if (check) check.hidden = !['waiting_for_dns', 'waiting_for_ssl', 'failed', 'action_required'].includes(run.state);
}

async function refreshCustomerProvisioningRun(retry = false) {
    if (!state.customerProvisioningRunId) return;
    const response = retry ? await api.post(`/api/website-provisioning/${state.customerProvisioningRunId}/retry`) : await api.get(`/api/website-provisioning/${state.customerProvisioningRunId}`);
    const run = response?.data?.data;
    renderCustomerProvisioningRun(run);
    if (run && !['complete', 'failed', 'waiting_for_dns', 'waiting_for_ssl', 'action_required'].includes(run.state)) window.setTimeout(() => refreshCustomerProvisioningRun(false).catch(() => {}), 2500);
}

async function scanCustomerKrystalWebsites() {
    const customer = getCustomerWebsiteTarget();
    if (!dom.customerWebsiteConnectList || !customer?.id) return;
    const server = state.hostingOptions.servers?.[0];
    dom.customerWebsiteConnectList.innerHTML = '<div class="table-empty">Scanning Krystal…</div>';
    if (!server) {
        setFormStatus(dom.customerWebsiteConnectStatus, 'Save the Krystal connection from the Websites page first.', true);
        dom.customerWebsiteConnectList.innerHTML = '';
        return;
    }
    setFormStatus(dom.customerWebsiteConnectStatus, 'Looking for primary and addon domains…');
    try {
        const response = await api.post(`/api/hosting-servers/${server.id}/discover-websites`);
        const domains = response?.data?.data?.domains || [];
        const available = domains.filter((item) => item.state !== 'connected' || Number(item.customer_id) === Number(customer.id));
        setFormStatus(dom.customerWebsiteConnectStatus, `${domains.length} domain${domains.length === 1 ? '' : 's'} found in Krystal.`);
        dom.customerWebsiteConnectList.innerHTML = available.length ? available.map((item) => {
            const sameCustomer = item.state === 'connected' && Number(item.customer_id) === Number(customer.id);
            const action = sameCustomer
                ? '<span class="setup-pill setup-pill-success">Already connected</span>'
                : `<button class="btn btn-primary btn-small" type="button" data-connect-customer-domain="${escapeHtml(item.domain)}" data-hosting-account="${item.hosting_account_id}">Connect</button>`;
            return `<div class="customer-connect-domain"><div><strong>${escapeHtml(item.domain)}</strong><small>${escapeHtml(item.domain_type === 'primary' ? 'Primary domain' : 'Addon domain')} · cPanel ${escapeHtml(item.cpanel_username)}</small></div>${action}</div>`;
        }).join('') : '<div class="table-empty">No unassigned Krystal websites were found.</div>';
    } catch (error) {
        setFormStatus(dom.customerWebsiteConnectStatus, getErrorMessage(error, 'Unable to scan Krystal websites.'), true);
        dom.customerWebsiteConnectList.innerHTML = '';
    }
}

async function handleCustomerKrystalCreate(event) {
    event.preventDefault();
    const customer = getCustomerWebsiteTarget();
    if (!customer?.id || !dom.customerWebsiteKrystalForm) return;
    const server = state.hostingOptions.servers?.[0];
    if (state.hostingOptions.provisioning_available === false) {
        setFormStatus(dom.customerWebsiteKrystalStatus, state.hostingOptions.blocking_reason || 'Live provisioning is not available.', true);
        return;
    }
    const formData = new FormData(dom.customerWebsiteKrystalForm);
    const environment = customerWebsiteEnvironment();
    const enteredDomain = environment === 'development' ? String(state.customerDevelopmentDomain || '') : String(formData.get('domain') || '').trim();
    let domain;
    try {
        const parsed = new URL(/^https?:\/\//i.test(enteredDomain) ? enteredDomain : `https://${enteredDomain}`);
        if (!parsed.hostname) throw new Error();
        domain = parsed.hostname.toLowerCase().replace(/^www\./, '');
    } catch (error) {
        setFormStatus(dom.customerWebsiteKrystalStatus, 'Enter a valid domain, for example example.co.uk.', true);
        return;
    }
    if (!server || !formData.get('hosting_package_id')) {
        setFormStatus(dom.customerWebsiteKrystalStatus, 'Select an available Krystal hosting package.', true);
        return;
    }
    const submit = dom.customerWebsiteKrystalForm.querySelector('button[type="submit"]');
    if (submit) submit.disabled = true;
    setFormStatus(dom.customerWebsiteKrystalStatus, 'Creating the website and Krystal hosting… this can take a couple of minutes.');
    try {
        const response = await api.post('/api/website-provisioning', {
            customer_id: Number(customer.id),
            name: String(formData.get('name') || '').trim(),
            domain,
            environment,
            hosting_server_id: Number(server.id),
            hosting_package_id: Number(formData.get('hosting_package_id')),
            wordpress_profile_id: formData.get('wordpress_profile_id') ? Number(formData.get('wordpress_profile_id')) : null,
            website_type: String(formData.get('website_type') || 'wordpress'),
            options: {
                site_title: String(formData.get('site_title') || formData.get('name') || '').trim(),
                admin_username: String(formData.get('admin_username') || 'webstamp_admin').trim(),
                admin_email: String(formData.get('admin_email') || '').trim() || undefined,
                discourage_search_engines: formData.get('discourage_search_engines') === 'on',
                install_agent: formData.get('install_agent') === 'on',
            },
            idempotency_key: crypto.randomUUID(),
        });
        setCustomerProvisioningStage(5);
        renderCustomerProvisioningRun(response?.data?.data);
        showToast('Website creation started — this can take a couple of minutes. No need to wait here; check the website\'s page any time.');
        window.setTimeout(() => refreshCustomerProvisioningRun(false).catch(() => {}), 1200);
        await refreshWebsiteWizardViews(customer.id);
    } catch (error) {
        setFormStatus(dom.customerWebsiteKrystalStatus, getErrorMessage(error, 'Unable to create the website.'), true);
    } finally {
        if (submit) submit.disabled = false;
    }
}

async function handleCustomerSubmit(event) {
    event.preventDefault();
    if (!dom.customerForm) return;

    const formData = new FormData(dom.customerForm);
    const payload = {
        name: String(formData.get('name') || '').trim(),
        email: String(formData.get('email') || '').trim(),
        phone: String(formData.get('phone') || '').trim() || null,
        billing_address: String(formData.get('billing_address') || '').trim(),
        notes: String(formData.get('notes') || '').trim() || null,
    };

    try {
        let response;
        if (state.editing.customer) {
            response = await api.put(`/api/customers/${state.editing.customer}`, payload);
            setFormStatus(dom.customerFormStatus, 'Customer updated.');
        } else {
            response = await api.post('/api/customers', payload);
            setFormStatus(dom.customerFormStatus, 'Customer created. Portal password: WebStamp123');
        }
        const saved = response?.data?.data ?? response?.data;
        if (saved) {
            const index = state.customerOptions.findIndex((item) => item.id === saved.id);
            if (index >= 0) {
                state.customerOptions[index] = saved;
            } else {
                state.customerOptions.push(saved);
            }
            populateCustomerSelects(state.customerOptions);
            populateCustomerFilterSelects(state.customerOptions);
        }
        await loadCustomers();
        resetCustomerForm();
    } catch (error) {
        setFormStatus(dom.customerFormStatus, getErrorMessage(error, 'Unable to save customer.'), true);
    }
}

async function handleCustomerAction(event) {
    if (event.target.closest('a.email-link, a.phone-link')) {
        event.stopPropagation();
        return;
    }

    const actionButton = event.target.closest('[data-action]');
    if (!actionButton) {
        const row = event.target.closest('.table-row.customers');
        if (row?.dataset?.id) {
            openCustomerDetail(Number(row.dataset.id));
        }
        return;
    }

    const id = Number(actionButton.dataset.id);
    const action = actionButton.dataset.action;
    const customer = state.customers.find((item) => item.id === id);

    if (action === 'edit' && customer) {
        state.editing.customer = id;
        if (dom.customerFormTitle) dom.customerFormTitle.textContent = 'Edit customer';
        dom.customerForm.querySelector('input[name="id"]').value = customer.id;
        dom.customerForm.querySelector('input[name="name"]').value = customer.name || '';
        dom.customerForm.querySelector('input[name="email"]').value = customer.email || '';
        dom.customerForm.querySelector('input[name="phone"]').value = customer.phone || '';
        dom.customerForm.querySelector('textarea[name="billing_address"]').value = customer.billing_address || '';
        dom.customerForm.querySelector('textarea[name="notes"]').value = customer.notes || '';
        setFormStatus(dom.customerFormStatus, 'Editing customer.');
    }

    if (action === 'delete' && id) {
        if (!window.confirm('Delete this customer?')) return;
        try {
            await api.delete(`/api/customers/${id}`);
            if (state.customerOptions.length) {
                state.customerOptions = state.customerOptions.filter((item) => item.id !== id);
                populateCustomerSelects(state.customerOptions);
                populateCustomerFilterSelects(state.customerOptions);
            }
            await loadCustomers();
        } catch (error) {
            setFormStatus(dom.customerFormStatus, 'Unable to delete customer.', true);
        }
    }
}

async function handleCustomerArchiveToggle() {
    if (state.role !== 'admin' || !state.currentCustomer?.id) {
        return;
    }

    const customerId = Number(state.currentCustomer.id);
    if (!customerId) return;

    const isArchived = state.currentCustomer?.is_archived === true;
    const intentLabel = isArchived ? 'unarchive' : 'archive';
    if (!window.confirm(`${isArchived ? 'Unarchive' : 'Archive'} this customer?`)) {
        return;
    }

    if (dom.customerDetailArchive) {
        dom.customerDetailArchive.disabled = true;
    }

    try {
        const endpoint = isArchived ? 'unarchive' : 'archive';
        const response = await api.patch(`/api/customers/${customerId}/${endpoint}`);
        const savedCustomer = response?.data?.data ?? response?.data ?? null;
        if (savedCustomer) {
            state.currentCustomer = {
                ...state.currentCustomer,
                ...savedCustomer,
            };
        }
        updateCustomerArchiveControls();
        await loadCustomerOptions();
        await loadCustomers();
        showToast(`Customer ${intentLabel}d.`);
        await loadCustomerDetail(customerId);
    } catch (error) {
        const message = getErrorMessage(error, `Unable to ${intentLabel} customer.`);
        setFormStatus(dom.customerWebsiteStatus, message, true);
        showToast(message, true);
    } finally {
        if (dom.customerDetailArchive) {
            dom.customerDetailArchive.disabled = false;
        }
    }
}

async function handleCustomerWebsiteSubmit(event) {
    event.preventDefault();
    const customer = getCustomerWebsiteTarget();
    if (!dom.customerWebsiteForm || !customer?.id) return;

    const formData = new FormData(dom.customerWebsiteForm);
    const editingId = state.editing.website;
    const payload = {
        name: String(formData.get('name') || '').trim(),
        login_url: String(formData.get('login_url') || '').trim(),
        notes: String(formData.get('notes') || '').trim() || null,
    };

    if (!editingId) {
        payload.customer_id = customer.id;
    }

    if (!payload.name || !payload.login_url) {
        setFormStatus(dom.customerWebsiteStatus, 'Name and URL are required.', true);
        return;
    }

    try {
        if (editingId) {
            await api.put(`/api/websites/${editingId}`, payload);
            showToast('Website updated.');
        } else {
            await api.post('/api/websites', payload);
            showToast('External website added.');
        }
        await refreshWebsiteWizardViews(customer.id);
        closeCustomerWebsiteModal();
    } catch (error) {
        setFormStatus(dom.customerWebsiteStatus, 'Unable to save website.', true);
    }
}

async function handleCustomerWebsiteAction(event) {
    const actionButton = event.target.closest('[data-action]');
    if (!actionButton) return;
    const id = Number(actionButton.dataset.id);
    const action = actionButton.dataset.action;
    const websites = state.currentCustomer?.websites || [];
    const website = websites.find((item) => item.id === id);

    if (action === 'view' && website) {
        openWebsiteDetail(id, 'customer-detail');
        return;
    }

    if (action === 'edit' && website && dom.customerWebsiteForm) {
        state.editing.website = id;
        if (dom.customerWebsiteModal) dom.customerWebsiteModal.hidden = false;
        setCustomerWebsiteMode('edit');
        const idField = dom.customerWebsiteForm.querySelector('input[name="id"]');
        if (idField) idField.value = website.id;
        dom.customerWebsiteForm.querySelector('input[name="name"]').value = website.name || '';
        dom.customerWebsiteForm.querySelector('input[name="login_url"]').value = website.login_url || '';
        dom.customerWebsiteForm.querySelector('textarea[name="notes"]').value = website.notes || '';
        setFormStatus(dom.customerWebsiteStatus, 'Editing website.');
    }

    if (action === 'delete' && id) {
        if (!window.confirm('Delete this website?')) return;
        try {
            await api.delete(`/api/websites/${id}`);
            if (state.editing.website === id) {
                resetCustomerWebsiteForm();
            }
            await loadCustomerDetail(state.currentCustomer?.id);
        } catch (error) {
            setFormStatus(dom.customerWebsiteStatus, 'Unable to delete website.', true);
        }
    }
}

function formatFileSize(sizeInBytes) {
    const size = Number(sizeInBytes || 0);
    if (!Number.isFinite(size) || size <= 0) return '0 B';
    if (size < 1024) return `${size} B`;
    if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)} KB`;
    return `${(size / (1024 * 1024)).toFixed(1)} MB`;
}

function setJobPhotoActionsEnabled(isEnabled) {
    if (dom.jobPhotosDownloadAll) {
        dom.jobPhotosDownloadAll.disabled = !isEnabled;
    }
    if (dom.jobPhotoFilesInput) {
        dom.jobPhotoFilesInput.disabled = !isEnabled;
    }
    const uploadButton = dom.jobPhotoUploadForm?.querySelector('button[type="submit"]');
    if (uploadButton) {
        uploadButton.disabled = !isEnabled;
    }
}

function getSelectedJobPhotoJobId() {
    const raw = state.editing.jobPhotoJobId ?? dom.jobPhotoJobSelect?.value ?? '';
    const id = Number(raw);
    return Number.isFinite(id) && id > 0 ? id : null;
}

function renderJobPhotosPlaceholder(message) {
    if (!dom.jobPhotosTable) return;
    resetTable(dom.jobPhotosTable);
    const row = document.createElement('div');
    row.className = 'table-row table-empty job-photos';
    row.innerHTML = `<span>${escapeHtml(message)}</span><span></span><span></span><span></span>`;
    dom.jobPhotosTable.appendChild(row);
}

function syncJobPhotoJobOptions() {
    if (!dom.jobPhotoJobSelect) return;

    const previousId = String(state.editing.jobPhotoJobId ?? dom.jobPhotoJobSelect.value ?? '');
    const jobs = state.jobs.filter((job) => Number(job?.id) > 0);

    dom.jobPhotoJobSelect.innerHTML = '';

    if (!jobs.length) {
        const option = document.createElement('option');
        option.value = '';
        option.textContent = 'No jobs available';
        dom.jobPhotoJobSelect.appendChild(option);
        state.editing.jobPhotoJobId = null;
        state.jobPhotos = [];
        setJobPhotoActionsEnabled(false);
        renderJobPhotosPlaceholder('No jobs available.');
        return;
    }

    jobs.forEach((job) => {
        const option = document.createElement('option');
        option.value = String(job.id);
        const customerName = job.customer?.name || getCustomerName(job.customer_id);
        option.textContent = `#${job.id} - ${truncate(job.description, 46)} (${customerName})`;
        dom.jobPhotoJobSelect.appendChild(option);
    });

    const selectedId = jobs.some((job) => String(job.id) === previousId)
        ? previousId
        : String(jobs[0].id);

    dom.jobPhotoJobSelect.value = selectedId;
    state.editing.jobPhotoJobId = Number(selectedId);
    setJobPhotoActionsEnabled(true);
}

function renderJobPhotos() {
    if (!dom.jobPhotosTable) return;
    resetTable(dom.jobPhotosTable);

    if (!state.jobPhotos.length) {
        renderJobPhotosPlaceholder('No photos uploaded for this job yet.');
        return;
    }

    state.jobPhotos.forEach((photo) => {
        const row = document.createElement('div');
        row.className = 'table-row job-photos';
        row.innerHTML = `
            <span>${formatDateWithYear(photo.created_at)}</span>
            <span>${escapeHtml(photo.original_name || 'photo')}</span>
            <span>${escapeHtml(formatFileSize(photo.size))}</span>
            <div class="row-actions">
                <button class="btn btn-outline btn-small" data-action="download-photo" data-id="${photo.id}">Download</button>
            </div>
        `;
        dom.jobPhotosTable.appendChild(row);
    });
}

async function loadJobPhotos() {
    if (!dom.jobPhotosTable) return;
    const jobId = getSelectedJobPhotoJobId();
    if (!jobId) {
        state.jobPhotos = [];
        setJobPhotoActionsEnabled(false);
        renderJobPhotosPlaceholder('Select a job to view uploaded photos.');
        return;
    }

    setJobPhotoActionsEnabled(true);
    renderJobPhotosPlaceholder('Loading photos...');

    try {
        const response = await api.get(`/api/jobs/${jobId}/photos`);
        state.jobPhotos = response?.data?.data ?? [];
        renderJobPhotos();
    } catch (error) {
        state.jobPhotos = [];
        renderJobPhotosPlaceholder('Unable to load photos.');
    }
}

async function downloadJobPhoto(jobId, fileId, filename) {
    try {
        const response = await api.get(`/api/jobs/${jobId}/photos/${fileId}/download`, { responseType: 'blob' });
        const blobUrl = window.URL.createObjectURL(new Blob([response.data]));
        const link = document.createElement('a');
        link.href = blobUrl;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.URL.revokeObjectURL(blobUrl);
    } catch (error) {
        setFormStatus(dom.jobPhotoUploadStatus, getErrorMessage(error, 'Unable to download photo.'), true);
    }
}

async function downloadAllJobPhotos() {
    const jobId = getSelectedJobPhotoJobId();
    if (!jobId) {
        setFormStatus(dom.jobPhotoUploadStatus, 'Select a job first.', true);
        return;
    }

    try {
        const response = await api.get(`/api/jobs/${jobId}/photos/download-all`, { responseType: 'blob' });
        const blobUrl = window.URL.createObjectURL(new Blob([response.data]));
        const link = document.createElement('a');
        link.href = blobUrl;
        link.download = `job-${jobId}-photos.zip`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.URL.revokeObjectURL(blobUrl);
    } catch (error) {
        setFormStatus(dom.jobPhotoUploadStatus, getErrorMessage(error, 'Unable to download all photos.'), true);
    }
}

async function handleJobPhotoUploadSubmit(event) {
    event.preventDefault();
    if (!dom.jobPhotoUploadForm || !dom.jobPhotoFilesInput) return;

    const jobId = getSelectedJobPhotoJobId();
    if (!jobId) {
        setFormStatus(dom.jobPhotoUploadStatus, 'Select a job first.', true);
        return;
    }

    const files = Array.from(dom.jobPhotoFilesInput.files || []);
    if (!files.length) {
        setFormStatus(dom.jobPhotoUploadStatus, 'Choose one or more images first.', true);
        return;
    }

    const formData = new FormData();
    files.forEach((file) => formData.append('photos[]', file));

    try {
        await api.post(`/api/jobs/${jobId}/photos`, formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
        });
        setFormStatus(dom.jobPhotoUploadStatus, `${files.length} photo${files.length === 1 ? '' : 's'} uploaded.`);
        dom.jobPhotoUploadForm.reset();
        await loadJobPhotos();
    } catch (error) {
        setFormStatus(dom.jobPhotoUploadStatus, getErrorMessage(error, 'Unable to upload photos.'), true);
    }
}

async function handleJobPhotoAction(event) {
    const actionButton = event.target.closest('[data-action]');
    if (!actionButton) return;
    const action = actionButton.dataset.action;
    const fileId = Number(actionButton.dataset.id);
    const jobId = getSelectedJobPhotoJobId();
    if (!jobId || !fileId) return;

    if (action === 'download-photo') {
        const photo = state.jobPhotos.find((item) => Number(item.id) === fileId);
        const filename = photo?.original_name || `job-photo-${fileId}.jpg`;
        await downloadJobPhoto(jobId, fileId, filename);
    }
}

async function loadJobs(append = false) {
    if (!dom.jobsTable) return;
    setFormStatus(dom.jobFormStatus, '');
    updateJobArchiveControls();
    setLoadMoreLoading('jobs', true);
    if (!append) {
        resetPagination('jobs');
        resetTable(dom.jobsTable);
        const loadingRow = document.createElement('div');
        loadingRow.className = 'table-row table-empty jobs';
        loadingRow.innerHTML = '<span>Loading jobs...</span><span></span><span></span><span></span><span></span><span></span>';
        dom.jobsTable.appendChild(loadingRow);
    }

    try {
        const page = append ? state.pagination.jobs.page + 1 : 1;
        const query = buildQuery({
            per_page: 20,
            page,
            status: state.filters.jobs.status,
            customer_id: state.filters.jobs.customer,
            archived: isViewingArchivedJobs() ? 1 : undefined,
        });
        const response = await api.get(`/api/jobs${query}`);
        const items = response?.data?.data ?? [];
        state.jobs = append ? [...state.jobs, ...items] : items;
        updatePagination('jobs', response, append);
        renderJobs();
        syncJobPhotoJobOptions();
        if (state.view === 'jobs' && state.editing.jobPhotoJobId) {
            loadJobPhotos();
        }
    } catch (error) {
        resetTable(dom.jobsTable);
        const emptyRow = document.createElement('div');
        emptyRow.className = 'table-row table-empty jobs';
        emptyRow.innerHTML = '<span>Unable to load jobs.</span><span></span><span></span><span></span><span></span><span></span>';
        dom.jobsTable.appendChild(emptyRow);
        state.jobs = [];
        syncJobPhotoJobOptions();
    } finally {
        setLoadMoreLoading('jobs', false);
    }
}

function renderJobs() {
    if (!dom.jobsTable) return;
    resetTable(dom.jobsTable);

    if (!state.jobs.length) {
        const emptyRow = document.createElement('div');
        emptyRow.className = 'table-row table-empty jobs';
        emptyRow.innerHTML = `<span>${isViewingArchivedJobs() ? 'No archived jobs yet.' : 'No jobs yet.'}</span><span></span><span></span><span></span><span></span><span></span>`;
        dom.jobsTable.appendChild(emptyRow);
        return;
    }

    state.jobs.forEach((job) => {
        const row = document.createElement('div');
        row.className = 'table-row jobs';
        const archiveAction = job.is_archived
            ? `<button class="btn btn-outline btn-small" data-action="unarchive" data-id="${job.id}">Unarchive</button>`
            : `<button class="btn btn-outline btn-small" data-action="archive" data-id="${job.id}">Archive</button>`;
        row.innerHTML = `
            <span>#${job.id}</span>
            <span>${escapeHtml(truncate(job.description, 40))}</span>
            <span>${escapeHtml(job.customer?.name || getCustomerName(job.customer_id))}</span>
            <span>${formatCurrency(Number(job.cost))}</span>
            <span>${escapeHtml(job.status)}</span>
            <div class="row-actions">
                ${job.is_archived ? '' : `<button class="btn btn-outline btn-small" data-action="create-task" data-id="${job.id}">Create task</button>`}
                <button class="btn btn-outline btn-small" data-action="edit" data-id="${job.id}">Edit</button>
                ${archiveAction}
                <button class="btn btn-outline btn-small" data-action="delete" data-id="${job.id}">Delete</button>
            </div>
        `;
        dom.jobsTable.appendChild(row);
    });
}

function resetJobForm() {
    if (!dom.jobForm) return;
    dom.jobForm.reset();
    dom.jobForm.querySelector('input[name="id"]').value = '';
    state.editing.job = null;
    if (dom.jobFormTitle) dom.jobFormTitle.textContent = 'New job';
    setFormStatus(dom.jobFormStatus, '');
}

async function handleJobSubmit(event) {
    event.preventDefault();
    if (!dom.jobForm) return;

    const formData = new FormData(dom.jobForm);
    const payload = {
        customer_id: Number(formData.get('customer_id')),
        description: String(formData.get('description') || '').trim(),
        notes: String(formData.get('notes') || '').trim() || null,
        cost: Number(formData.get('cost')),
        status: formData.get('status') || 'draft',
    };

    try {
        if (state.editing.job) {
            await api.put(`/api/jobs/${state.editing.job}`, payload);
            setFormStatus(dom.jobFormStatus, 'Job updated.');
        } else {
            await api.post('/api/jobs', payload);
            setFormStatus(dom.jobFormStatus, 'Job created.');
        }
        clearInvoiceBillableCache('job');
        await loadJobs();
        resetJobForm();
    } catch (error) {
        setFormStatus(dom.jobFormStatus, 'Unable to save job.', true);
    }
}

async function handleJobAction(event) {
    const actionButton = event.target.closest('[data-action]');
    if (!actionButton) return;
    const id = Number(actionButton.dataset.id);
    const action = actionButton.dataset.action;
    const job = state.jobs.find((item) => item.id === id);

    if (action === 'edit' && job) {
        state.editing.job = id;
        if (dom.jobFormTitle) dom.jobFormTitle.textContent = 'Edit job';
        dom.jobForm.querySelector('input[name="id"]').value = job.id;
        dom.jobForm.querySelector('select[name="customer_id"]').value = job.customer_id;
        dom.jobForm.querySelector('input[name="description"]').value = job.description || '';
        dom.jobForm.querySelector('textarea[name="notes"]').value = job.notes || '';
        dom.jobForm.querySelector('input[name="cost"]').value = job.cost || '';
        dom.jobForm.querySelector('select[name="status"]').value = job.status || 'draft';
        setFormStatus(dom.jobFormStatus, 'Editing job.');
    }

    if (action === 'create-task' && job && canManageOperations()) {
        setActiveView('tasks');
        setTimeout(() => {
            if (dom.taskJobSelect) dom.taskJobSelect.value = String(job.id);
            if (dom.taskForm?.querySelector('input[name="title"]')) {
                dom.taskForm.querySelector('input[name="title"]').value = job.description || '';
            }
            if (dom.taskForm?.querySelector('textarea[name="description"]')) {
                dom.taskForm.querySelector('textarea[name="description"]').value = job.notes || '';
            }
        }, 100);
    }

    if ((action === 'archive' || action === 'unarchive') && job) {
        const label = action === 'archive' ? 'Archive' : 'Unarchive';
        if (!window.confirm(`${label} this job?`)) return;
        try {
            await api.patch(`/api/jobs/${id}/${action}`);
            clearInvoiceBillableCache('job');
            showToast(`Job ${action}d.`);
            await loadJobs();
        } catch (error) {
            setFormStatus(dom.jobFormStatus, getErrorMessage(error, `Unable to ${action} job.`), true);
        }
    }

    if (action === 'delete' && id) {
        if (!window.confirm('Delete this job?')) return;
        try {
            await api.delete(`/api/jobs/${id}`);
            clearInvoiceBillableCache('job');
            await loadJobs();
        } catch (error) {
            setFormStatus(dom.jobFormStatus, 'Unable to delete job.', true);
        }
    }
}

async function loadCostMonths(preferredMonth = state.costsSelectedMonth) {
    if (!dom.costsMonths) return;
    try {
        const response = await api.get('/api/costs/months');
        state.costsMonths = response?.data?.months ?? [];
        state.costsSelectedMonth = preferredMonth || response?.data?.selected_month || state.costsMonths.at(-1)?.month;
        renderCostMonths();
        await loadCosts();
    } catch (error) {
        dom.costsMonths.innerHTML = '<div class="monthly-finance-empty">Unable to load cost months.</div>';
    }
}

function renderCostMonths() {
    if (!dom.costsMonths) return;
    dom.costsMonths.innerHTML = state.costsMonths.map((month) => `<button type="button" class="monthly-finance-month${month.month === state.costsSelectedMonth ? ' active' : ''}" data-cost-month="${escapeHtml(month.month)}"><span>${escapeHtml(month.label)}</span><strong>${formatCurrency(Number(month.total))}</strong></button>`).join('');
    if (dom.costsAllMonthsTotal) dom.costsAllMonthsTotal.textContent = formatCurrency(state.costsMonths.reduce((total, month) => total + Number(month.total || 0), 0));
    const selected = state.costsMonths.find((month) => month.month === state.costsSelectedMonth);
    if (dom.costsSelectedMonth) dom.costsSelectedMonth.textContent = selected?.label || '--';
}

async function loadCosts() {
    if (!dom.costsTable || !state.costsSelectedMonth) return;
    try {
        const response = await api.get(`/api/costs/monthly?month=${encodeURIComponent(state.costsSelectedMonth)}`);
        state.costs = response?.data?.entries ?? [];
        if (dom.costsMonthTotal) dom.costsMonthTotal.textContent = formatCurrency(Number(response?.data?.total ?? 0));
        if (dom.costsRecurringTotal) dom.costsRecurringTotal.textContent = formatCurrency(Number(response?.data?.recurring_total ?? 0));
        if (dom.costsOneOffTotal) dom.costsOneOffTotal.textContent = formatCurrency(Number(response?.data?.one_off_total ?? 0));
        renderCosts();
    } catch (error) {
        resetTable(dom.costsTable);
        dom.costsTable.insertAdjacentHTML('beforeend', '<div class="table-row table-empty costs"><span>Unable to load costs.</span><span></span><span></span><span></span><span></span><span></span></div>');
    }
}

function renderCosts() {
    if (!dom.costsTable) return;
    resetTable(dom.costsTable);

    if (!state.costs.length) {
        const emptyRow = document.createElement('div');
        emptyRow.className = 'table-row table-empty costs';
        emptyRow.innerHTML = '<span>No costs yet.</span><span></span><span></span><span></span><span></span><span></span>';
        dom.costsTable.appendChild(emptyRow);
        return;
    }

    state.costs.forEach((cost) => {
        const row = document.createElement('div');
        row.className = 'table-row costs';
        const receiptButton = cost.receipt_file_id && cost.cost_id
            ? `<button class="btn btn-outline btn-small" data-action="receipt" data-id="${cost.cost_id}">Download</button>`
            : '<span class="muted">—</span>';
        const costType = cost.entry_type === 'recurring'
            ? (cost.manually_edited ? 'Recurring (edited)' : 'Recurring')
            : 'One-off';
        let actions = '';
        if (cost.editable && cost.cost_id) {
            actions = `<button class="btn btn-outline btn-small" data-action="edit" data-id="${cost.cost_id}">Edit</button><button class="btn btn-outline btn-small" data-action="delete" data-id="${cost.cost_id}" data-month="${cost.recurring_cost_id ? '1' : ''}">Delete</button>`;
        } else if (cost.recurring_cost_id) {
            actions = `<button class="btn btn-outline btn-small" data-action="edit-recurring" data-id="${cost.recurring_cost_id}">Edit schedule</button><button class="btn btn-outline btn-small" data-action="delete-recurring" data-id="${cost.recurring_cost_id}">Delete</button>`;
        } else if (cost.cost_id) {
            actions = `<button class="btn btn-outline btn-small" data-action="delete" data-id="${cost.cost_id}" data-recurring="1">Delete</button>`;
        }

        row.innerHTML = `
            <span>${formatDate(cost.incurred_on)}</span>
            <span>${escapeHtml(truncate(cost.description, 42))}</span>
            <span>${formatCurrency(Number(cost.amount))}</span>
            <span>${escapeHtml(costType)}</span>
            <span>${receiptButton}</span>
            <div class="row-actions">${actions}</div>
        `;
        dom.costsTable.appendChild(row);
    });
}

function resetCostForm() {
    if (!dom.costForm) return;
    dom.costForm.reset();
    dom.costForm.querySelector('input[name="id"]').value = '';
    state.editing.cost = null;
    if (dom.costFormTitle) dom.costFormTitle.textContent = 'New one-off cost';
    setFormStatus(dom.costFormStatus, '');
}

const RECEIPT_IMAGE_MAX_BYTES = 1.5 * 1024 * 1024;
const RECEIPT_IMAGE_MAX_DIMENSION = 2400;
const RECEIPT_SERVER_TYPES = ['image/png', 'image/jpeg', 'image/webp'];

// Phone photos/screenshots are often 10-25MB, well over the server's 5MB receipt limit.
// Downscale and re-encode large (or unsupported, e.g. HEIC) images to JPEG before upload.
async function prepareReceiptFile(file) {
    if (!(file instanceof File) || !file.size || !file.type.startsWith('image/')) return file;
    if (file.size <= RECEIPT_IMAGE_MAX_BYTES && RECEIPT_SERVER_TYPES.includes(file.type)) return file;

    try {
        const bitmap = await createImageBitmap(file);
        const scale = Math.min(1, RECEIPT_IMAGE_MAX_DIMENSION / Math.max(bitmap.width, bitmap.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(bitmap.width * scale);
        canvas.height = Math.round(bitmap.height * scale);
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
        bitmap.close?.();

        const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.85));
        if (!blob) return file;

        const baseName = file.name.replace(/\.[^.]+$/, '') || 'receipt';
        return new File([blob], `${baseName}.jpg`, { type: 'image/jpeg' });
    } catch (error) {
        return file;
    }
}

async function handleCostSubmit(event) {
    event.preventDefault();
    if (!dom.costForm) return;

    const formData = new FormData(dom.costForm);
    formData.set('is_recurring', '0');

    const receipt = formData.get('receipt');
    if (receipt instanceof File) {
        if (!receipt.size) {
            formData.delete('receipt');
        } else {
            const prepared = await prepareReceiptFile(receipt);
            if (prepared !== receipt) formData.set('receipt', prepared, prepared.name);
        }
    }

    try {
        if (state.editing.cost) {
            formData.append('_method', 'PUT');
            await api.post(`/api/costs/${state.editing.cost}`, formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });
            setFormStatus(dom.costFormStatus, 'Cost updated.');
        } else {
            await api.post('/api/costs', formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });
            setFormStatus(dom.costFormStatus, 'Cost created.');
        }
        await loadCostMonths();
        resetCostForm();
    } catch (error) {
        setFormStatus(dom.costFormStatus, getErrorMessage(error, 'Unable to save cost.'), true);
    }
}

function filenameFromDisposition(header) {
    if (!header) return '';
    const encoded = header.match(/filename\*\s*=\s*(?:UTF-8'')?([^;]+)/i);
    if (encoded) {
        try { return decodeURIComponent(encoded[1].trim().replace(/^"|"$/g, '')); } catch (error) { /* fall through */ }
    }
    const plain = header.match(/filename\s*=\s*"?([^";]+)"?/i);
    return plain ? plain[1].trim() : '';
}

async function downloadReceipt(id, fallbackName = `receipt-${id}`, statusElement = dom.costFormStatus) {
    try {
        const response = await api.get(`/api/costs/${id}/receipt`, { responseType: 'blob' });
        const contentType = response.headers?.['content-type'] || response.data?.type || '';
        const filename = filenameFromDisposition(response.headers?.['content-disposition']) || fallbackName;
        const blobUrl = window.URL.createObjectURL(new Blob([response.data], contentType ? { type: contentType } : undefined));
        const link = document.createElement('a');
        link.href = blobUrl;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.setTimeout(() => window.URL.revokeObjectURL(blobUrl), 1000);
    } catch (error) {
        setFormStatus(statusElement, 'Unable to download receipt.', true);
    }
}

function toIsoDate(date) {
    const pad = (value) => String(value).padStart(2, '0');
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function formatUkDate(value) {
    if (!value) return '';
    const [year, month, day] = String(value).slice(0, 10).split('-').map(Number);
    if (!year || !month || !day) return '';
    return new Date(year, month - 1, day).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

function costRangePreset(preset, today = new Date()) {
    const year = today.getFullYear();
    const month = today.getMonth();
    // UK tax year runs 6 April to 5 April.
    const taxYearStart = today >= new Date(year, 3, 6) ? year : year - 1;
    switch (preset) {
        case 'this-month': return [new Date(year, month, 1), new Date(year, month + 1, 0)];
        case 'last-month': return [new Date(year, month - 1, 1), new Date(year, month, 0)];
        case 'last-3-months': return [new Date(year, month - 2, 1), new Date(year, month + 1, 0)];
        case 'tax-year': return [new Date(taxYearStart, 3, 6), new Date(taxYearStart + 1, 3, 5)];
        case 'last-tax-year': return [new Date(taxYearStart - 1, 3, 6), new Date(taxYearStart, 3, 5)];
        default: return null;
    }
}

function getCostRange() {
    const from = dom.costsRangeFrom?.value;
    const to = dom.costsRangeTo?.value;
    if (!from || !to) {
        setFormStatus(dom.costsRangeStatus, 'Choose a from and to date.', true);
        return null;
    }
    if (from > to) {
        setFormStatus(dom.costsRangeStatus, 'The from date must be on or before the to date.', true);
        return null;
    }
    return { from, to };
}

function renderCostRangeEmpty(message) {
    resetTable(dom.costsRangeTable);
    dom.costsRangeTable.insertAdjacentHTML('beforeend', `<div class="table-row table-empty costs-range"><span>${escapeHtml(message)}</span><span></span><span></span><span></span><span></span></div>`);
}

async function loadCostRange() {
    if (!dom.costsRangeTable) return;
    const range = getCostRange();
    if (!range) return;
    state.costsRange = range;
    setFormStatus(dom.costsRangeStatus, 'Loading costs...');
    if (dom.costsRangeExport) dom.costsRangeExport.disabled = true;

    try {
        const params = new URLSearchParams(range);
        const response = await api.get(`/api/costs/range?${params}`);
        const data = response?.data ?? {};
        state.costsRangeEntries = data.entries ?? [];
        if (dom.costsRangeTotal) dom.costsRangeTotal.textContent = formatCurrency(Number(data.total ?? 0));
        if (dom.costsRangeRecurring) dom.costsRangeRecurring.textContent = formatCurrency(Number(data.recurring_total ?? 0));
        if (dom.costsRangeOneOff) dom.costsRangeOneOff.textContent = formatCurrency(Number(data.one_off_total ?? 0));
        if (dom.costsRangeCount) dom.costsRangeCount.textContent = String(data.count ?? state.costsRangeEntries.length);
        setFormStatus(dom.costsRangeStatus, `Showing ${formatUkDate(range.from)} to ${formatUkDate(range.to)}.`);
        renderCostRange();
        if (dom.costsRangeExport) dom.costsRangeExport.disabled = false;
    } catch (error) {
        setFormStatus(dom.costsRangeStatus, getErrorMessage(error, 'Unable to load costs for those dates.'), true);
        renderCostRangeEmpty('Unable to load costs.');
    }
}

function renderCostRange() {
    if (!dom.costsRangeTable) return;
    const entries = state.costsRangeEntries || [];
    if (!entries.length) {
        renderCostRangeEmpty('No costs between these dates.');
        return;
    }

    resetTable(dom.costsRangeTable);
    entries.forEach((cost) => {
        const row = document.createElement('div');
        row.className = 'table-row costs-range';
        const receipt = cost.receipt_file_id && cost.cost_id
            ? `<button class="btn btn-outline btn-small" type="button" data-range-receipt="${cost.cost_id}">Download</button>`
            : '<span class="muted">—</span>';
        row.innerHTML = `
            <span>${escapeHtml(formatUkDate(cost.incurred_on))}</span>
            <span>${escapeHtml(cost.description || '')}</span>
            <span>${cost.entry_type === 'recurring' ? 'Recurring' : 'One-off'}</span>
            <span>${formatCurrency(Number(cost.amount))}</span>
            <span>${receipt}</span>
        `;
        dom.costsRangeTable.appendChild(row);
    });
}

async function exportCostRange() {
    const range = state.costsRange || getCostRange();
    if (!range) return;
    const button = dom.costsRangeExport;
    if (button) { button.disabled = true; button.textContent = 'Exporting...'; }
    try {
        const params = new URLSearchParams(range);
        const response = await api.get(`/api/costs/export?${params}`, { responseType: 'blob' });
        const blobUrl = window.URL.createObjectURL(new Blob([response.data], { type: 'text/csv;charset=utf-8' }));
        const link = document.createElement('a');
        link.href = blobUrl;
        link.download = `webstamp-costs-${range.from}-to-${range.to}.csv`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.URL.revokeObjectURL(blobUrl);
    } catch (error) {
        setFormStatus(dom.costsRangeStatus, 'Unable to export costs.', true);
    } finally {
        if (button) { button.disabled = false; button.textContent = 'Export spreadsheet'; }
    }
}

function initCostRange() {
    if (!dom.costsRangeFrom || !dom.costsRangeTo) return;
    if (!dom.costsRangeFrom.value || !dom.costsRangeTo.value) {
        const [from, to] = costRangePreset('this-month');
        dom.costsRangeFrom.value = toIsoDate(from);
        dom.costsRangeTo.value = toIsoDate(to);
    }
    loadCostRange();
}

async function handleCostAction(event) {
    const actionButton = event.target.closest('[data-action]');
    if (!actionButton) return;
    const id = Number(actionButton.dataset.id);
    const action = actionButton.dataset.action;
    const cost = state.costs.find((item) => item.cost_id === id);

    if (action === 'edit' && cost) {
        state.editing.cost = id;
        const isScheduleMonth = Boolean(cost.recurring_cost_id);
        if (dom.costFormTitle) {
            dom.costFormTitle.textContent = isScheduleMonth
                ? `Edit ${formatMonth(cost.incurred_on)} payment`
                : 'Edit cost';
        }
        dom.costForm.querySelector('input[name="id"]').value = cost.id;
        dom.costForm.querySelector('textarea[name="description"]').value = cost.description || '';
        dom.costForm.querySelector('input[name="amount"]').value = cost.amount || '';
        dom.costForm.querySelector('input[name="incurred_on"]').value = formatDateInput(cost.incurred_on) || '';
        dom.costForm.querySelector('textarea[name="notes"]').value = cost.notes || '';
        dom.costForm.querySelector('input[name="receipt"]').value = '';
        setFormStatus(dom.costFormStatus, isScheduleMonth
            ? 'Changes only apply to this month. Other months and the recurring schedule stay the same.'
            : 'Editing cost.');
        dom.costForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
        dom.costForm.querySelector('input[name="amount"]')?.focus({ preventScroll: true });
    }

    if (action === 'receipt' && cost && cost.receipt_file_id) {
        const filename = cost.receipt_file?.original_name || `receipt-${cost.cost_id}`;
        await downloadReceipt(cost.cost_id, filename);
    }

    if (action === 'delete' && id) {
        const message = actionButton.dataset.month
            ? `Delete this month's ${cost?.description ? `"${cost.description}" ` : ''}payment? Other months and the recurring schedule are not affected.`
            : actionButton.dataset.recurring
                ? 'Delete this recurring cost? It will be removed from every month, including past months.'
                : 'Delete this cost?';
        if (!window.confirm(message)) return;
        try {
            await api.delete(`/api/costs/${id}`);
            await loadCostMonths();
        } catch (error) {
            setFormStatus(dom.costFormStatus, 'Unable to delete cost.', true);
        }
    }

    if (action === 'edit-recurring' && id) editRecurringCost(id);
    if (action === 'delete-recurring' && id) await deleteRecurringCost(id);
}

async function deleteRecurringCost(id) {
    if (!window.confirm('Delete this recurring cost? It will be removed from every month, including past months. Use "Stop" instead if you want to keep previous months.')) return;
    try {
        await api.delete(`/api/recurring-costs/${id}/permanent`);
        if (state.editing.recurringCost === Number(id)) resetRecurringCostForm();
        await Promise.all([loadRecurringCosts(), loadCostMonths()]);
    } catch (error) {
        setFormStatus(dom.recurringCostFormStatus, getErrorMessage(error, 'Unable to delete recurring cost.'), true);
    }
}

async function loadRecurringCosts() {
    if (!dom.recurringCostsList) return;
    try {
        state.recurringCosts = (await api.get('/api/recurring-costs'))?.data?.data ?? [];
        dom.recurringCostsList.innerHTML = state.recurringCosts.length ? state.recurringCosts.map((cost) => `<div class="site-card"><div><div class="site-name">${escapeHtml(cost.description)}</div><div class="site-meta">${formatCurrency(Number(cost.current_amount))} · ${escapeHtml(cost.frequency)} · from ${formatDate(cost.starts_on)}${cost.active ? '' : ` · stopped ${formatDate(cost.ends_on)}`}</div></div><div class="row-actions"><button class="btn btn-outline btn-small" data-recurring-action="edit" data-id="${cost.id}">Edit / change price</button>${cost.active ? `<button class="btn btn-outline btn-small" data-recurring-action="stop" data-id="${cost.id}">Stop</button>` : ''}<button class="btn btn-outline btn-small" data-recurring-action="delete" data-id="${cost.id}">Delete</button></div></div>`).join('') : '<div class="form-hint">No recurring costs yet.</div>';
    } catch { dom.recurringCostsList.innerHTML = '<div class="form-hint">Unable to load recurring costs.</div>'; }
}

function resetRecurringCostForm() {
    if (!dom.recurringCostForm) return;
    dom.recurringCostForm.reset(); state.editing.recurringCost = null;
    dom.recurringCostForm.querySelector('input[name="id"]').value = '';
    dom.recurringCostStartField.hidden = false; dom.recurringCostEffectiveField.hidden = true;
    dom.recurringCostForm.querySelector('[name="starts_on"]').required = true;
    dom.recurringCostForm.querySelector('[name="effective_from"]').required = false;
    dom.recurringCostForm.querySelector('[name="frequency"]').disabled = false;
    dom.recurringCostFormTitle.textContent = 'New recurring cost'; setFormStatus(dom.recurringCostFormStatus, '');
}

function editRecurringCost(id) {
    const cost = state.recurringCosts.find((item) => item.id === Number(id)); if (!cost) return;
    state.editing.recurringCost = cost.id; const form = dom.recurringCostForm;
    form.querySelector('[name="id"]').value = cost.id; form.querySelector('[name="description"]').value = cost.description || '';
    form.querySelector('[name="amount"]').value = cost.current_amount; form.querySelector('[name="starts_on"]').value = cost.starts_on || '';
    form.querySelector('[name="frequency"]').value = cost.frequency; form.querySelector('[name="notes"]').value = cost.notes || '';
    const nextMonth = new Date(); nextMonth.setMonth(nextMonth.getMonth() + 1, 1); form.querySelector('[name="effective_from"]').value = nextMonth.toISOString().slice(0, 7);
    dom.recurringCostStartField.hidden = true; dom.recurringCostEffectiveField.hidden = false;
    form.querySelector('[name="starts_on"]').required = false; form.querySelector('[name="effective_from"]').required = true;
    form.querySelector('[name="frequency"]').disabled = true;
    dom.recurringCostFormTitle.textContent = 'Edit recurring cost'; setFormStatus(dom.recurringCostFormStatus, 'Choose when any new price should start. Earlier months will not change.');
    form.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

async function handleRecurringCostSubmit(event) {
    event.preventDefault(); const form = dom.recurringCostForm; const values = Object.fromEntries(new FormData(form).entries());
    try {
        if (state.editing.recurringCost) await api.put(`/api/recurring-costs/${state.editing.recurringCost}`, { description: values.description, amount: values.amount, effective_from: `${values.effective_from}-01`, notes: values.notes });
        else await api.post('/api/recurring-costs', values);
        resetRecurringCostForm(); await Promise.all([loadRecurringCosts(), loadCostMonths()]);
    } catch (error) { setFormStatus(dom.recurringCostFormStatus, getErrorMessage(error, 'Unable to save recurring cost.'), true); }
}

async function loadSubscriptions(append = false) {
    if (!dom.subscriptionsTable) return;
    setFormStatus(dom.subscriptionFormStatus, '');
    setLoadMoreLoading('subscriptions', true);
    if (!append) {
        resetPagination('subscriptions');
        resetTable(dom.subscriptionsTable);
        const loadingRow = document.createElement('div');
        loadingRow.className = 'table-row table-empty subscriptions';
        loadingRow.innerHTML = '<span>Loading subscriptions...</span><span></span><span></span><span></span><span></span><span></span><span></span>';
        dom.subscriptionsTable.appendChild(loadingRow);
    }

    try {
        const page = append ? state.pagination.subscriptions.page + 1 : 1;
        const query = buildQuery({
            per_page: 20,
            page,
            status: state.filters.subscriptions.status,
            customer_id: state.filters.subscriptions.customer,
        });
        const response = await api.get(`/api/subscriptions${query}`);
        const items = response?.data?.data ?? [];
        state.subscriptions = append ? [...state.subscriptions, ...items] : items;
        updatePagination('subscriptions', response, append);
        renderSubscriptions();
    } catch (error) {
        resetTable(dom.subscriptionsTable);
        const emptyRow = document.createElement('div');
        emptyRow.className = 'table-row table-empty subscriptions';
        emptyRow.innerHTML = '<span>Unable to load subscriptions.</span><span></span><span></span><span></span><span></span><span></span><span></span>';
        dom.subscriptionsTable.appendChild(emptyRow);
    } finally {
        setLoadMoreLoading('subscriptions', false);
    }
}

function renderSubscriptions() {
    if (!dom.subscriptionsTable) return;
    resetTable(dom.subscriptionsTable);

    if (!state.subscriptions.length) {
        const emptyRow = document.createElement('div');
        emptyRow.className = 'table-row table-empty subscriptions';
        emptyRow.innerHTML = '<span>No subscriptions yet.</span><span></span><span></span><span></span><span></span><span></span><span></span>';
        dom.subscriptionsTable.appendChild(emptyRow);
        return;
    }

    state.subscriptions.forEach((subscription) => {
        const row = document.createElement('div');
        row.className = 'table-row subscriptions';
        row.innerHTML = `
            <span>#${subscription.id}</span>
            <span>${escapeHtml(truncate(subscription.description, 36))}</span>
            <span>${escapeHtml(subscription.customer?.name || getCustomerName(subscription.customer_id))}</span>
            <span>${formatCurrency(Number(subscription.monthly_cost))}</span>
            <span>${escapeHtml(subscription.status)}</span>
            <span>${formatDate(subscription.next_invoice_date)}</span>
            <div class="row-actions">
                <button class="btn btn-outline btn-small" data-action="edit" data-id="${subscription.id}">Edit</button>
                <button class="btn btn-outline btn-small" data-action="delete" data-id="${subscription.id}">Delete</button>
            </div>
        `;
        dom.subscriptionsTable.appendChild(row);
    });
}

function renderSubscriptionMonths(errorMessage = '') {
    if (!dom.subscriptionMonthsTable) return;
    resetTable(dom.subscriptionMonthsTable);

    if (!state.editing.subscription) {
        const emptyRow = document.createElement('div');
        emptyRow.className = 'table-row table-empty subscription-months';
        emptyRow.innerHTML = '<span>Select a subscription to track months.</span><span></span><span></span><span></span>';
        dom.subscriptionMonthsTable.appendChild(emptyRow);
        return;
    }

    if (errorMessage) {
        const emptyRow = document.createElement('div');
        emptyRow.className = 'table-row table-empty subscription-months';
        emptyRow.innerHTML = `<span>${escapeHtml(errorMessage)}</span><span></span><span></span><span></span>`;
        dom.subscriptionMonthsTable.appendChild(emptyRow);
        return;
    }

    if (!state.subscriptionMonths.length) {
        const emptyRow = document.createElement('div');
        emptyRow.className = 'table-row table-empty subscription-months';
        emptyRow.innerHTML = '<span>No monthly entries yet.</span><span></span><span></span><span></span>';
        dom.subscriptionMonthsTable.appendChild(emptyRow);
        return;
    }

    state.subscriptionMonths.forEach((month) => {
        const row = document.createElement('div');
        row.className = 'table-row subscription-months';
        const paymentStatus = month.payment_status === 'paid' ? 'paid' : 'unpaid';
        const nextPaymentStatus = paymentStatus === 'paid' ? 'unpaid' : 'paid';
        const toggleLabel = paymentStatus === 'paid' ? 'Mark unpaid' : 'Mark paid';
        const paymentClass = paymentStatus === 'paid' ? 'payment-status payment-status-paid' : 'payment-status payment-status-unpaid';
        row.innerHTML = `
            <span>${formatMonth(month.month_start)}</span>
            <span>${escapeHtml(month.subscription_status || 'active')}</span>
            <span class="${paymentClass}">${escapeHtml(paymentStatus)}</span>
            <div class="row-actions">
                <button type="button" class="btn btn-outline btn-small" data-action="toggle-payment" data-id="${month.id}" data-next-status="${nextPaymentStatus}">${toggleLabel}</button>
            </div>
        `;
        dom.subscriptionMonthsTable.appendChild(row);
    });
}

async function loadSubscriptionMonths(subscriptionId = state.editing.subscription) {
    if (!dom.subscriptionMonthsTable) return;

    if (!subscriptionId) {
        state.subscriptionMonths = [];
        setFormStatus(dom.subscriptionMonthsStatus, '');
        renderSubscriptionMonths();
        return;
    }

    setFormStatus(dom.subscriptionMonthsStatus, '');
    resetTable(dom.subscriptionMonthsTable);
    const loadingRow = document.createElement('div');
    loadingRow.className = 'table-row table-empty subscription-months';
    loadingRow.innerHTML = '<span>Loading monthly tracking...</span><span></span><span></span><span></span>';
    dom.subscriptionMonthsTable.appendChild(loadingRow);

    try {
        const response = await api.get(`/api/subscriptions/${subscriptionId}/months`);
        state.subscriptionMonths = response?.data?.data ?? [];
        renderSubscriptionMonths();
    } catch (error) {
        state.subscriptionMonths = [];
        renderSubscriptionMonths('Unable to load monthly tracking.');
    }
}

async function handleSubscriptionMonthAction(event) {
    event.preventDefault();

    const actionButton = event.target.closest('[data-action]');
    if (!actionButton) return;

    const action = actionButton.dataset.action;
    const monthId = Number(actionButton.dataset.id);
    const nextStatus = actionButton.dataset.nextStatus;
    const subscriptionId = state.editing.subscription;

    if (action !== 'toggle-payment' || !monthId || !subscriptionId) {
        return;
    }

    actionButton.disabled = true;

    try {
        const payload = {
            payment_status: nextStatus === 'paid' ? 'paid' : 'unpaid',
        };

        try {
            await api.post(`/api/subscription-months/${monthId}/payment`, payload);
        } catch (error) {
            const statusCode = Number(error?.response?.status || 0);

            if (statusCode !== 404 && statusCode !== 405) {
                throw error;
            }

            try {
                await api.post(`/api/subscriptions/${subscriptionId}/months/${monthId}/payment`, payload);
            } catch (nestedError) {
                const nestedStatusCode = Number(nestedError?.response?.status || 0);

                if (nestedStatusCode !== 404 && nestedStatusCode !== 405) {
                    throw nestedError;
                }

                // Backward compatibility for servers that only have the older PATCH route.
                await api.patch(`/api/subscriptions/${subscriptionId}/months/${monthId}`, payload);
            }
        }

        setFormStatus(dom.subscriptionMonthsStatus, 'Monthly payment status updated.');
        await loadSubscriptionMonths(subscriptionId);
    } catch (error) {
        setFormStatus(dom.subscriptionMonthsStatus, 'Unable to update monthly payment status.', true);
    } finally {
        actionButton.disabled = false;
    }
}

function resetSubscriptionForm() {
    if (!dom.subscriptionForm) return;
    dom.subscriptionForm.reset();
    dom.subscriptionForm.querySelector('input[name="id"]').value = '';
    state.editing.subscription = null;
    state.subscriptionMonths = [];
    if (dom.subscriptionFormTitle) dom.subscriptionFormTitle.textContent = 'New subscription';
    setFormStatus(dom.subscriptionFormStatus, '');
    setFormStatus(dom.subscriptionMonthsStatus, '');
    renderSubscriptionMonths();
}

async function handleSubscriptionSubmit(event) {
    event.preventDefault();
    if (!dom.subscriptionForm) return;

    const formData = new FormData(dom.subscriptionForm);
    const payload = {
        customer_id: Number(formData.get('customer_id')),
        description: String(formData.get('description') || '').trim(),
        monthly_cost: Number(formData.get('monthly_cost')),
        start_date: formData.get('start_date'),
        status: formData.get('status') || 'active',
    };

    try {
        if (state.editing.subscription) {
            await api.put(`/api/subscriptions/${state.editing.subscription}`, payload);
            setFormStatus(dom.subscriptionFormStatus, 'Subscription updated.');
            await loadSubscriptionMonths(state.editing.subscription);
        } else {
            await api.post('/api/subscriptions', payload);
            setFormStatus(dom.subscriptionFormStatus, 'Subscription created.');
        }
        clearInvoiceBillableCache('subscription');
        await loadSubscriptions();
        resetSubscriptionForm();
    } catch (error) {
        setFormStatus(dom.subscriptionFormStatus, 'Unable to save subscription.', true);
    }
}

async function handleSubscriptionAction(event) {
    const actionButton = event.target.closest('[data-action]');
    if (!actionButton) return;
    const id = Number(actionButton.dataset.id);
    const action = actionButton.dataset.action;
    const subscription = state.subscriptions.find((item) => item.id === id);

    if (action === 'edit' && subscription) {
        state.editing.subscription = id;
        if (dom.subscriptionFormTitle) dom.subscriptionFormTitle.textContent = 'Edit subscription';
        dom.subscriptionForm.querySelector('input[name="id"]').value = subscription.id;
        dom.subscriptionForm.querySelector('select[name="customer_id"]').value = subscription.customer_id;
        dom.subscriptionForm.querySelector('textarea[name="description"]').value = subscription.description || '';
        dom.subscriptionForm.querySelector('input[name="monthly_cost"]').value = subscription.monthly_cost || '';
        dom.subscriptionForm.querySelector('input[name="start_date"]').value = formatDateInput(subscription.start_date);
        dom.subscriptionForm.querySelector('select[name="status"]').value = subscription.status || 'active';
        setFormStatus(dom.subscriptionFormStatus, 'Editing subscription.');
        await loadSubscriptionMonths(id);
    }

    if (action === 'delete' && id) {
        if (!window.confirm('Delete this subscription?')) return;
        try {
            await api.delete(`/api/subscriptions/${id}`);
            clearInvoiceBillableCache('subscription');
            if (state.editing.subscription === id) {
                resetSubscriptionForm();
            }
            await loadSubscriptions();
        } catch (error) {
            setFormStatus(dom.subscriptionFormStatus, 'Unable to delete subscription.', true);
        }
    }
}

async function loadProposalJobsForCustomer(customerId, preferredJobId = null) {
    if (!dom.proposalJobSelect) return;

    dom.proposalJobSelect.innerHTML = '';
    const placeholder = document.createElement('option');
    placeholder.value = '';
    placeholder.disabled = true;
    placeholder.selected = true;
    placeholder.textContent = customerId ? 'Loading jobs...' : 'Select customer first';
    dom.proposalJobSelect.appendChild(placeholder);

    if (!customerId) {
        return;
    }

    try {
        const jobs = await loadInvoiceBillables('job', customerId);
        dom.proposalJobSelect.innerHTML = '';

        const selectOption = document.createElement('option');
        selectOption.value = '';
        selectOption.disabled = true;
        selectOption.selected = true;
        selectOption.textContent = 'Select job';
        dom.proposalJobSelect.appendChild(selectOption);

        jobs.forEach((job) => {
            const option = document.createElement('option');
            option.value = String(job.id);
            option.textContent = `#${job.id} - ${truncate(job.description, 52)} (${formatCurrency(Number(job.cost || 0))})`;
            dom.proposalJobSelect.appendChild(option);
        });

        if (preferredJobId && jobs.some((job) => Number(job.id) === Number(preferredJobId))) {
            dom.proposalJobSelect.value = String(preferredJobId);
        }
    } catch (error) {
        dom.proposalJobSelect.innerHTML = '';
        const option = document.createElement('option');
        option.value = '';
        option.disabled = true;
        option.selected = true;
        option.textContent = 'Unable to load jobs';
        dom.proposalJobSelect.appendChild(option);
    }
}

function updateProposalPriceTotals() {
    if (!dom.proposalLineItems) return;

    let total = 0;
    dom.proposalLineItems.querySelectorAll('.proposal-line-item').forEach((row) => {
        const quantity = Number(row.querySelector('input[name="quantity"]')?.value || 0);
        const unitPrice = Number(row.querySelector('input[name="unit_price"]')?.value || 0);
        const lineTotal = Number.isFinite(quantity) && Number.isFinite(unitPrice)
            ? Math.max(0, quantity) * Math.max(0, unitPrice)
            : 0;
        const output = row.querySelector('.proposal-line-total');
        if (output) output.textContent = formatCurrency(lineTotal);
        total += lineTotal;
    });

    if (dom.proposalPriceTotal) dom.proposalPriceTotal.textContent = formatCurrency(total);
}

function addProposalLineItem(item = {}) {
    const template = document.getElementById('proposal-line-item-template');
    if (!template || !dom.proposalLineItems) return null;

    const clone = template.content.cloneNode(true);
    const row = clone.querySelector('.proposal-line-item');
    if (!row) return null;

    row.querySelector('input[name="description"]').value = item.description || '';
    row.querySelector('input[name="quantity"]').value = normalizeQuantityDisplay(item.quantity ?? 1);
    row.querySelector('input[name="unit_price"]').value = item.unit_price ?? '';
    row.addEventListener('input', updateProposalPriceTotals);
    row.addEventListener('click', (event) => {
        if (!event.target.closest('[data-action="remove-proposal-line-item"]')) return;
        row.remove();
        if (!dom.proposalLineItems.querySelector('.proposal-line-item')) addProposalLineItem();
        updateProposalPriceTotals();
    });

    dom.proposalLineItems.appendChild(clone);
    updateProposalPriceTotals();
    return row;
}

function resetProposalLineItems(items = []) {
    if (!dom.proposalLineItems) return;
    dom.proposalLineItems.innerHTML = '';
    (items.length ? items : [{}]).forEach((item) => addProposalLineItem(item));
    updateProposalPriceTotals();
}

function collectProposalLineItems() {
    if (!dom.proposalLineItems) return [];

    return Array.from(dom.proposalLineItems.querySelectorAll('.proposal-line-item')).map((row, index) => {
        const description = row.querySelector('input[name="description"]')?.value.trim() || '';
        const quantity = Number(row.querySelector('input[name="quantity"]')?.value);
        const unitPrice = Number(row.querySelector('input[name="unit_price"]')?.value);

        if (!description) throw new Error(`Line ${index + 1} needs a description.`);
        if (!Number.isFinite(quantity) || quantity <= 0) throw new Error(`Line ${index + 1} has an invalid quantity.`);
        if (!Number.isFinite(unitPrice) || unitPrice < 0) throw new Error(`Line ${index + 1} has an invalid unit price.`);

        return { description, quantity, unit_price: unitPrice };
    });
}

function applySelectedProposalJobDetails(job, overwriteExisting = false) {
    if (!job || !dom.proposalForm) return;

    let firstLineItem = dom.proposalLineItems?.querySelector('.proposal-line-item');
    if (!firstLineItem) firstLineItem = addProposalLineItem();
    const descriptionInput = firstLineItem?.querySelector('input[name="description"]');
    const titleInput = dom.proposalTitle || dom.proposalForm.querySelector('input[name="title"]');
    const unitPriceInput = firstLineItem?.querySelector('input[name="unit_price"]');
    const notesInput = dom.proposalForm.querySelector('textarea[name="notes"]');

    if (descriptionInput && (overwriteExisting || !String(descriptionInput.value || '').trim())) {
        descriptionInput.value = String(job.description || '');
    }

    if (titleInput && (overwriteExisting || !String(titleInput.value || '').trim())) {
        titleInput.value = String(job.description || 'Job proposal');
    }

    if (unitPriceInput && (overwriteExisting || !String(unitPriceInput.value || '').trim())) {
        unitPriceInput.value = normalizeQuantityDisplay(job.cost || 0);
    }

    if (notesInput && (overwriteExisting || !String(notesInput.value || '').trim())) {
        notesInput.value = String(job.notes || '');
    }

    updateProposalPriceTotals();
}

function resetProposalForm() {
    if (!dom.proposalForm) return;
    dom.proposalForm.reset();
    dom.proposalForm.querySelector('input[name="id"]').value = '';
    state.editing.proposal = null;
    if (dom.proposalFormTitle) dom.proposalFormTitle.textContent = 'New proposal';
    setFormStatus(dom.proposalFormStatus, '');

    renderProposalTypeOptions();
    resetProposalLineItems();
}

async function handleProposalCustomerChange() {
    if (!dom.proposalCustomerSelect) return;
    const customerId = Number(dom.proposalCustomerSelect.value || 0);
    if (dom.proposalForm) {
        const descriptionInput = dom.proposalLineItems?.querySelector('input[name="description"]');
        const unitPriceInput = dom.proposalLineItems?.querySelector('input[name="unit_price"]');
        if (descriptionInput) descriptionInput.value = '';
        if (unitPriceInput) unitPriceInput.value = '';
    }
    await loadProposalJobsForCustomer(customerId || null);
}

async function handleProposalJobChange(overwriteExisting = false) {
    if (!dom.proposalCustomerSelect || !dom.proposalJobSelect) return;

    const customerId = Number(dom.proposalCustomerSelect.value || 0);
    const jobId = Number(dom.proposalJobSelect.value || 0);
    if (!customerId || !jobId) return;

    try {
        const jobs = await loadInvoiceBillables('job', customerId);
        const selectedJob = jobs.find((job) => Number(job.id) === jobId);
        if (selectedJob) {
            applySelectedProposalJobDetails(selectedJob, overwriteExisting);
        }
    } catch (error) {
        // Keep form values if we cannot load job details.
    }
}

async function loadProposals(append = false) {
    if (!dom.proposalsTable) return;
    setFormStatus(dom.proposalFormStatus, '');
    setLoadMoreLoading('proposals', true);

    if (!append) {
        resetPagination('proposals');
        resetTable(dom.proposalsTable);
        const loadingRow = document.createElement('div');
        loadingRow.className = 'table-row table-empty proposals';
        loadingRow.innerHTML = '<span>Loading proposals...</span><span></span><span></span><span></span><span></span><span></span><span></span><span></span>';
        dom.proposalsTable.appendChild(loadingRow);
    }

    try {
        const page = append ? state.pagination.proposals.page + 1 : 1;
        const query = buildQuery({
            per_page: 20,
            page,
            status: state.filters.proposals.status,
            customer_id: state.filters.proposals.customer,
        });
        const response = await api.get(`/api/proposals${query}`);
        const items = response?.data?.data ?? [];
        state.proposals = append ? [...state.proposals, ...items] : items;
        updatePagination('proposals', response, append);
        renderProposals();
    } catch (error) {
        resetTable(dom.proposalsTable);
        const emptyRow = document.createElement('div');
        emptyRow.className = 'table-row table-empty proposals';
        emptyRow.innerHTML = '<span>Unable to load proposals.</span><span></span><span></span><span></span><span></span><span></span><span></span><span></span>';
        dom.proposalsTable.appendChild(emptyRow);
    } finally {
        setLoadMoreLoading('proposals', false);
    }
}

function renderProposals() {
    if (!dom.proposalsTable) return;
    resetTable(dom.proposalsTable);

    if (!state.proposals.length) {
        const emptyRow = document.createElement('div');
        emptyRow.className = 'table-row table-empty proposals';
        emptyRow.innerHTML = '<span>No proposals yet.</span><span></span><span></span><span></span><span></span><span></span><span></span><span></span>';
        dom.proposalsTable.appendChild(emptyRow);
        return;
    }

    state.proposals.forEach((proposal) => {
        const row = document.createElement('div');
        row.className = 'table-row proposals';

        const lineItem = Array.isArray(proposal.line_items) && proposal.line_items.length
            ? proposal.line_items[0]
            : null;
        const effectiveStatus = proposal.effective_status || proposal.status || 'draft';
        const isLocked = Boolean(proposal.locked_at) || ['pending', 'approved', 'declined', 'expired'].includes(effectiveStatus);
        const actionButtons = [];

        if (proposal.status === 'draft') {
            actionButtons.push(`<button class="btn btn-outline btn-small" data-action="send" data-id="${proposal.id}">Send</button>`);
        }

        if (effectiveStatus !== 'approved') {
            actionButtons.push(`<button class="btn btn-outline btn-small" data-action="set-status" data-next-status="approved" data-id="${proposal.id}">Approve</button>`);
        }

        if (effectiveStatus !== 'declined') {
            actionButtons.push(`<button class="btn btn-outline btn-small" data-action="set-status" data-next-status="declined" data-id="${proposal.id}">Decline</button>`);
        }

        actionButtons.push(`<button class="btn btn-outline btn-small" data-action="edit" data-id="${proposal.id}">Edit</button>`);

        if (isLocked) {
            actionButtons.push(`<button class="btn btn-outline btn-small" data-action="new-version" data-id="${proposal.id}">New version</button>`);
        }

        actionButtons.push(`<button class="btn btn-outline btn-small" data-action="download" data-id="${proposal.id}">Download</button>`);
        actionButtons.push(`<button class="btn btn-outline btn-small" data-action="delete" data-id="${proposal.id}">Delete</button>`);

        row.innerHTML = `
            <span>#${escapeHtml(proposal.proposal_number)}</span>
            <span>v${escapeHtml(String(proposal.version || 1))}</span>
            <span>${escapeHtml(proposal.customer?.name || getCustomerName(proposal.customer_id))}</span>
            <span>${escapeHtml(proposal.proposal_type_label || lineItem?.description || 'Proposal')}</span>
            <span>${formatCurrency(Number(proposal.total || 0))}</span>
            <span>${escapeHtml(effectiveStatus)}</span>
            <span>${formatDate(proposal.expiry_date)}</span>
            <div class="row-actions">${actionButtons.join('')}</div>
        `;
        dom.proposalsTable.appendChild(row);
    });
}

async function handleProposalSubmit(event) {
    event.preventDefault();
    if (!dom.proposalForm) return;

    const formData = new FormData(dom.proposalForm);
    const customerId = Number(formData.get('customer_id'));
    const proposalType = String(formData.get('proposal_type') || '').trim();
    const selectedType = getSelectedProposalType();
    let lineItems = [];

    try {
        lineItems = collectProposalLineItems();
    } catch (error) {
        setFormStatus(dom.proposalFormStatus, error.message || 'Check the proposal line items.', true);
        return;
    }
    if (!lineItems.length) {
        setFormStatus(dom.proposalFormStatus, 'Add at least one price line.', true);
        return;
    }
    if (!customerId || Number.isNaN(customerId)) {
        setFormStatus(dom.proposalFormStatus, 'Select a customer.', true);
        return;
    }
    if (!proposalType || !selectedType) {
        setFormStatus(dom.proposalFormStatus, 'Select a proposal type.', true);
        return;
    }
    const formAnswers = {};
    for (const question of selectedType.questions || []) {
        const rawValue = formData.get(`form_answer_${question.key}`);
        const value = question.type === 'checkbox'
            ? String(rawValue || '0') === '1'
            : String(rawValue || '').trim();

        if (question.required && (value === '' || value === null)) {
            setFormStatus(dom.proposalFormStatus, `${question.label} is required.`, true);
            return;
        }

        formAnswers[question.key] = value;
    }

    const payload = {
        customer_id: customerId,
        title: String(formData.get('title') || '').trim(),
        proposal_type: proposalType,
        issue_date: formData.get('issue_date'),
        expiry_date: formData.get('expiry_date'),
        status: formData.get('status') || 'draft',
        notes: String(formData.get('notes') || '').trim() || null,
        terms: String(formData.get('terms') || '').trim() || null,
        form_answers: formAnswers,
        line_items: lineItems,
    };

    if (!payload.title) {
        setFormStatus(dom.proposalFormStatus, 'Title is required.', true);
        return;
    }

    try {
        if (state.editing.proposal) {
            await api.put(`/api/proposals/${state.editing.proposal}`, payload);
            setFormStatus(dom.proposalFormStatus, 'Proposal updated.');
        } else {
            await api.post('/api/proposals', payload);
            setFormStatus(dom.proposalFormStatus, 'Proposal created.');
        }
        await loadProposals();
        resetProposalForm();
    } catch (error) {
        setFormStatus(dom.proposalFormStatus, getErrorMessage(error, 'Unable to save proposal.'), true);
    }
}

async function downloadProposal(id, filename, portal = false) {
    try {
        const url = portal ? `/api/portal/proposals/${id}/download` : `/api/proposals/${id}/download`;
        const response = await api.get(url, { responseType: 'blob' });
        const blobUrl = window.URL.createObjectURL(new Blob([response.data]));
        const link = document.createElement('a');
        link.href = blobUrl;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.URL.revokeObjectURL(blobUrl);
    } catch (error) {
        if (portal) {
            showToast('Unable to download proposal', true);
        } else {
            setFormStatus(dom.proposalFormStatus, 'Unable to download proposal.', true);
        }
    }
}

async function handleProposalAction(event) {
    const actionButton = event.target.closest('[data-action]');
    if (!actionButton) return;

    const id = Number(actionButton.dataset.id);
    const action = actionButton.dataset.action;
    const proposal = state.proposals.find((item) => item.id === id);

    if (!id || !action) return;

    if (action === 'edit' && proposal && dom.proposalForm) {
        state.editing.proposal = id;
        if (dom.proposalFormTitle) {
            dom.proposalFormTitle.textContent = `Edit ${proposal.proposal_number} v${proposal.version}`;
        }
        dom.proposalForm.querySelector('input[name="id"]').value = proposal.id;
        dom.proposalForm.querySelector('select[name="customer_id"]').value = proposal.customer_id;
        dom.proposalForm.querySelector('select[name="proposal_type"]').value = proposal.proposal_type || '';
        renderProposalFormAnswers(proposal.form_answers || []);
        dom.proposalForm.querySelector('input[name="title"]').value = proposal.title || '';
        dom.proposalForm.querySelector('input[name="issue_date"]').value = proposal.issue_date || '';
        dom.proposalForm.querySelector('input[name="expiry_date"]').value = proposal.expiry_date || '';
        dom.proposalForm.querySelector('select[name="status"]').value = proposal.status === 'pending' ? 'pending' : 'draft';

        resetProposalLineItems(Array.isArray(proposal.line_items) ? proposal.line_items : []);
        dom.proposalForm.querySelector('textarea[name="notes"]').value = proposal.notes || '';
        dom.proposalForm.querySelector('textarea[name="terms"]').value = proposal.terms || '';
        setFormStatus(dom.proposalFormStatus, 'Editing proposal.');
        return;
    }

    if (action === 'send') {
        try {
            await api.post(`/api/proposals/${id}/send`);
            showToast('Proposal sent');
            await loadProposals();
        } catch (error) {
            setFormStatus(dom.proposalFormStatus, getErrorMessage(error, 'Unable to send proposal.'), true);
            showToast('Unable to send proposal', true);
        }
        return;
    }

    if (action === 'set-status') {
        const nextStatus = actionButton.dataset.nextStatus;
        if (!['approved', 'declined'].includes(nextStatus || '')) {
            return;
        }

        actionButton.disabled = true;
        try {
            const payload = { status: nextStatus };
            try {
                await api.patch(`/api/proposals/${id}/status`, payload);
            } catch (error) {
                const statusCode = Number(error?.response?.status || 0);
                if (statusCode !== 404 && statusCode !== 405) {
                    throw error;
                }
                await api.post(`/api/proposals/${id}/status`, payload);
            }
            showToast(nextStatus === 'approved' ? 'Proposal approved' : 'Proposal declined');
            await loadProposals();
        } catch (error) {
            setFormStatus(dom.proposalFormStatus, getErrorMessage(error, 'Unable to update proposal status.'), true);
            showToast('Unable to update proposal status', true);
        } finally {
            actionButton.disabled = false;
        }
        return;
    }

    if (action === 'new-version') {
        try {
            await api.post(`/api/proposals/${id}/new-version`);
            showToast('New proposal version created');
            await loadProposals();
        } catch (error) {
            setFormStatus(dom.proposalFormStatus, getErrorMessage(error, 'Unable to create new version.'), true);
            showToast('Unable to create new version', true);
        }
        return;
    }

    if (action === 'download' && proposal) {
        await downloadProposal(id, `Proposal-${proposal.proposal_number}-v${proposal.version}.pdf`);
        return;
    }

    if (action === 'delete') {
        if (!window.confirm('Delete this proposal?')) return;
        try {
            await api.delete(`/api/proposals/${id}`);
            if (state.editing.proposal === id) {
                resetProposalForm();
            }
            await loadProposals();
        } catch (error) {
            setFormStatus(dom.proposalFormStatus, getErrorMessage(error, 'Unable to delete proposal.'), true);
        }
    }
}

// SEO reports. Every report field has a data-seo-path such as "metrics.sessions.current"
// mirroring the report's `data` JSON, so one walk fills the form and one walk saves it.
const seoReportPairs = {
    metrics: [
        ['sessions', 'Organic sessions'],
        ['clicks', 'Search clicks (Search Console)'],
        ['impressions', 'Impressions (Search Console)'],
        ['avg_position', 'Average position', '0.1'],
        ['enquiries', 'Enquiries from search'],
    ],
    ranking_buckets: [
        ['top3', 'Keywords in positions 1–3'],
        ['top10', 'Keywords in positions 4–10'],
        ['top20', 'Keywords in positions 11–20'],
        ['top50', 'Keywords in positions 21–50'],
    ],
    authority: [
        ['domain_authority', 'Domain authority'],
        ['referring_domains', 'Referring domains'],
        ['backlinks', 'Total backlinks'],
    ],
};

const seoReportRows = {
    key_wins: { count: 3, columns: '1fr 1.6fr', fields: [['title', 'Headline', 'text', 90], ['detail', 'Detail', 'text', 160]] },
    landing_pages: { count: 5, columns: '1.6fr 0.7fr 0.7fr', fields: [['path', 'Page path', 'text', 80, '/bespoke-kitchens/'], ['sessions', 'Sessions', 'number'], ['previous', 'Last month (blank = new)', 'number']] },
    keywords: { count: 10, columns: '1.6fr 0.8fr 0.7fr 0.7fr', fields: [['keyword', 'Keyword', 'text', 60], ['searches', 'Monthly searches', 'number'], ['previous', 'Last month position', 'number'], ['current', 'This month position', 'number']] },
    fixes: { count: 4, columns: '0.5fr 1.5fr', fields: [['count', 'Number', 'number'], ['label', 'What was fixed', 'text', 40, 'Broken links repaired']] },
    new_links: { count: 5, columns: '1.4fr 0.6fr 1fr', fields: [['domain', 'Linking domain', 'text', 60], ['authority', 'Authority', 'number'], ['type', 'Type', 'text', 40, 'Directory']] },
    work_items: { count: 6, columns: '0.6fr 1.3fr 1.8fr', fields: [['category', 'Tag', 'text', 14, 'Content'], ['title', 'What we did', 'text', 80], ['detail', 'Detail', 'text', 140]] },
};

/** The "prepared by" phone on a new report: the phone number on your profile (Admin → Profile), or the office number. */
function reportPhone() {
    return String(state.user?.phone || '').trim() || '01271 442096';
}

const seoReportDefaults = {
    campaign_length: 12,
    prepared_by: { name: 'Billy Sheppard', phone: '01271 442096', email: 'info@web-stamp.co.uk' },
};

function seoInput(path, { type = 'text', step = null, maxlength = null, placeholder = '', label = '' } = {}) {
    const aria = label ? ` aria-label="${escapeHtml(label)}"` : '';
    if (type === 'textarea') {
        return `<textarea data-seo-path="${path}"${aria} rows="4"${maxlength ? ` maxlength="${maxlength}"` : ''} placeholder="${escapeHtml(placeholder)}"></textarea>`;
    }
    const numberAttrs = type === 'number' ? ` min="0" step="${step || 'any'}" inputmode="decimal"` : '';
    return `<input type="${type}" data-seo-path="${path}"${aria}${numberAttrs}${maxlength ? ` maxlength="${maxlength}"` : ''} placeholder="${escapeHtml(placeholder)}">`;
}

function seoField(path, label, options = {}) {
    return `<label class="field${options.wide ? ' form-grid-wide' : ''}"><span>${escapeHtml(label)}</span>${seoInput(path, options)}</label>`;
}

function seoSection(number, title, hint, body) {
    return `<div class="seo-report-section">
        <div class="seo-report-section-title"><span>${number}</span>${escapeHtml(title)}</div>
        ${hint ? `<div class="form-hint">${escapeHtml(hint)}</div>` : ''}
        ${body}
    </div>`;
}

function seoPairTable(group, pairs = seoReportPairs[group]) {
    const rows = pairs.map(([key, label, step, type = 'number', placeholder = '']) => `
        <span class="seo-pair-label">${escapeHtml(label)}</span>
        ${seoInput(`${group}.${key}.current`, { type, step, placeholder, label: `${label}, this month` })}
        ${seoInput(`${group}.${key}.previous`, { type, step, placeholder, label: `${label}, last month` })}`).join('');

    return `<div class="seo-pairs"><span></span><span class="seo-grid-head">This month</span><span class="seo-grid-head">Last month</span>${rows}</div>`;
}

function seoRowTable(group, title, definition = seoReportRows[group]) {
    const { count, columns, fields } = definition;
    const head = fields.map(([, label]) => `<span class="seo-grid-head">${escapeHtml(label)}</span>`).join('');
    let rows = '';
    for (let index = 0; index < count; index += 1) {
        rows += fields.map(([key, label, type, maxlength, placeholder]) => seoInput(`${group}.${index}.${key}`, {
            type: type || 'text',
            label: `${title} ${index + 1}: ${label}`,
            maxlength,
            placeholder: index === 0 ? placeholder : '',
        })).join('');
    }

    return `<div class="seo-rows-title">${escapeHtml(title)}</div><div class="seo-rows" style="grid-template-columns: ${columns};">${head}${rows}</div>`;
}

function renderSeoReportSections() {
    if (!dom.seoReportSections || dom.seoReportSections.childElementCount) return;

    dom.seoReportCoverFields.innerHTML = [
        seoField('contact_name', 'Client contact name', { maxlength: 255 }),
        seoField('contact_email', 'Client contact email', { type: 'email', maxlength: 255 }),
        seoField('campaign_month', 'Campaign month (e.g. 6)', { type: 'number', step: '1' }),
        seoField('campaign_length', 'Campaign length in months (e.g. 12)', { type: 'number', step: '1' }),
    ].join('');

    let history = '<div class="seo-history">';
    for (let index = 0; index < 10; index += 1) {
        history += `<label class="field"><span data-seo-history-label="${index}">Month ${index + 1}</span>${seoInput(`traffic_history.${index}`, { type: 'number' })}</label>`;
    }
    history += '</div>';

    let priorities = '';
    for (let index = 0; index < 3; index += 1) {
        priorities += seoField(`priorities.${index}`, `Priority ${index + 1}`, { maxlength: 90, wide: true });
    }

    dom.seoReportSections.innerHTML = [
        seoSection(2, 'Executive summary', '"Keywords in top 10" is worked out from the ranking numbers in section 4.', `
            ${seoField('summary', 'This month in brief', { type: 'textarea', maxlength: 600 })}
            ${seoPairTable('metrics')}
            ${seoRowTable('key_wins', 'Key wins this month')}`),
        seoSection(3, 'Organic traffic', 'The last two bars of the chart use the organic sessions figures from section 2. Click-through rate is calculated from clicks and impressions.', `
            <div class="seo-rows-title">Organic sessions for the 10 months before last month</div>
            ${history}
            <div class="form-grid">${seoField('growth_since_start', 'Growth since the campaign started (%)', { type: 'number' })}</div>
            ${seoRowTable('landing_pages', 'Top landing pages from search')}`),
        seoSection(4, 'Keyword rankings', 'Number of tracked keywords in each position range. The total becomes "the N search terms we track".', `
            ${seoPairTable('ranking_buckets')}
            ${seoRowTable('keywords', 'Priority keywords (positions in Google)')}
            ${seoField('rankings_note', 'What this means', { type: 'textarea', maxlength: 450 })}`),
        seoSection(5, 'Technical health & authority', 'Core Web Vitals are rated against Google\'s thresholds automatically (LCP 2.5s, INP 200ms, CLS 0.1).', `
            <div class="form-grid seo-grid-3">
                ${seoField('health.current', 'Site health score (0–100)', { type: 'number', step: '1' })}
                ${seoField('health.previous', 'Last month\'s health score', { type: 'number', step: '1' })}
                <span></span>
                ${seoField('vitals.lcp', 'Largest Contentful Paint (seconds)', { type: 'number', step: '0.1' })}
                ${seoField('vitals.inp', 'Interaction to Next Paint (ms)', { type: 'number', step: '1' })}
                ${seoField('vitals.cls', 'Cumulative Layout Shift', { type: 'number', step: '0.01' })}
            </div>
            ${seoRowTable('fixes', 'Issues fixed this month')}
            ${seoPairTable('authority')}
            ${seoRowTable('new_links', 'New links earned')}`),
        seoSection(6, 'Work & next steps', '', `
            ${seoRowTable('work_items', 'Work completed this month')}
            <div class="seo-rows-title">Next month's priorities</div>
            <div class="form-grid">${priorities}</div>
            <div class="seo-rows-title">Questions contact</div>
            <div class="form-grid seo-grid-3">
                ${seoField('prepared_by.name', 'Name', { maxlength: 255 })}
                ${seoField('prepared_by.phone', 'Phone', { maxlength: 255 })}
                ${seoField('prepared_by.email', 'Email', { type: 'email', maxlength: 255 })}
            </div>`),
    ].join('');
}

function getSeoPath(source, path) {
    return path.split('.').reduce((value, key) => (value == null ? undefined : value[key]), source);
}

function setSeoPath(target, path, value) {
    const keys = path.split('.');
    let node = target;
    keys.forEach((key, index) => {
        if (index === keys.length - 1) {
            node[key] = value;
            return;
        }
        if (node[key] == null) node[key] = /^\d+$/.test(keys[index + 1]) ? [] : {};
        node = node[key];
    });
}

function updateSeoHistoryLabels() {
    const monthValue = dom.seoReportForm?.querySelector('input[name="report_month"]')?.value || '';
    const [year, month] = monthValue.split('-').map(Number);
    dom.seoReportForm?.querySelectorAll('[data-seo-history-label]').forEach((label) => {
        const index = Number(label.dataset.seoHistoryLabel);
        if (!year || !month) {
            label.textContent = `Month ${index + 1}`;
            return;
        }
        // Inputs cover the 12-month chart minus its last two bars: report month −11 to −2.
        const date = new Date(year, month - 1 - (11 - index), 1);
        label.textContent = date.toLocaleDateString('en-GB', { month: 'short', year: 'numeric' });
    });
}

function fillSeoReportForm(report = null) {
    renderSeoReportSections();
    const form = dom.seoReportForm;
    form.reset();

    const today = new Date();
    const lastMonth = new Date(today.getFullYear(), today.getMonth() - 1, 1);
    const data = report?.data || { ...seoReportDefaults, prepared_by: { ...seoReportDefaults.prepared_by, phone: reportPhone() } };

    form.querySelector('select[name="customer_id"]').value = report?.customer_id || '';
    form.querySelector('input[name="website_domain"]').value = report?.website_domain || '';
    form.querySelector('input[name="report_month"]').value = (report?.report_month || '').slice(0, 7)
        || `${lastMonth.getFullYear()}-${String(lastMonth.getMonth() + 1).padStart(2, '0')}`;
    form.querySelector('input[name="issue_date"]').value = (report?.issue_date || '').slice(0, 10)
        || `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
    form.querySelector('input[name="report_number"]').value = report?.report_number || '';

    form.querySelectorAll('[data-seo-path]').forEach((input) => {
        const value = getSeoPath(data, input.dataset.seoPath);
        input.value = value == null ? '' : value;
    });

    updateSeoHistoryLabels();
}

function openSeoReportEditor(report = null, title = 'New SEO report') {
    state.editing.seoReport = report?.id || null;
    fillSeoReportForm(report);
    if (dom.seoReportFormTitle) dom.seoReportFormTitle.textContent = title;
    setFormStatus(dom.seoReportFormStatus, '');
    resetSeoReportPull();
    dom.seoReportEditor.hidden = false;
    dom.seoReportEditor.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function closeSeoReportEditor() {
    state.editing.seoReport = null;
    seoReportPull.session += 1;
    if (dom.seoReportEditor) dom.seoReportEditor.hidden = true;
}

/**
 * Start next month's report from this one: this month's figures become "last month"
 * and the month-specific writing is cleared.
 */
function rollSeoReportForward(report) {
    const data = JSON.parse(JSON.stringify(report.data || {}));
    const shiftPairs = (group) => Object.values(data[group] || {}).forEach((pair) => {
        if (!pair) return;
        pair.previous = pair.current ?? null;
        pair.current = null;
    });

    const oldSessionsPrevious = data.metrics?.sessions?.previous ?? null;
    ['metrics', 'ranking_buckets', 'authority'].forEach(shiftPairs);
    if (data.health) data.health = { previous: data.health.current ?? null, current: null };
    data.traffic_history = [...(data.traffic_history || []).slice(1, 10), oldSessionsPrevious];
    data.landing_pages = (data.landing_pages || []).map((page) => ({ ...page, previous: page.sessions ?? null, sessions: null }));
    data.keywords = (data.keywords || []).map((row) => ({ ...row, previous: row.current ?? null, current: null }));
    data.fixes = (data.fixes || []).map((fix) => ({ ...fix, count: null }));
    if (data.campaign_month) data.campaign_month = Number(data.campaign_month) + 1;
    ['summary', 'rankings_note', 'growth_since_start', 'vitals'].forEach((key) => { data[key] = null; });
    ['key_wins', 'new_links', 'work_items', 'priorities'].forEach((key) => { data[key] = []; });

    const [year, month] = String(report.report_month || '').slice(0, 7).split('-').map(Number);
    const next = new Date(year, month, 1);

    return {
        customer_id: report.customer_id,
        website_domain: report.website_domain,
        report_month: `${next.getFullYear()}-${String(next.getMonth() + 1).padStart(2, '0')}`,
        issue_date: '',
        report_number: '',
        data,
    };
}

function collectSeoReportPayload() {
    const form = dom.seoReportForm;
    const data = {};
    form.querySelectorAll('[data-seo-path]').forEach((input) => {
        const value = input.value.trim();
        setSeoPath(data, input.dataset.seoPath, value === '' ? null : value);
    });

    return {
        customer_id: Number(form.querySelector('select[name="customer_id"]').value) || null,
        website_domain: form.querySelector('input[name="website_domain"]').value.trim(),
        report_month: form.querySelector('input[name="report_month"]').value,
        issue_date: form.querySelector('input[name="issue_date"]').value,
        report_number: form.querySelector('input[name="report_number"]').value.trim() || null,
        data,
    };
}

function seoReportPayloadError(payload) {
    if (!payload.customer_id) return 'Select a customer.';
    if (!payload.website_domain) return 'Enter the website.';
    if (!payload.report_month) return 'Choose the report month.';
    if (!payload.issue_date) return 'Choose the issue date.';
    return '';
}

async function handleSeoReportCustomerChange() {
    const form = dom.seoReportForm;
    const customerId = Number(dom.seoReportCustomerSelect?.value || 0);
    if (!form || !customerId) return;
    selectSeoReportPullWebsite();

    const customer = state.customerOptions.find((item) => Number(item.id) === customerId);
    const emailInput = form.querySelector('[data-seo-path="contact_email"]');
    if (customer?.email && emailInput && !emailInput.value) emailInput.value = customer.email;

    const domainInput = form.querySelector('input[name="website_domain"]');
    if (!domainInput || domainInput.value) return;
    try {
        const response = await api.get(`/api/websites${buildQuery({ customer_id: customerId, per_page: 5 })}`);
        const website = (response?.data?.data ?? [])[0];
        const domain = website?.current_domain || website?.production_domain || website?.domain || '';
        if (domain && !domainInput.value) domainInput.value = domain;
    } catch (error) {
        // The domain can still be typed in by hand.
    }
}

// "Pull Data" on the SEO report form. `filled` remembers what the last pull typed into each
// field, so pulling another website or month never leaves the first one's figures behind.
const seoReportPull = { sites: [], session: 0, filled: new Map() };

const seoReportDomain = (value) => String(value || '').trim().toLowerCase().replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/\/+$/, '');

async function resetSeoReportPull() {
    const select = dom.seoReportPullWebsite;
    seoReportPull.session += 1;
    const { session } = seoReportPull;
    seoReportPull.filled.clear();
    setFormStatus(dom.seoReportPullStatus, '');
    if (!select) return;
    dom.seoReportPull.disabled = true;
    dom.seoReportPull.textContent = 'Pull Data';
    select.disabled = true;
    select.innerHTML = '<option value="">Loading websites…</option>';
    try {
        const response = await api.get('/api/seo-reports/analytics-websites');
        if (session !== seoReportPull.session) return;
        const sites = response?.data?.data ?? [];
        seoReportPull.sites = sites;
        select.innerHTML = `<option value="">${sites.length ? 'Choose a website…' : 'No websites are linked to Google Analytics yet'}</option>`
            + sites.map((site) => `<option value="${site.id}">${escapeHtml(site.name)}${site.domain && site.domain !== site.name ? ` (${escapeHtml(site.domain)})` : ''}</option>`).join('');
        select.disabled = !sites.length;
        dom.seoReportPull.disabled = !sites.length;
        selectSeoReportPullWebsite();
    } catch (error) {
        if (session !== seoReportPull.session) return;
        select.innerHTML = '<option value="">Websites could not be loaded</option>';
    }
}

/** Pick the website already on the report, or the customer's only linked website. */
function selectSeoReportPullWebsite() {
    if (!dom.seoReportPullWebsite) return;
    const domain = seoReportDomain(dom.seoReportForm.querySelector('input[name="website_domain"]').value);
    const customerId = Number(dom.seoReportCustomerSelect?.value || 0);
    const own = seoReportPull.sites.filter((site) => Number(site.customer_id) === customerId);
    const match = (domain && own.find((site) => seoReportDomain(site.domain) === domain)) || (own.length === 1 ? own[0] : null);
    if (match) dom.seoReportPullWebsite.value = String(match.id);
    else if (customerId) dom.seoReportPullWebsite.value = '';
}

function applySeoReportPull(data) {
    const form = dom.seoReportForm;
    const field = (path) => form.querySelector(`[data-seo-path="${path}"]`);
    seoReportPull.filled.forEach((value, path) => {
        const input = field(path);
        if (input && input.value === value) input.value = '';
    });
    seoReportPull.filled.clear();

    // The landing page table is replaced as a whole so old pages never mix with new figures.
    if (data.landing_pages?.length) {
        form.querySelectorAll('[data-seo-path^="landing_pages."]').forEach((input) => { input.value = ''; });
    }
    form.querySelectorAll('[data-seo-path]').forEach((input) => {
        const value = getSeoPath(data, input.dataset.seoPath);
        if (value == null) return;
        input.value = value;
        seoReportPull.filled.set(input.dataset.seoPath, input.value);
    });
}

async function handleSeoReportPull() {
    const form = dom.seoReportForm;
    const site = seoReportPull.sites.find((item) => Number(item.id) === Number(dom.seoReportPullWebsite?.value || 0));
    const monthInput = form.querySelector('input[name="report_month"]');
    const month = monthInput.value;
    if (!site) return setFormStatus(dom.seoReportPullStatus, 'Choose a website to pull the data from.', true);
    if (!month) return setFormStatus(dom.seoReportPullStatus, 'Choose the report month first.', true);

    const customerSelect = dom.seoReportCustomerSelect;
    const customerId = Number(customerSelect.value || 0);
    if (customerId && site.customer_id && Number(site.customer_id) !== customerId
        && !window.confirm(`${site.name} belongs to a different customer. Switch this report to that customer and pull the data?`)) return;

    const { session } = seoReportPull;
    const button = dom.seoReportPull;
    button.disabled = true;
    button.textContent = 'Pulling…';
    dom.seoReportPullWebsite.disabled = true;
    monthInput.disabled = true;
    setFormStatus(dom.seoReportPullStatus, `Pulling ${formatSeoReportMonth(`${month}-01`)} from Google Analytics…`);
    try {
        const response = await api.get(`/api/seo-reports/analytics-data${buildQuery({ website_id: site.id, month })}`);
        if (session !== seoReportPull.session) return;
        const result = response.data.data;
        if (site.customer_id && Number(site.customer_id) !== customerId
            && [...customerSelect.options].some((option) => option.value === String(site.customer_id))) {
            const emailInput = form.querySelector('[data-seo-path="contact_email"]');
            const oldCustomer = state.customerOptions.find((item) => Number(item.id) === customerId);
            if (oldCustomer?.email && emailInput.value === oldCustomer.email) emailInput.value = '';
            customerSelect.value = String(site.customer_id);
        }
        if (site.domain) form.querySelector('input[name="website_domain"]').value = site.domain;
        applySeoReportPull(result.fields);
        handleSeoReportCustomerChange();
        dom.seoReportPullWebsite.value = String(site.id);
        setFormStatus(dom.seoReportPullStatus, [`Filled in: ${result.filled.join(', ')}.`, ...result.notes].join(' '));
    } catch (error) {
        if (session !== seoReportPull.session) return;
        setFormStatus(dom.seoReportPullStatus, getErrorMessage(error, 'The data could not be pulled. Please try again.'), true);
    } finally {
        monthInput.disabled = false;
        if (session === seoReportPull.session) {
            button.disabled = false;
            button.textContent = 'Pull Data';
            dom.seoReportPullWebsite.disabled = false;
        }
    }
}

async function loadSeoReports(append = false) {
    if (!dom.seoReportsTable) return;
    setLoadMoreLoading('seoReports', true);

    if (!append) {
        resetPagination('seoReports');
        resetTable(dom.seoReportsTable);
        const loadingRow = document.createElement('div');
        loadingRow.className = 'table-row table-empty seo-reports';
        loadingRow.innerHTML = '<span>Loading SEO reports...</span><span></span><span></span><span></span><span></span><span></span>';
        dom.seoReportsTable.appendChild(loadingRow);
    }

    try {
        const page = append ? state.pagination.seoReports.page + 1 : 1;
        const query = buildQuery({ per_page: 20, page, customer_id: state.filters.seoReports.customer });
        const response = await api.get(`/api/seo-reports${query}`);
        const items = response?.data?.data ?? [];
        state.seoReports = append ? [...state.seoReports, ...items] : items;
        const { current_page: currentPage = page, last_page: lastPage = page } = response?.data ?? {};
        state.pagination.seoReports = { page: currentPage, lastPage };
        updateLoadMoreVisibility('seoReports');
        renderSeoReports();
    } catch (error) {
        resetTable(dom.seoReportsTable);
        const emptyRow = document.createElement('div');
        emptyRow.className = 'table-row table-empty seo-reports';
        emptyRow.innerHTML = '<span>Unable to load SEO reports.</span><span></span><span></span><span></span><span></span><span></span>';
        dom.seoReportsTable.appendChild(emptyRow);
    } finally {
        setLoadMoreLoading('seoReports', false);
    }
}

function formatSeoReportMonth(value) {
    const [year, month] = String(value || '').slice(0, 7).split('-').map(Number);
    if (!year || !month) return '';
    return new Date(year, month - 1, 1).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
}

function renderSeoReports() {
    if (!dom.seoReportsTable) return;
    resetTable(dom.seoReportsTable);

    if (!state.seoReports.length) {
        const emptyRow = document.createElement('div');
        emptyRow.className = 'table-row table-empty seo-reports';
        emptyRow.innerHTML = '<span>No SEO reports yet. Click New report to create one.</span><span></span><span></span><span></span><span></span><span></span>';
        dom.seoReportsTable.appendChild(emptyRow);
        return;
    }

    state.seoReports.forEach((report) => {
        const row = document.createElement('div');
        row.className = 'table-row seo-reports';
        row.innerHTML = `
            <span>${escapeHtml(report.report_number)}</span>
            <span>${escapeHtml(report.customer?.name || getCustomerName(report.customer_id))}</span>
            <span>${escapeHtml(formatSeoReportMonth(report.report_month))}</span>
            <span>${escapeHtml(report.website_domain)}</span>
            <span>${formatDate(report.issue_date)}${report.sent_at ? `<small class="seo-report-sent" title="Sent to ${escapeHtml(report.sent_to || '')}">Sent ${formatDate(report.sent_at)}</small>` : ''}</span>
            <div class="row-actions">
                ${state.role === 'admin' ? `<button class="btn btn-outline btn-small" data-action="send" data-id="${report.id}">${report.sent_at ? 'Resend' : 'Send'}</button>` : ''}
                <button class="btn btn-outline btn-small" data-action="edit" data-id="${report.id}">Edit</button>
                <button class="btn btn-outline btn-small" data-action="view" data-id="${report.id}">View PDF</button>
                <button class="btn btn-outline btn-small" data-action="download" data-id="${report.id}">Download</button>
                <button class="btn btn-outline btn-small" data-action="next-month" data-id="${report.id}" title="Start next month's report from this one">Next month</button>
                <button class="btn btn-outline btn-small" data-action="delete" data-id="${report.id}">Delete</button>
            </div>
        `;
        dom.seoReportsTable.appendChild(row);
    });
}

async function openSeoReportPdf(request) {
    // Open the tab before the request so pop-up blockers treat it as part of the click.
    const pdfWindow = window.open('', '_blank');
    try {
        const response = await request();
        const blobUrl = window.URL.createObjectURL(new Blob([response.data], { type: 'application/pdf' }));
        if (pdfWindow) {
            pdfWindow.location.href = blobUrl;
        } else {
            // Pop-up blocked: never navigate this tab away from an unsaved form.
            const link = document.createElement('a');
            link.href = blobUrl;
            link.target = '_blank';
            link.rel = 'noopener';
            document.body.appendChild(link);
            link.click();
            link.remove();
        }
        setTimeout(() => window.URL.revokeObjectURL(blobUrl), 60000);
        return true;
    } catch (error) {
        pdfWindow?.close();
        throw error;
    }
}

async function blobErrorMessage(error, fallback) {
    const data = error?.response?.data;
    if (data instanceof Blob) {
        try {
            const parsed = JSON.parse(await data.text());
            return getErrorMessage({ response: { data: parsed } }, fallback);
        } catch (parseError) {
            return fallback;
        }
    }
    return getErrorMessage(error, fallback);
}

async function handleSeoReportSubmit(event) {
    event.preventDefault();
    const payload = collectSeoReportPayload();
    const problem = seoReportPayloadError(payload);
    if (problem) {
        setFormStatus(dom.seoReportFormStatus, problem, true);
        return;
    }

    try {
        if (state.editing.seoReport) {
            await api.put(`/api/seo-reports/${state.editing.seoReport}`, payload);
            showToast('SEO report updated');
        } else {
            await api.post('/api/seo-reports', payload);
            showToast('SEO report saved');
        }
        closeSeoReportEditor();
        await loadSeoReports();
    } catch (error) {
        setFormStatus(dom.seoReportFormStatus, getErrorMessage(error, 'Unable to save SEO report.'), true);
    }
}

async function handleSeoReportPreview() {
    const payload = collectSeoReportPayload();
    const problem = seoReportPayloadError(payload);
    if (problem) {
        setFormStatus(dom.seoReportFormStatus, problem, true);
        return;
    }

    setFormStatus(dom.seoReportFormStatus, 'Building preview...');
    try {
        await openSeoReportPdf(() => api.post('/api/seo-reports/preview', payload, { responseType: 'blob' }));
        setFormStatus(dom.seoReportFormStatus, '');
    } catch (error) {
        setFormStatus(dom.seoReportFormStatus, await blobErrorMessage(error, 'Unable to build the preview.'), true);
    }
}

async function handleSeoReportAction(event) {
    const actionButton = event.target.closest('[data-action]');
    if (!actionButton) return;

    const id = Number(actionButton.dataset.id);
    const action = actionButton.dataset.action;
    const report = state.seoReports.find((item) => item.id === id);
    if (!report) return;

    if (action === 'edit') {
        openSeoReportEditor(report, `Edit ${report.report_number}`);
        return;
    }

    if (action === 'next-month') {
        openSeoReportEditor(rollSeoReportForward(report), `New report from ${report.report_number}`);
        setFormStatus(dom.seoReportFormStatus, 'This month\'s figures have moved to the "last month" columns. Fill in the new month and save.');
        return;
    }

    if (action === 'view') {
        try {
            await openSeoReportPdf(() => api.get(`/api/seo-reports/${id}/download?inline=1`, { responseType: 'blob' }));
        } catch (error) {
            showToast('Unable to open SEO report', true);
        }
        return;
    }

    if (action === 'download') {
        try {
            const response = await api.get(`/api/seo-reports/${id}/download`, { responseType: 'blob' });
            const blobUrl = window.URL.createObjectURL(new Blob([response.data], { type: 'application/pdf' }));
            const link = document.createElement('a');
            link.href = blobUrl;
            link.download = `SEO-Report-${report.report_number}.pdf`;
            document.body.appendChild(link);
            link.click();
            link.remove();
            window.URL.revokeObjectURL(blobUrl);
        } catch (error) {
            showToast('Unable to download SEO report', true);
        }
        return;
    }

    if (action === 'send') {
        if (state.editing.seoReport === id) {
            showToast('Save your changes first, then send the report.', true);
            return;
        }
        const recipient = (report.data?.contact_email || '').trim() || report.customer?.email || 'the customer';
        const resendNote = report.sent_at ? ` It was already sent on ${formatDate(report.sent_at)}.` : '';
        if (!window.confirm(`Email SEO report ${report.report_number} to ${recipient}?${resendNote}`)) return;
        actionButton.disabled = true;
        actionButton.textContent = 'Sending...';
        try {
            const response = await api.post(`/api/seo-reports/${id}/send`);
            showToast(response?.data?.message || 'SEO report sent');
            await loadSeoReports();
        } catch (error) {
            showToast(getErrorMessage(error, 'Unable to send SEO report.'), true);
            actionButton.disabled = false;
            actionButton.textContent = report.sent_at ? 'Resend' : 'Send';
        }
        return;
    }

    if (action === 'delete') {
        if (!window.confirm(`Delete SEO report ${report.report_number}?`)) return;
        try {
            await api.delete(`/api/seo-reports/${id}`);
            if (state.editing.seoReport === id) closeSeoReportEditor();
            showToast('SEO report deleted');
            await loadSeoReports();
        } catch (error) {
            showToast(getErrorMessage(error, 'Unable to delete SEO report.'), true);
        }
    }
}

// Social media reports reuse the SEO form helpers: every field has a data-seo-path under
// the report's `data`. Each channel's fields sit under platforms.<key> and only show
// while its box is ticked. Labels mirror SocialReport::PLATFORMS on the server.
const socialPlatforms = [
    {
        key: 'instagram', name: 'Instagram', handle: '@harbourside.kitchens', postsWord: 'Posts',
        cards: [['followers', 'Followers'], ['reach', 'Reach'], ['engagement_rate', 'Engagement rate (%)', '0.1'], ['highlight', 'Profile visits']],
        history: 'New followers', audience: ['Top location', 'Main age group', 'Best day to post', 'Saves this month'],
        formats: ['Reels', 'Carousels', 'Single images'], averageColumn: 'Avg. reach', postMetric: 'Reach',
    },
    {
        key: 'facebook', name: 'Facebook', handle: 'facebook.com/harboursidekitchens', postsWord: 'Posts',
        cards: [['followers', 'Page followers'], ['reach', 'Reach'], ['engagement_rate', 'Engagement rate (%)', '0.1'], ['highlight', 'Link clicks']],
        history: 'New followers', audience: ['Top location', 'Main age group', 'Best day to post', 'New recommendations'],
        formats: ['Videos & Reels', 'Photo posts', 'Link posts'], averageColumn: 'Avg. reach', postMetric: 'Reach',
    },
    {
        key: 'threads', name: 'Threads', handle: '@harbourside.kitchens', postsWord: 'Posts',
        cards: [['followers', 'Followers'], ['reach', 'Views'], ['engagement_rate', 'Engagement rate (%)', '0.1'], ['highlight', 'Replies']],
        history: 'New followers', audience: ['Top location', 'Main age group', 'Best day to post', 'Reposts & quotes'],
        formats: ['Text posts', 'Image posts', 'Questions & polls'], averageColumn: 'Avg. views', postMetric: 'Views',
    },
    {
        key: 'linkedin', name: 'LinkedIn', handle: 'Harbourside Kitchens Ltd · company page', postsWord: 'Posts',
        cards: [['followers', 'Followers'], ['reach', 'Impressions'], ['engagement_rate', 'Engagement rate (%)', '0.1'], ['highlight', 'Page views']],
        history: 'New followers', audience: ['Top location', 'Top industry', 'Best day to post', 'Clicks to website'],
        formats: ['Document carousels', 'Image posts', 'Articles'], averageColumn: 'Avg. impressions', postMetric: 'Impressions',
    },
    {
        key: 'x', name: 'X', handle: '@HarboursideKit', postsWord: 'Posts',
        cards: [['followers', 'Followers'], ['reach', 'Impressions'], ['engagement_rate', 'Engagement rate (%)', '0.1'], ['highlight', 'Profile visits']],
        history: 'New followers', audience: ['Top location', 'Main age group', 'Best day to post', 'Mentions'],
        formats: ['Posts with media', 'Text posts', 'Replies & quotes'], averageColumn: 'Avg. impressions', postMetric: 'Impressions',
    },
    {
        key: 'youtube', name: 'YouTube', handle: '@HarboursideKitchens', postsWord: 'Videos',
        cards: [['followers', 'Subscribers'], ['reach', 'Views'], ['watch_time', 'Watch time (hours)'], ['engagement_rate', 'Engagement rate (%) — page 2 only', '0.1']],
        duration: true,
        history: 'New subscribers', audience: ['Top location', 'Main age group', 'Top traffic source', 'Likes this month'],
        formats: ['Long-form videos', 'Shorts', 'Community posts'], postsColumn: 'Published', averageColumn: 'Avg. views', postMetric: 'Views',
    },
];

const socialReportDefaults = {
    prepared_by: { phone: '01271 442096', email: 'info@web-stamp.co.uk' },
};

function socialPlatformDefaults() {
    const platforms = {};
    socialPlatforms.forEach((platform) => {
        platforms[platform.key] = { formats: platform.formats.map((label) => ({ label })) };
    });
    return platforms;
}

function socialImageSlot(base, index) {
    return `<div class="social-image-slot" data-social-image-slot>
        <span class="seo-grid-head">Image for post ${index + 1}</span>
        <div class="social-image-preview" data-social-image-preview><span>No image</span></div>
        <input type="hidden" data-seo-path="${base}.top_posts.${index}.image">
        <div class="social-image-actions">
            <label class="btn btn-outline btn-small">Upload<input type="file" accept="image/jpeg,image/png,image/webp,image/gif" data-social-image-file hidden></label>
            <button type="button" class="btn btn-ghost btn-small" data-social-image-remove hidden>Remove</button>
        </div>
    </div>`;
}

function socialPlatformSection(platform) {
    const base = `platforms.${platform.key}`;
    const postsWord = platform.postsWord;

    let history = '<div class="seo-history social-history">';
    for (let index = 0; index < 5; index += 1) {
        history += `<label class="field"><span data-social-history-label="${index}">Month ${index + 1}</span>${seoInput(`${base}.history.${index}`, { type: 'number', step: '1' })}</label>`;
    }
    history += '</div>';

    const audience = platform.audience.map((label, index) => seoField(`${base}.audience.${index}`, label, { maxlength: 24 })).join('');

    let images = '<div class="social-image-row">';
    for (let index = 0; index < 3; index += 1) images += socialImageSlot(base, index);
    images += '</div>';

    const body = `
        <div class="form-grid seo-grid-3">
            ${seoField(`${base}.handle`, 'Account handle or page name', { maxlength: 60, placeholder: platform.handle })}
            ${seoField(`${base}.posts.current`, `${postsWord} this month`, { type: 'number', step: '1' })}
            ${seoField(`${base}.posts.previous`, `${postsWord} last month`, { type: 'number', step: '1' })}
        </div>
        ${seoPairTable(`${base}.metrics`, platform.cards)}
        ${platform.duration ? seoPairTable(base, [['avg_duration', 'Avg. view duration (m:ss)', null, 'text', '3:42']]) : ''}
        <div class="seo-rows-title">${escapeHtml(platform.history)} in the 5 months before this one</div>
        ${history}
        <div class="seo-rows-title">Audience snapshot</div>
        <div class="form-grid">${audience}</div>
        ${seoRowTable(`${base}.formats`, 'Performance by content type', {
            count: 3,
            columns: '1.4fr 0.6fr 0.8fr 0.8fr',
            fields: [['label', 'Format', 'text', 40], ['posts', platform.postsColumn || 'Posts', 'number'], ['average', platform.averageColumn, 'number'], ['engagement', 'Avg. engagement (%)', 'number']],
        })}
        ${seoRowTable(`${base}.top_posts`, platform.key === 'youtube' ? 'Top videos this month' : 'Top posts this month', {
            count: 3,
            columns: '1.8fr 0.6fr 0.6fr 0.7fr',
            fields: [['title', 'Title', 'text', 70], ['stat', platform.postMetric, 'number'], ['metric', 'Second stat', 'number'], ['metric_label', 'Second stat name', 'text', 12, 'likes']],
        })}
        ${images}
        ${seoField(`${base}.insight`, 'Insight', { type: 'textarea', maxlength: 300 })}`;

    return `<div data-social-platform="${platform.key}" hidden>${seoSection('', platform.name, `This month's bar on the chart is worked out from the ${platform.cards[0][1].toLowerCase()} figures.`, body)}</div>`;
}

function renderSocialReportSections() {
    if (!dom.socialReportSections || dom.socialReportSections.childElementCount) return;

    dom.socialReportCoverFields.innerHTML = [
        seoField('contact_name', 'Client contact name', { maxlength: 255 }),
        seoField('contact_email', 'Client contact email', { type: 'email', maxlength: 255 }),
        seoField('prepared_by.phone', 'Footer phone', { maxlength: 255 }),
        seoField('prepared_by.email', 'Footer email', { type: 'email', maxlength: 255 }),
    ].join('');

    dom.socialReportChannels.innerHTML = socialPlatforms.map((platform) => `
        <label class="social-channel"><input type="checkbox" value="${platform.key}" data-social-channel> ${escapeHtml(platform.name)}</label>`).join('');

    dom.socialReportSections.innerHTML = [
        seoSection(2, 'All platforms', 'Total followers, reach and posts are added up from the channel sections automatically.', `
            ${seoField('summary', 'This month in brief', { type: 'textarea', maxlength: 600 })}
            ${seoPairTable('totals', [['engagements', 'Engagements'], ['engagement_rate', 'Average engagement rate (%)', '0.1'], ['website_clicks', 'Clicks to website']])}`),
        ...socialPlatforms.map(socialPlatformSection),
    ].join('');
}

function updateSocialChannelSections() {
    const form = dom.socialReportForm;
    if (!form) return;
    let number = 3;
    socialPlatforms.forEach((platform) => {
        const ticked = form.querySelector(`[data-social-channel][value="${platform.key}"]`)?.checked;
        const section = form.querySelector(`[data-social-platform="${platform.key}"]`);
        if (!section) return;
        section.hidden = !ticked;
        if (ticked) {
            section.querySelector('.seo-report-section-title span').textContent = number;
            number += 1;
        }
    });
}

function updateSocialHistoryLabels() {
    const monthValue = dom.socialReportForm?.querySelector('input[name="report_month"]')?.value || '';
    const [year, month] = monthValue.split('-').map(Number);
    dom.socialReportForm?.querySelectorAll('[data-social-history-label]').forEach((label) => {
        const index = Number(label.dataset.socialHistoryLabel);
        if (!year || !month) {
            label.textContent = `Month ${index + 1}`;
            return;
        }
        // The chart's six bars run to the report month; these are the five before it.
        const date = new Date(year, month - 1 - (5 - index), 1);
        label.textContent = date.toLocaleDateString('en-GB', { month: 'short', year: 'numeric' });
    });
}

function socialImageName(path) {
    return String(path || '').split('/').pop();
}

async function showSocialImage(slot) {
    const preview = slot.querySelector('[data-social-image-preview]');
    const path = slot.querySelector('input[type="hidden"]').value;
    const remove = slot.querySelector('[data-social-image-remove]');
    const previous = preview.querySelector('img');
    if (previous?.src) window.URL.revokeObjectURL(previous.src);

    remove.hidden = !path;
    if (!path) {
        preview.innerHTML = '<span>No image</span>';
        return;
    }
    preview.innerHTML = '<span>Loading…</span>';
    try {
        const response = await api.get(`/api/social-reports/images/${socialImageName(path)}`, { responseType: 'blob' });
        if (slot.querySelector('input[type="hidden"]').value !== path) return;
        const img = document.createElement('img');
        img.alt = '';
        img.src = window.URL.createObjectURL(response.data);
        preview.replaceChildren(img);
    } catch (error) {
        preview.innerHTML = '<span>Image missing</span>';
    }
}

async function handleSocialImageChange(event) {
    const fileInput = event.target.closest('[data-social-image-file]');
    if (!fileInput?.files?.length) return;
    const slot = fileInput.closest('[data-social-image-slot]');
    const preview = slot.querySelector('[data-social-image-preview]');
    const formData = new FormData();
    formData.append('image', fileInput.files[0]);
    fileInput.value = '';
    preview.innerHTML = '<span>Uploading…</span>';

    try {
        const response = await api.post('/api/social-reports/images', formData);
        slot.querySelector('input[type="hidden"]').value = response?.data?.data?.path || '';
    } catch (error) {
        showToast(getErrorMessage(error, 'Unable to upload that image.'), true);
    }
    showSocialImage(slot);
}

function fillSocialReportForm(report = null) {
    renderSocialReportSections();
    const form = dom.socialReportForm;
    form.reset();

    const today = new Date();
    const lastMonth = new Date(today.getFullYear(), today.getMonth() - 1, 1);
    const data = report?.data || { ...socialReportDefaults, prepared_by: { ...socialReportDefaults.prepared_by, phone: reportPhone() }, platforms: socialPlatformDefaults() };

    form.querySelector('select[name="customer_id"]').value = report?.customer_id || '';
    form.querySelector('input[name="report_month"]').value = (report?.report_month || '').slice(0, 7)
        || `${lastMonth.getFullYear()}-${String(lastMonth.getMonth() + 1).padStart(2, '0')}`;
    form.querySelector('input[name="issue_date"]').value = (report?.issue_date || '').slice(0, 10)
        || `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
    form.querySelector('input[name="report_number"]').value = report?.report_number || '';

    form.querySelectorAll('[data-seo-path]').forEach((input) => {
        const value = getSeoPath(data, input.dataset.seoPath);
        input.value = value == null ? '' : value;
    });
    form.querySelectorAll('[data-social-channel]').forEach((checkbox) => {
        checkbox.checked = (data.channels || []).includes(checkbox.value);
    });
    form.querySelectorAll('[data-social-image-slot]').forEach(showSocialImage);

    updateSocialChannelSections();
    updateSocialHistoryLabels();
}

function openSocialReportEditor(report = null, title = 'New social media report') {
    state.editing.socialReport = report?.id || null;
    fillSocialReportForm(report);
    if (dom.socialReportFormTitle) dom.socialReportFormTitle.textContent = title;
    setFormStatus(dom.socialReportFormStatus, '');
    dom.socialReportEditor.hidden = false;
    dom.socialReportEditor.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function closeSocialReportEditor() {
    state.editing.socialReport = null;
    if (dom.socialReportEditor) dom.socialReportEditor.hidden = true;
}

/**
 * Start next month's report from this one: this month's figures become "last month",
 * this month's follower growth joins the chart history, and the writing is cleared.
 */
function rollSocialReportForward(report) {
    const data = JSON.parse(JSON.stringify(report.data || {}));
    const shift = (pair) => (pair ? { previous: pair.current ?? null, current: null } : pair);

    Object.values(data.platforms || {}).forEach((platform) => {
        const followers = platform.metrics?.followers;
        const growth = followers?.current != null && followers?.previous != null
            ? Math.max(0, Number(followers.current) - Number(followers.previous))
            : null;
        Object.keys(platform.metrics || {}).forEach((key) => { platform.metrics[key] = shift(platform.metrics[key]); });
        platform.posts = shift(platform.posts);
        platform.avg_duration = shift(platform.avg_duration);
        platform.history = [...(platform.history || []).slice(1, 5), growth];
        platform.formats = (platform.formats || []).map((row) => ({ label: row.label }));
        platform.top_posts = [];
        platform.insight = null;
    });
    Object.keys(data.totals || {}).forEach((key) => { data.totals[key] = shift(data.totals[key]); });
    data.summary = null;

    const [year, month] = String(report.report_month || '').slice(0, 7).split('-').map(Number);
    const next = new Date(year, month, 1);

    return {
        customer_id: report.customer_id,
        report_month: `${next.getFullYear()}-${String(next.getMonth() + 1).padStart(2, '0')}`,
        issue_date: '',
        report_number: '',
        data,
    };
}

function collectSocialReportPayload() {
    const form = dom.socialReportForm;
    const data = {};
    form.querySelectorAll('[data-seo-path]').forEach((input) => {
        const value = input.value.trim();
        setSeoPath(data, input.dataset.seoPath, value === '' ? null : value);
    });
    data.channels = [...form.querySelectorAll('[data-social-channel]:checked')].map((checkbox) => checkbox.value);

    return {
        customer_id: Number(form.querySelector('select[name="customer_id"]').value) || null,
        report_month: form.querySelector('input[name="report_month"]').value,
        issue_date: form.querySelector('input[name="issue_date"]').value,
        report_number: form.querySelector('input[name="report_number"]').value.trim() || null,
        data,
    };
}

function socialReportPayloadError(payload) {
    if (!payload.customer_id) return 'Select a customer.';
    if (!payload.report_month) return 'Choose the report month.';
    if (!payload.issue_date) return 'Choose the issue date.';
    if (!payload.data.channels.length) return 'Tick at least one social media channel.';
    return '';
}

function handleSocialReportCustomerChange() {
    const form = dom.socialReportForm;
    const customerId = Number(dom.socialReportCustomerSelect?.value || 0);
    if (!form || !customerId) return;

    const customer = state.customerOptions.find((item) => Number(item.id) === customerId);
    const emailInput = form.querySelector('[data-seo-path="contact_email"]');
    if (customer?.email && emailInput && !emailInput.value) emailInput.value = customer.email;
}

function socialReportChannelNames(report) {
    const selected = report?.data?.channels || [];
    return socialPlatforms.filter((platform) => selected.includes(platform.key)).map((platform) => platform.name);
}

async function loadSocialReports(append = false) {
    if (!dom.socialReportsTable) return;
    setLoadMoreLoading('socialReports', true);

    if (!append) {
        resetPagination('socialReports');
        resetTable(dom.socialReportsTable);
        const loadingRow = document.createElement('div');
        loadingRow.className = 'table-row table-empty social-reports';
        loadingRow.innerHTML = '<span>Loading social media reports...</span><span></span><span></span><span></span><span></span><span></span>';
        dom.socialReportsTable.appendChild(loadingRow);
    }

    try {
        const page = append ? state.pagination.socialReports.page + 1 : 1;
        const query = buildQuery({ per_page: 20, page, customer_id: state.filters.socialReports.customer });
        const response = await api.get(`/api/social-reports${query}`);
        const items = response?.data?.data ?? [];
        state.socialReports = append ? [...state.socialReports, ...items] : items;
        const { current_page: currentPage = page, last_page: lastPage = page } = response?.data ?? {};
        state.pagination.socialReports = { page: currentPage, lastPage };
        updateLoadMoreVisibility('socialReports');
        renderSocialReports();
    } catch (error) {
        resetTable(dom.socialReportsTable);
        const emptyRow = document.createElement('div');
        emptyRow.className = 'table-row table-empty social-reports';
        emptyRow.innerHTML = '<span>Unable to load social media reports.</span><span></span><span></span><span></span><span></span><span></span>';
        dom.socialReportsTable.appendChild(emptyRow);
    } finally {
        setLoadMoreLoading('socialReports', false);
    }
}

function renderSocialReports() {
    if (!dom.socialReportsTable) return;
    resetTable(dom.socialReportsTable);

    if (!state.socialReports.length) {
        const emptyRow = document.createElement('div');
        emptyRow.className = 'table-row table-empty social-reports';
        emptyRow.innerHTML = '<span>No social media reports yet. Click New report to create one.</span><span></span><span></span><span></span><span></span><span></span>';
        dom.socialReportsTable.appendChild(emptyRow);
        return;
    }

    state.socialReports.forEach((report) => {
        const row = document.createElement('div');
        row.className = 'table-row social-reports';
        row.innerHTML = `
            <span>${escapeHtml(report.report_number)}</span>
            <span>${escapeHtml(report.customer?.name || getCustomerName(report.customer_id))}</span>
            <span>${escapeHtml(formatSeoReportMonth(report.report_month))}</span>
            <span>${escapeHtml(socialReportChannelNames(report).join(', '))}</span>
            <span>${formatDate(report.issue_date)}${report.sent_at ? `<small class="seo-report-sent" title="Sent to ${escapeHtml(report.sent_to || '')}">Sent ${formatDate(report.sent_at)}</small>` : ''}</span>
            <div class="row-actions">
                ${state.role === 'admin' ? `<button class="btn btn-outline btn-small" data-action="send" data-id="${report.id}">${report.sent_at ? 'Resend' : 'Send'}</button>` : ''}
                <button class="btn btn-outline btn-small" data-action="edit" data-id="${report.id}">Edit</button>
                <button class="btn btn-outline btn-small" data-action="view" data-id="${report.id}">View PDF</button>
                <button class="btn btn-outline btn-small" data-action="download" data-id="${report.id}">Download</button>
                <button class="btn btn-outline btn-small" data-action="next-month" data-id="${report.id}" title="Start next month's report from this one">Next month</button>
                <button class="btn btn-outline btn-small" data-action="delete" data-id="${report.id}">Delete</button>
            </div>
        `;
        dom.socialReportsTable.appendChild(row);
    });
}

async function handleSocialReportSubmit(event) {
    event.preventDefault();
    const payload = collectSocialReportPayload();
    const problem = socialReportPayloadError(payload);
    if (problem) {
        setFormStatus(dom.socialReportFormStatus, problem, true);
        return;
    }

    try {
        if (state.editing.socialReport) {
            await api.put(`/api/social-reports/${state.editing.socialReport}`, payload);
            showToast('Social media report updated');
        } else {
            await api.post('/api/social-reports', payload);
            showToast('Social media report created');
        }
        closeSocialReportEditor();
        await loadSocialReports();
    } catch (error) {
        setFormStatus(dom.socialReportFormStatus, getErrorMessage(error, 'Unable to save social media report.'), true);
    }
}

async function handleSocialReportPreview() {
    const payload = collectSocialReportPayload();
    const problem = socialReportPayloadError(payload);
    if (problem) {
        setFormStatus(dom.socialReportFormStatus, problem, true);
        return;
    }

    setFormStatus(dom.socialReportFormStatus, 'Building preview...');
    try {
        await openSeoReportPdf(() => api.post('/api/social-reports/preview', payload, { responseType: 'blob' }));
        setFormStatus(dom.socialReportFormStatus, '');
    } catch (error) {
        setFormStatus(dom.socialReportFormStatus, await blobErrorMessage(error, 'Unable to build the preview.'), true);
    }
}

async function handleSocialReportAction(event) {
    const actionButton = event.target.closest('[data-action]');
    if (!actionButton) return;

    const id = Number(actionButton.dataset.id);
    const action = actionButton.dataset.action;
    const report = state.socialReports.find((item) => item.id === id);
    if (!report) return;

    if (action === 'edit') {
        openSocialReportEditor(report, `Edit ${report.report_number}`);
        return;
    }

    if (action === 'next-month') {
        openSocialReportEditor(rollSocialReportForward(report), `New report from ${report.report_number}`);
        setFormStatus(dom.socialReportFormStatus, 'This month\'s figures have moved to the "last month" columns. Fill in the new month and save.');
        return;
    }

    if (action === 'view') {
        try {
            await openSeoReportPdf(() => api.get(`/api/social-reports/${id}/download?inline=1`, { responseType: 'blob' }));
        } catch (error) {
            showToast('Unable to open social media report', true);
        }
        return;
    }

    if (action === 'download') {
        try {
            const response = await api.get(`/api/social-reports/${id}/download`, { responseType: 'blob' });
            const blobUrl = window.URL.createObjectURL(new Blob([response.data], { type: 'application/pdf' }));
            const link = document.createElement('a');
            link.href = blobUrl;
            link.download = `Social-Media-Report-${report.report_number}.pdf`;
            document.body.appendChild(link);
            link.click();
            link.remove();
            window.URL.revokeObjectURL(blobUrl);
        } catch (error) {
            showToast('Unable to download social media report', true);
        }
        return;
    }

    if (action === 'send') {
        if (state.editing.socialReport === id) {
            showToast('Save your changes first, then send the report.', true);
            return;
        }
        const recipient = (report.data?.contact_email || '').trim() || report.customer?.email || 'the customer';
        const resendNote = report.sent_at ? ` It was already sent on ${formatDate(report.sent_at)}.` : '';
        if (!window.confirm(`Email social media report ${report.report_number} to ${recipient}?${resendNote}`)) return;
        actionButton.disabled = true;
        actionButton.textContent = 'Sending...';
        try {
            const response = await api.post(`/api/social-reports/${id}/send`);
            showToast(response?.data?.message || 'Social media report sent');
            await loadSocialReports();
        } catch (error) {
            showToast(getErrorMessage(error, 'Unable to send social media report.'), true);
            actionButton.disabled = false;
            actionButton.textContent = report.sent_at ? 'Resend' : 'Send';
        }
        return;
    }

    if (action === 'delete') {
        if (!window.confirm(`Delete social media report ${report.report_number}?`)) return;
        try {
            await api.delete(`/api/social-reports/${id}`);
            if (state.editing.socialReport === id) closeSocialReportEditor();
            showToast('Social media report deleted');
            await loadSocialReports();
        } catch (error) {
            showToast(getErrorMessage(error, 'Unable to delete social media report.'), true);
        }
    }
}

async function loadPortalProposals() {
    if (!dom.portalProposals) return;
    resetTable(dom.portalProposals);
    const loadingRow = document.createElement('div');
    loadingRow.className = 'table-row table-empty portal-proposals';
    loadingRow.innerHTML = '<span>Loading proposals...</span><span></span><span></span><span></span><span></span><span></span>';
    dom.portalProposals.appendChild(loadingRow);

    try {
        const response = await api.get('/api/portal/proposals?per_page=100');
        const items = response?.data?.data ?? [];
        state.portalProposals = items;
        renderPortalProposals(items);
    } catch (error) {
        state.portalProposals = [];
        renderPortalProposals([], 'Unable to load proposals.');
    }
}

function renderPortalProposals(proposals = [], emptyMessage = 'No proposals available.') {
    if (!dom.portalProposals) return;
    updatePortalProposalsNotification(proposals);
    resetTable(dom.portalProposals);

    if (!proposals.length) {
        const emptyRow = document.createElement('div');
        emptyRow.className = 'table-row table-empty portal-proposals';
        emptyRow.innerHTML = `<span>${escapeHtml(emptyMessage)}</span><span></span><span></span><span></span><span></span><span></span>`;
        dom.portalProposals.appendChild(emptyRow);
        return;
    }

    proposals.forEach((proposal) => {
        const row = document.createElement('div');
        row.className = 'table-row portal-proposals';
        const effectiveStatus = proposal.effective_status || proposal.status || 'draft';
        const actionButtons = [
            `<button type="button" class="btn btn-primary btn-small" data-action="portal-proposal-view" data-id="${proposal.id}">View</button>`,
        ];

        actionButtons.push(`<button type="button" class="btn btn-outline btn-small btn-icon" data-action="portal-proposal-download" data-id="${proposal.id}" aria-label="Download PDF" title="Download PDF"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></svg></button>`);

        row.innerHTML = `
            <span>#${escapeHtml(proposal.proposal_number)} v${escapeHtml(String(proposal.version || 1))}</span>
            <span>${escapeHtml(proposal.title || proposal.job?.description || 'Proposal')}</span>
            <span>${formatCurrency(Number(proposal.total || 0))}</span>
            <span>${escapeHtml(effectiveStatus)}</span>
            <span>${formatDate(proposal.expiry_date)}</span>
            <div class="row-actions">${actionButtons.join('')}</div>
        `;
        dom.portalProposals.appendChild(row);
    });
}

function updatePortalMobileNotification() {
    const total = state.portalPendingForms + state.portalPendingProposals;
    if (dom.mobileMenuNotification) dom.mobileMenuNotification.hidden = total === 0;
    if (dom.mobileMenuToggle) {
        dom.mobileMenuToggle.setAttribute('aria-label', total > 0
            ? `Toggle menu, ${total} pending portal ${total === 1 ? 'action' : 'actions'}`
            : 'Toggle menu');
    }
}

function updatePortalProposalsNotification(proposals = []) {
    const pendingCount = proposals.filter((proposal) => {
        const status = proposal.effective_status || proposal.status || 'draft';
        return ['pending', 'sent'].includes(status);
    }).length;
    state.portalPendingProposals = pendingCount;
    if (dom.portalProposalsNotification) dom.portalProposalsNotification.hidden = pendingCount === 0;
    if (dom.portalProposalsNav) {
        if (pendingCount > 0) {
            const label = `${pendingCount} ${pendingCount === 1 ? 'proposal' : 'proposals'} awaiting your decision`;
            dom.portalProposalsNav.setAttribute('aria-label', `Proposals, ${label}`);
            dom.portalProposalsNav.title = label;
        } else {
            dom.portalProposalsNav.removeAttribute('aria-label');
            dom.portalProposalsNav.removeAttribute('title');
        }
    }
    updatePortalMobileNotification();
}

async function handlePortalProposalAction(event) {
    const actionButton = event.target.closest('[data-action]');
    if (!actionButton) return;

    const proposalId = Number(actionButton.dataset.id);
    const action = actionButton.dataset.action;
    const proposal = state.portalProposals.find((item) => item.id === proposalId);

    if (!proposalId || !proposal) return;

    if (action === 'portal-proposal-view') {
        openPortalProposalViewer(proposal);
        return;
    }

    if (action === 'portal-proposal-download') {
        await downloadProposal(
            proposal.id,
            `Proposal-${proposal.proposal_number}-v${proposal.version}.pdf`,
            true
        );
    }
}

async function updatePortalProposalStatus(proposalId, nextStatus) {
    const payload = { status: nextStatus };
    let response;
    try {
        response = await api.patch(`/api/portal/proposals/${proposalId}/status`, payload);
    } catch (error) {
        const statusCode = Number(error?.response?.status || 0);
        if (statusCode !== 404 && statusCode !== 405) {
            throw error;
        }
        response = await api.post(`/api/portal/proposals/${proposalId}/status`, payload);
    }

    showToast(nextStatus === 'approved' ? 'Proposal approved' : 'Proposal declined');
    await loadPortalProposals();
    return response?.data?.data ?? null;
}

const proposalViewer = {
    backdrop: document.getElementById('portal-proposal-viewer'),
    title: document.getElementById('portal-proposal-viewer-title'),
    subtitle: document.getElementById('portal-proposal-viewer-subtitle'),
    status: document.getElementById('portal-proposal-viewer-status'),
    close: document.getElementById('portal-proposal-viewer-close'),
    message: document.getElementById('portal-proposal-viewer-message'),
    frame: document.getElementById('portal-proposal-viewer-frame'),
    download: document.getElementById('portal-proposal-viewer-download'),
    decision: document.getElementById('portal-proposal-viewer-decision'),
    confirm: document.getElementById('portal-proposal-viewer-confirm'),
    confirmText: document.getElementById('portal-proposal-viewer-confirm-text'),
    confirmButton: document.getElementById('portal-proposal-viewer-confirm-button'),
    cancel: document.getElementById('portal-proposal-viewer-cancel'),
    outcome: document.getElementById('portal-proposal-viewer-outcome'),
    proposal: null,
    blobUrl: null,
    pendingStatus: null,
    returnFocus: null,
};

function renderPortalProposalViewerState(proposal) {
    const status = proposal.effective_status || proposal.status || 'draft';
    const decided = ['approved', 'declined', 'expired'].includes(status);

    proposalViewer.title.textContent = proposal.title || proposal.job?.description || 'Proposal';
    proposalViewer.subtitle.textContent = [
        `#${proposal.proposal_number} v${proposal.version || 1}`,
        formatCurrency(Number(proposal.total || 0)),
        proposal.expiry_date ? `Valid until ${formatDateWithYear(proposal.expiry_date)}` : '',
    ].filter(Boolean).join(' · ');
    proposalViewer.status.textContent = status;
    proposalViewer.status.className = `pill${status === 'approved' ? ' success' : (decided ? ' outline' : '')}`;

    proposalViewer.decision.hidden = decided;
    proposalViewer.confirm.hidden = true;
    proposalViewer.pendingStatus = null;
    proposalViewer.outcome.hidden = !decided;
    if (status === 'approved') {
        proposalViewer.outcome.textContent = `You approved this proposal${proposal.accepted_at ? ` on ${formatDateWithYear(proposal.accepted_at)}` : ''}.`;
    } else if (status === 'declined') {
        proposalViewer.outcome.textContent = `You declined this proposal${proposal.rejected_at ? ` on ${formatDateWithYear(proposal.rejected_at)}` : ''}.`;
    } else if (status === 'expired') {
        proposalViewer.outcome.textContent = 'This proposal has expired. Please contact us if you would still like to go ahead.';
    }
}

async function openPortalProposalViewer(proposal) {
    if (!proposalViewer.backdrop) return;
    proposalViewer.proposal = proposal;
    proposalViewer.returnFocus = document.activeElement;
    renderPortalProposalViewerState(proposal);

    proposalViewer.frame.hidden = true;
    proposalViewer.frame.removeAttribute('src');
    proposalViewer.message.hidden = false;
    proposalViewer.message.textContent = 'Loading proposal…';
    proposalViewer.backdrop.hidden = false;
    document.body.classList.add('modal-open');
    proposalViewer.close.focus();

    try {
        const response = await api.get(`/api/portal/proposals/${proposal.id}/download`, { responseType: 'blob' });
        if (proposalViewer.proposal?.id !== proposal.id || proposalViewer.backdrop.hidden) return;
        releasePortalProposalViewerBlob();
        proposalViewer.blobUrl = window.URL.createObjectURL(new Blob([response.data], { type: 'application/pdf' }));
        proposalViewer.frame.src = `${proposalViewer.blobUrl}#navpanes=0&view=FitH`;
        proposalViewer.frame.hidden = false;
        proposalViewer.message.hidden = true;
    } catch (error) {
        if (proposalViewer.proposal?.id !== proposal.id) return;
        proposalViewer.message.textContent = 'Unable to load this proposal. Please try again or use Download PDF.';
    }
}

function releasePortalProposalViewerBlob() {
    if (proposalViewer.blobUrl) {
        window.URL.revokeObjectURL(proposalViewer.blobUrl);
        proposalViewer.blobUrl = null;
    }
}

function closePortalProposalViewer() {
    if (!proposalViewer.backdrop || proposalViewer.backdrop.hidden) return;
    proposalViewer.backdrop.hidden = true;
    proposalViewer.frame.removeAttribute('src');
    proposalViewer.frame.hidden = true;
    releasePortalProposalViewerBlob();
    proposalViewer.proposal = null;
    document.body.classList.remove('modal-open');
    if (proposalViewer.returnFocus?.isConnected) proposalViewer.returnFocus.focus();
}

function askPortalProposalViewerConfirm(nextStatus) {
    proposalViewer.pendingStatus = nextStatus;
    proposalViewer.confirmText.textContent = nextStatus === 'approved'
        ? 'Approve this proposal and go ahead with the work?'
        : 'Decline this proposal?';
    proposalViewer.confirmButton.textContent = nextStatus === 'approved' ? 'Yes, approve' : 'Yes, decline';
    proposalViewer.confirmButton.className = nextStatus === 'approved' ? 'btn btn-primary' : 'btn btn-danger';
    proposalViewer.decision.hidden = true;
    proposalViewer.confirm.hidden = false;
    proposalViewer.confirmButton.focus();
}

function cancelPortalProposalViewerConfirm() {
    proposalViewer.pendingStatus = null;
    proposalViewer.confirm.hidden = true;
    proposalViewer.decision.hidden = false;
}

async function confirmPortalProposalViewerStatus() {
    const proposal = proposalViewer.proposal;
    const nextStatus = proposalViewer.pendingStatus;
    if (!proposal || !['approved', 'declined'].includes(nextStatus || '')) return;

    proposalViewer.confirmButton.disabled = true;
    proposalViewer.cancel.disabled = true;
    try {
        const updated = await updatePortalProposalStatus(proposal.id, nextStatus);
        if (proposalViewer.proposal?.id !== proposal.id) return;
        const fresh = state.portalProposals.find((item) => item.id === proposal.id)
            || { ...proposal, ...(updated ?? {}), effective_status: nextStatus };
        proposalViewer.proposal = fresh;
        renderPortalProposalViewerState(fresh);
    } catch (error) {
        showToast(getErrorMessage(error, 'Unable to update proposal status'), true);
    } finally {
        proposalViewer.confirmButton.disabled = false;
        proposalViewer.cancel.disabled = false;
    }
}

if (proposalViewer.backdrop) {
    proposalViewer.close.addEventListener('click', closePortalProposalViewer);
    proposalViewer.backdrop.addEventListener('click', (event) => {
        if (event.target === proposalViewer.backdrop) closePortalProposalViewer();
    });
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') closePortalProposalViewer();
    });
    proposalViewer.decision.addEventListener('click', (event) => {
        const button = event.target.closest('[data-viewer-status]');
        if (button) askPortalProposalViewerConfirm(button.dataset.viewerStatus);
    });
    proposalViewer.cancel.addEventListener('click', cancelPortalProposalViewerConfirm);
    proposalViewer.confirmButton.addEventListener('click', confirmPortalProposalViewerStatus);
    proposalViewer.download.addEventListener('click', () => {
        const proposal = proposalViewer.proposal;
        if (!proposal) return;
        downloadProposal(proposal.id, `Proposal-${proposal.proposal_number}-v${proposal.version}.pdf`, true);
    });
}

async function loadPortalSeoReports() {
    if (!dom.portalSeoReports) return;
    resetTable(dom.portalSeoReports);
    const loadingRow = document.createElement('div');
    loadingRow.className = 'table-row table-empty portal-seo-reports';
    loadingRow.innerHTML = '<span>Loading SEO reports...</span><span></span><span></span><span></span><span></span>';
    dom.portalSeoReports.appendChild(loadingRow);

    try {
        const response = await api.get('/api/portal/seo-reports');
        state.portalSeoReports = response?.data?.data ?? [];
        renderPortalSeoReports(state.portalSeoReports);
    } catch (error) {
        state.portalSeoReports = [];
        renderPortalSeoReports([], 'Unable to load SEO reports.');
    }
}

function renderPortalSeoReports(reports = [], emptyMessage = 'No SEO reports yet. They will appear here each month.') {
    if (!dom.portalSeoReports) return;
    resetTable(dom.portalSeoReports);

    if (!reports.length) {
        const emptyRow = document.createElement('div');
        emptyRow.className = 'table-row table-empty portal-seo-reports';
        emptyRow.innerHTML = `<span>${escapeHtml(emptyMessage)}</span><span></span><span></span><span></span><span></span>`;
        dom.portalSeoReports.appendChild(emptyRow);
        return;
    }

    reports.forEach((report) => {
        const row = document.createElement('div');
        row.className = 'table-row portal-seo-reports';
        row.innerHTML = `
            <span>${escapeHtml(report.report_number)}</span>
            <span>${escapeHtml(formatSeoReportMonth(report.report_month))}</span>
            <span>${escapeHtml(report.website_domain)}</span>
            <span>${formatDate(report.issue_date)}</span>
            <div class="row-actions">
                <button type="button" class="btn btn-primary btn-small" data-action="portal-seo-report-view" data-id="${report.id}">View</button>
                <button type="button" class="btn btn-outline btn-small btn-icon" data-action="portal-seo-report-download" data-id="${report.id}" aria-label="Download PDF" title="Download PDF"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></svg></button>
            </div>
        `;
        dom.portalSeoReports.appendChild(row);
    });
}

async function loadPortalSocialReports() {
    if (!dom.portalSocialReports) return;
    resetTable(dom.portalSocialReports);
    const loadingRow = document.createElement('div');
    loadingRow.className = 'table-row table-empty portal-seo-reports';
    loadingRow.innerHTML = '<span>Loading social media reports...</span><span></span><span></span><span></span><span></span>';
    dom.portalSocialReports.appendChild(loadingRow);

    try {
        const response = await api.get('/api/portal/social-reports');
        state.portalSocialReports = response?.data?.data ?? [];
        renderPortalSocialReports(state.portalSocialReports);
    } catch (error) {
        state.portalSocialReports = [];
        renderPortalSocialReports([], 'Unable to load social media reports.');
    }
}

function renderPortalSocialReports(reports = [], emptyMessage = 'No social media reports yet. They will appear here each month.') {
    if (!dom.portalSocialReports) return;
    resetTable(dom.portalSocialReports);

    if (!reports.length) {
        const emptyRow = document.createElement('div');
        emptyRow.className = 'table-row table-empty portal-seo-reports';
        emptyRow.innerHTML = `<span>${escapeHtml(emptyMessage)}</span><span></span><span></span><span></span><span></span>`;
        dom.portalSocialReports.appendChild(emptyRow);
        return;
    }

    reports.forEach((report) => {
        const row = document.createElement('div');
        row.className = 'table-row portal-seo-reports portal-social-reports';
        row.innerHTML = `
            <span>${escapeHtml(report.report_number)}</span>
            <span>${escapeHtml(formatSeoReportMonth(report.report_month))}</span>
            <span>${escapeHtml((report.channels || []).join(', '))}</span>
            <span>${formatDate(report.issue_date)}</span>
            <div class="row-actions">
                <button type="button" class="btn btn-primary btn-small" data-action="portal-seo-report-view" data-id="${report.id}">View</button>
                <button type="button" class="btn btn-outline btn-small btn-icon" data-action="portal-seo-report-download" data-id="${report.id}" aria-label="Download PDF" title="Download PDF"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></svg></button>
            </div>
        `;
        dom.portalSocialReports.appendChild(row);
    });
}

// SEO and social media reports share the portal viewer and download code.
const portalReportKinds = {
    seo: {
        url: '/api/portal/seo-reports',
        title: (report) => `${formatSeoReportMonth(report.report_month)} SEO report`,
        subtitle: (report) => [report.report_number, report.website_domain],
        fileName: (report) => `SEO-Report-${report.report_number}.pdf`,
        failure: 'Unable to download SEO report',
    },
    social: {
        url: '/api/portal/social-reports',
        title: (report) => `${formatSeoReportMonth(report.report_month)} social media report`,
        subtitle: (report) => [report.report_number, (report.channels || []).join(', ')],
        fileName: (report) => `Social-Media-Report-${report.report_number}.pdf`,
        failure: 'Unable to download social media report',
    },
};

async function downloadPortalSeoReport(report, kind = 'seo') {
    const config = portalReportKinds[kind];
    try {
        const response = await api.get(`${config.url}/${report.id}/download`, { responseType: 'blob' });
        const blobUrl = window.URL.createObjectURL(new Blob([response.data], { type: 'application/pdf' }));
        const link = document.createElement('a');
        link.href = blobUrl;
        link.download = config.fileName(report);
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.URL.revokeObjectURL(blobUrl);
    } catch (error) {
        showToast(config.failure, true);
    }
}

// Same popup as proposals, but reports are read-only so it only offers Download.
const seoReportViewer = {
    backdrop: document.getElementById('portal-seo-report-viewer'),
    title: document.getElementById('portal-seo-report-viewer-title'),
    subtitle: document.getElementById('portal-seo-report-viewer-subtitle'),
    close: document.getElementById('portal-seo-report-viewer-close'),
    message: document.getElementById('portal-seo-report-viewer-message'),
    frame: document.getElementById('portal-seo-report-viewer-frame'),
    download: document.getElementById('portal-seo-report-viewer-download'),
    report: null,
    kind: 'seo',
    blobUrl: null,
    returnFocus: null,
};

function releasePortalSeoReportViewerBlob() {
    if (seoReportViewer.blobUrl) {
        window.URL.revokeObjectURL(seoReportViewer.blobUrl);
        seoReportViewer.blobUrl = null;
    }
}

async function openPortalSeoReportViewer(report, kind = 'seo') {
    if (!seoReportViewer.backdrop) return;
    const config = portalReportKinds[kind];
    seoReportViewer.report = report;
    seoReportViewer.kind = kind;
    seoReportViewer.returnFocus = document.activeElement;
    seoReportViewer.title.textContent = config.title(report);
    seoReportViewer.subtitle.textContent = config.subtitle(report).filter(Boolean).join(' · ');

    seoReportViewer.frame.hidden = true;
    seoReportViewer.frame.removeAttribute('src');
    seoReportViewer.message.hidden = false;
    seoReportViewer.message.textContent = 'Loading report…';
    seoReportViewer.backdrop.hidden = false;
    document.body.classList.add('modal-open');
    seoReportViewer.close.focus();

    try {
        const response = await api.get(`${config.url}/${report.id}/download?inline=1`, { responseType: 'blob' });
        if (seoReportViewer.report !== report || seoReportViewer.backdrop.hidden) return;
        releasePortalSeoReportViewerBlob();
        seoReportViewer.blobUrl = window.URL.createObjectURL(new Blob([response.data], { type: 'application/pdf' }));
        seoReportViewer.frame.src = `${seoReportViewer.blobUrl}#navpanes=0&view=FitH`;
        seoReportViewer.frame.hidden = false;
        seoReportViewer.message.hidden = true;
    } catch (error) {
        if (seoReportViewer.report !== report) return;
        seoReportViewer.message.textContent = 'Unable to load this report. Please try again or use Download PDF.';
    }
}

function closePortalSeoReportViewer() {
    if (!seoReportViewer.backdrop || seoReportViewer.backdrop.hidden) return;
    seoReportViewer.backdrop.hidden = true;
    seoReportViewer.frame.removeAttribute('src');
    seoReportViewer.frame.hidden = true;
    releasePortalSeoReportViewerBlob();
    seoReportViewer.report = null;
    document.body.classList.remove('modal-open');
    if (seoReportViewer.returnFocus?.isConnected) seoReportViewer.returnFocus.focus();
}

if (dom.portalSeoReports) {
    dom.portalSeoReports.addEventListener('click', (event) => {
        const actionButton = event.target.closest('[data-action]');
        if (!actionButton) return;
        const report = state.portalSeoReports.find((item) => item.id === Number(actionButton.dataset.id));
        if (!report) return;

        if (actionButton.dataset.action === 'portal-seo-report-view') openPortalSeoReportViewer(report);
        if (actionButton.dataset.action === 'portal-seo-report-download') downloadPortalSeoReport(report);
    });
}

if (dom.portalSocialReports) {
    dom.portalSocialReports.addEventListener('click', (event) => {
        const actionButton = event.target.closest('[data-action]');
        if (!actionButton) return;
        const report = state.portalSocialReports.find((item) => item.id === Number(actionButton.dataset.id));
        if (!report) return;

        if (actionButton.dataset.action === 'portal-seo-report-view') openPortalSeoReportViewer(report, 'social');
        if (actionButton.dataset.action === 'portal-seo-report-download') downloadPortalSeoReport(report, 'social');
    });
}

if (seoReportViewer.backdrop) {
    seoReportViewer.close.addEventListener('click', closePortalSeoReportViewer);
    seoReportViewer.backdrop.addEventListener('click', (event) => {
        if (event.target === seoReportViewer.backdrop) closePortalSeoReportViewer();
    });
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') closePortalSeoReportViewer();
    });
    seoReportViewer.download.addEventListener('click', () => {
        if (seoReportViewer.report) downloadPortalSeoReport(seoReportViewer.report, seoReportViewer.kind);
    });
}

function updatePortalFormsNotification(forms = []) {
    const pendingCount = forms.filter((formRequest) => formRequest.status === 'pending').length;
    state.portalPendingForms = pendingCount;

    if (dom.portalFormsNotification) {
        dom.portalFormsNotification.hidden = pendingCount === 0;
    }

    if (dom.portalFormsNav) {
        if (pendingCount > 0) {
            dom.portalFormsNav.setAttribute(
                'aria-label',
                `Forms, ${pendingCount} pending ${pendingCount === 1 ? 'form' : 'forms'}`
            );
            dom.portalFormsNav.title = `${pendingCount} pending ${pendingCount === 1 ? 'form' : 'forms'}`;
        } else {
            dom.portalFormsNav.removeAttribute('aria-label');
            dom.portalFormsNav.removeAttribute('title');
        }
    }

    updatePortalMobileNotification();
}

function renderPortalForms(forms = [], emptyMessage = 'No forms available.') {
    if (!dom.portalFormsTable) return;
    updatePortalFormsNotification(forms);
    resetTable(dom.portalFormsTable);

    if (!forms.length) {
        const emptyRow = document.createElement('div');
        emptyRow.className = 'table-row table-empty portal-forms';
        emptyRow.innerHTML = `<span>${escapeHtml(emptyMessage)}</span><span></span><span></span><span></span><span></span>`;
        dom.portalFormsTable.appendChild(emptyRow);
        return;
    }

    forms.forEach((formRequest) => {
        const completed = formRequest.status === 'completed';
        const row = document.createElement('div');
        row.className = 'table-row portal-forms';
        row.innerHTML = `
            <span>${escapeHtml(formRequest.template_name || 'Customer form')}</span>
            <span>${completed ? 'Completed' : 'Pending'}</span>
            <span>${escapeHtml(formatDateWithYear(formRequest.sent_at))}</span>
            <span>${escapeHtml(formatDateWithYear(formRequest.completed_at) || '--')}</span>
            <div class="row-actions"><button class="btn ${completed ? 'btn-outline' : 'btn-primary'} btn-small" type="button" data-action="open-portal-form" data-id="${formRequest.id}">${completed ? 'View' : 'Complete'}</button></div>
        `;
        dom.portalFormsTable.appendChild(row);
    });
}

async function loadPortalForms() {
    if (!dom.portalFormsTable) return;
    try {
        const response = await api.get('/api/portal/forms');
        state.portalForms = response?.data?.data ?? [];
        renderPortalForms(state.portalForms);
    } catch (error) {
        state.portalForms = [];
        renderPortalForms([], getErrorMessage(error, 'Unable to load forms.'));
    }
}

function renderPortalFormFields(formRequest) {
    if (!dom.portalFormFields || !dom.portalFormPanel || !dom.portalCustomerForm) return;
    const completed = formRequest.status === 'completed';
    const questions = Array.isArray(formRequest.form_schema) ? formRequest.form_schema : [];
    const answers = formRequest.answers || {};

    dom.portalFormFields.innerHTML = questions.map((question) => {
        const key = String(question.key || '');
        const label = `${escapeHtml(question.label || key)}${question.required ? ' *' : ''}`;
        const value = answers[key] ?? '';
        const disabled = completed ? ' disabled' : '';
        const common = `data-form-answer-key="${escapeHtml(key)}"${question.required ? ' required' : ''}${disabled}`;

        if (question.type === 'textarea') {
            return `<label class="field"><span>${label}</span><textarea rows="5" ${common}>${escapeHtml(value)}</textarea></label>`;
        }
        if (question.type === 'select') {
            const options = (question.options || []).map((option) => `
                <option value="${escapeHtml(option)}"${String(value) === String(option) ? ' selected' : ''}>${escapeHtml(option)}</option>
            `).join('');
            return `<label class="field"><span>${label}</span><select ${common}><option value="">Select an option</option>${options}</select></label>`;
        }
        if (question.type === 'checkbox') {
            return `<label class="check-row"><input type="checkbox" ${common}${value ? ' checked' : ''}><span>${label}</span></label>`;
        }

        const inputType = ['number', 'date'].includes(question.type) ? question.type : 'text';
        const step = inputType === 'number' ? ' step="any"' : '';
        return `<label class="field"><span>${label}</span><input type="${inputType}" value="${escapeHtml(value)}"${step} ${common}></label>`;
    }).join('');

    state.currentPortalForm = formRequest;
    if (dom.portalFormTitle) dom.portalFormTitle.textContent = formRequest.template_name || 'Customer form';
    if (dom.portalFormSubtitle) {
        dom.portalFormSubtitle.textContent = completed
            ? `Completed ${formatDateWithYear(formRequest.completed_at)}`
            : 'Complete all required fields and submit once.';
    }
    if (dom.portalFormSubmit) dom.portalFormSubmit.hidden = completed;
    setFormStatus(dom.portalFormStatus, completed ? 'This form has been completed and is read-only.' : '');
    dom.portalFormPanel.hidden = false;
}

function closePortalFormModal() {
    state.currentPortalForm = null;
    if (dom.portalFormPanel) dom.portalFormPanel.hidden = true;
    if (dom.portalFormFields) dom.portalFormFields.innerHTML = '';
    setFormStatus(dom.portalFormStatus, '');
}

async function openPortalForm(formId) {
    if (!formId) return;
    try {
        const response = await api.get(`/api/portal/forms/${formId}`);
        const formRequest = response?.data?.data;
        if (formRequest) renderPortalFormFields(formRequest);
    } catch (error) {
        showToast(getErrorMessage(error, 'Unable to open form.'), true);
    }
}

async function handlePortalCustomerFormSubmit(event) {
    event.preventDefault();
    const formRequest = state.currentPortalForm;
    if (!formRequest || formRequest.status === 'completed' || !dom.portalFormFields) return;
    if (!window.confirm('Are you sure you are happy to submit?')) return;

    const answers = {};
    dom.portalFormFields.querySelectorAll('[data-form-answer-key]').forEach((field) => {
        const key = field.dataset.formAnswerKey;
        answers[key] = field.type === 'checkbox' ? field.checked : field.value;
    });

    if (dom.portalFormSubmit) dom.portalFormSubmit.disabled = true;
    setFormStatus(dom.portalFormStatus, 'Submitting form...');
    try {
        const response = await api.post(`/api/portal/forms/${formRequest.id}/submit`, { answers });
        const completedForm = response?.data?.data;
        if (completedForm) {
            const index = state.portalForms.findIndex((item) => item.id === completedForm.id);
            if (index >= 0) state.portalForms[index] = completedForm;
            renderPortalForms(state.portalForms);
            renderPortalFormFields(completedForm);
        }
        showToast('Form submitted');
    } catch (error) {
        setFormStatus(dom.portalFormStatus, getErrorMessage(error, 'Unable to submit form.'), true);
    } finally {
        if (dom.portalFormSubmit) dom.portalFormSubmit.disabled = false;
    }
}

function clearInvoiceLineItems() {
    if (dom.invoiceLineItems) {
        dom.invoiceLineItems.innerHTML = '';
    }
}

function getInvoiceCustomerId() {
    const raw = dom.invoiceCustomerSelect?.value || '';
    const id = Number(raw);
    return Number.isFinite(id) && id > 0 ? id : null;
}

function getInvoiceBillableCache(type) {
    return type === 'subscription'
        ? state.invoiceBillables.subscriptionsByCustomer
        : state.invoiceBillables.jobsByCustomer;
}

function clearInvoiceBillableCache(type = null) {
    if (!type || type === 'job') {
        state.invoiceBillables.jobsByCustomer = {};
    }
    if (!type || type === 'subscription') {
        state.invoiceBillables.subscriptionsByCustomer = {};
    }
}

async function loadInvoiceBillables(type, customerId) {
    if (!customerId || !['job', 'subscription'].includes(type)) {
        return [];
    }

    const cache = getInvoiceBillableCache(type);
    if (cache[customerId]) {
        return cache[customerId];
    }

    const endpoint = type === 'job' ? '/api/jobs' : '/api/subscriptions';
    const perPage = 100;
    let page = 1;
    let lastPage = 1;
    const items = [];

    do {
        const query = buildQuery({ customer_id: customerId, per_page: perPage, page });
        const response = await api.get(`${endpoint}${query}`);
        const pageItems = response?.data?.data ?? [];
        items.push(...pageItems);
        const meta = response?.data?.meta || {};
        lastPage = meta.last_page ?? page;
        page += 1;
    } while (page <= lastPage);

    cache[customerId] = items;
    return items;
}

function applySelectedInvoiceBillableDetails(row, billableType, billables) {
    const descriptionInput = row.querySelector('input[name="description"]');
    const unitPriceInput = row.querySelector('input[name="unit_price"]');
    const billableIdInput = row.querySelector('select[name="billable_id"]');
    if (!descriptionInput || !unitPriceInput || !billableIdInput) return;

    const selectedId = Number(billableIdInput.value);
    const selectedBillable = billables.find((item) => Number(item.id) === selectedId);

    descriptionInput.readOnly = billableType === 'job';

    if (!selectedBillable) {
        return;
    }

    if (billableType === 'job') {
        descriptionInput.value = String(selectedBillable.description || '');
        unitPriceInput.value = normalizeQuantityDisplay(selectedBillable.cost || 0);
        return;
    }

    if (billableType === 'subscription') {
        if (!descriptionInput.value.trim()) {
            descriptionInput.value = String(selectedBillable.description || '');
        }
        if (!String(unitPriceInput.value || '').trim()) {
            unitPriceInput.value = normalizeQuantityDisplay(selectedBillable.monthly_cost || 0);
        }
    }
}

async function syncInvoiceLineItemBillableState(row, preferredBillableId = null) {
    if (!row) return;

    const descriptionInput = row.querySelector('input[name="description"]');
    const billableTypeInput = row.querySelector('select[name="billable_type"]');
    const billableIdInput = row.querySelector('select[name="billable_id"]');

    if (!descriptionInput || !billableTypeInput || !billableIdInput) {
        return;
    }

    const billableType = billableTypeInput.value;
    const currentId = String(preferredBillableId ?? billableIdInput.value ?? '');

    billableIdInput.innerHTML = '';

    if (billableType !== 'job' && billableType !== 'subscription') {
        const option = document.createElement('option');
        option.value = '';
        option.textContent = 'Manual line item';
        billableIdInput.appendChild(option);
        billableIdInput.disabled = true;
        descriptionInput.readOnly = false;
        return;
    }

    const customerId = getInvoiceCustomerId();
    if (!customerId) {
        const option = document.createElement('option');
        option.value = '';
        option.textContent = 'Select customer first';
        billableIdInput.appendChild(option);
        billableIdInput.disabled = true;
        descriptionInput.readOnly = billableType === 'job';
        return;
    }

    const loadingOption = document.createElement('option');
    loadingOption.value = '';
    loadingOption.textContent = billableType === 'job' ? 'Loading jobs...' : 'Loading subscriptions...';
    billableIdInput.appendChild(loadingOption);
    billableIdInput.disabled = true;

    try {
        const billables = await loadInvoiceBillables(billableType, customerId);
        billableIdInput.innerHTML = '';

        const placeholderOption = document.createElement('option');
        placeholderOption.value = '';
        placeholderOption.textContent = billableType === 'job' ? 'Select job' : 'Select subscription';
        billableIdInput.appendChild(placeholderOption);

        billables.forEach((billable) => {
            const option = document.createElement('option');
            option.value = String(billable.id);
            const amount = billableType === 'job'
                ? Number(billable.cost || 0)
                : Number(billable.monthly_cost || 0);
            option.textContent = `#${billable.id} - ${truncate(billable.description, 46)} (${formatCurrency(amount)})`;
            billableIdInput.appendChild(option);
        });

        if (currentId && billables.some((billable) => String(billable.id) === currentId)) {
            billableIdInput.value = currentId;
        } else {
            billableIdInput.value = '';
        }

        billableIdInput.disabled = false;
        applySelectedInvoiceBillableDetails(row, billableType, billables);
    } catch (error) {
        billableIdInput.innerHTML = '';
        const option = document.createElement('option');
        option.value = '';
        option.textContent = billableType === 'job' ? 'Unable to load jobs' : 'Unable to load subscriptions';
        billableIdInput.appendChild(option);
        billableIdInput.disabled = true;
        descriptionInput.readOnly = billableType === 'job';
    }
}

function refreshInvoiceLineItemBillables() {
    if (!dom.invoiceLineItems) return;
    const rows = Array.from(dom.invoiceLineItems.querySelectorAll('.line-item'));
    rows.forEach((row) => {
        const billableIdInput = row.querySelector('select[name="billable_id"]');
        syncInvoiceLineItemBillableState(row, billableIdInput?.value ?? '');
    });
}

function addInvoiceLineItem(item = {}) {
    const template = document.getElementById('invoice-line-item-template');
    if (!template || !dom.invoiceLineItems) return;
    const clone = template.content.cloneNode(true);
    const row = clone.querySelector('.line-item');
    if (!row) return;

    row.querySelector('input[name="description"]').value = item.description || '';
    row.querySelector('input[name="quantity"]').value = normalizeQuantityDisplay(item.quantity || 1);
    row.querySelector('input[name="unit_price"]').value = item.unit_price || '';
    const billableTypeInput = row.querySelector('select[name="billable_type"]');
    const billableIdInput = row.querySelector('select[name="billable_id"]');
    billableTypeInput.value = item.billable_type || '';
    if (item.billable_id) {
        billableIdInput.value = String(item.billable_id);
    }
    syncInvoiceLineItemBillableState(row, item.billable_id || '');

    billableTypeInput.addEventListener('change', () => {
        syncInvoiceLineItemBillableState(row, '');
    });

    billableIdInput.addEventListener('change', () => {
        const customerId = getInvoiceCustomerId();
        const billableType = billableTypeInput.value;
        if (!customerId || !['job', 'subscription'].includes(billableType)) return;
        const cache = getInvoiceBillableCache(billableType);
        const billables = cache[customerId] || [];
        applySelectedInvoiceBillableDetails(row, billableType, billables);
    });

    row.addEventListener('click', (event) => {
        const button = event.target.closest('[data-action="remove-line-item"]');
        if (!button) return;
        row.remove();
    });

    dom.invoiceLineItems.appendChild(clone);
}

function normalizeQuantityDisplay(value) {
    const quantity = Number(value);
    if (Number.isNaN(quantity)) return '';

    if (Math.abs(quantity - Math.round(quantity)) < 0.00001) {
        return String(Math.round(quantity));
    }

    return quantity.toFixed(2).replace(/\.?0+$/, '');
}

function mapBillableType(type) {
    if (!type) return '';
    if (type.toLowerCase().includes('job')) return 'job';
    if (type.toLowerCase().includes('subscription')) return 'subscription';
    return '';
}

function collectInvoiceLineItems() {
    if (!dom.invoiceLineItems) return [];
    const rows = Array.from(dom.invoiceLineItems.querySelectorAll('.line-item'));
    const items = [];

    for (const row of rows) {
        const description = row.querySelector('input[name="description"]').value.trim();
        const quantity = Number(row.querySelector('input[name="quantity"]').value);
        const unitPrice = Number(row.querySelector('input[name="unit_price"]').value);
        const billableType = row.querySelector('select[name="billable_type"]').value;
        const billableIdRaw = row.querySelector('select[name="billable_id"]').value;
        const billableId = billableType ? (billableIdRaw ? Number(billableIdRaw) : null) : null;

        if (!description) {
            continue;
        }
        const scaledQuantity = quantity * 2;
        const isHalfStepQuantity = Math.abs(scaledQuantity - Math.round(scaledQuantity)) < 0.00001;
        if (!quantity || quantity < 0.5 || Number.isNaN(quantity) || !isHalfStepQuantity) {
            throw new Error('Line item quantity must be a whole number or end in .5.');
        }
        if (Number.isNaN(unitPrice) || unitPrice < 0) {
            throw new Error('Line item unit price is invalid.');
        }
        if (billableType && (!billableId || Number.isNaN(billableId) || billableId < 1)) {
            throw new Error('Select a valid Billable ID when using Job or Subscription.');
        }

        items.push({
            description,
            quantity,
            unit_price: unitPrice,
            billable_type: billableType || null,
            billable_id: billableId || null,
        });
    }

    return items;
}

async function loadInvoices(append = false) {
    if (!dom.invoicesTable) return;
    setFormStatus(dom.invoiceFormStatus, '');
    updateInvoicePaidControls();
    setLoadMoreLoading('invoices', true);
    if (!append) {
        resetPagination('invoices');
        resetTable(dom.invoicesTable);
        const loadingRow = document.createElement('div');
        loadingRow.className = 'table-row table-empty invoices';
        loadingRow.innerHTML = '<span>Loading invoices...</span><span></span><span></span><span></span><span></span><span></span>';
        dom.invoicesTable.appendChild(loadingRow);
    }

    try {
        const page = append ? state.pagination.invoices.page + 1 : 1;
        const query = buildQuery({
            per_page: 20,
            page,
            status: state.filters.invoices.status,
            customer_id: state.filters.invoices.customer,
            payment_view: isViewingPaidInvoices() ? 'paid' : 'current',
        });
        const response = await api.get(`/api/invoices${query}`);
        const items = response?.data?.data ?? [];
        state.invoices = append ? [...state.invoices, ...items] : items;
        updatePagination('invoices', response, append);
        renderInvoices();
    } catch (error) {
        resetTable(dom.invoicesTable);
        const emptyRow = document.createElement('div');
        emptyRow.className = 'table-row table-empty invoices';
        emptyRow.innerHTML = '<span>Unable to load invoices.</span><span></span><span></span><span></span><span></span><span></span>';
        dom.invoicesTable.appendChild(emptyRow);
    } finally {
        setLoadMoreLoading('invoices', false);
    }
}

function renderInvoices() {
    if (!dom.invoicesTable) return;
    resetTable(dom.invoicesTable);

    if (!state.invoices.length) {
        const emptyRow = document.createElement('div');
        emptyRow.className = 'table-row table-empty invoices';
        emptyRow.innerHTML = `<span>${isViewingPaidInvoices() ? 'No paid invoices yet.' : 'No current invoices yet.'}</span><span></span><span></span><span></span><span></span><span></span>`;
        dom.invoicesTable.appendChild(emptyRow);
        return;
    }

    state.invoices.forEach((invoice) => {
        const row = document.createElement('div');
        row.className = 'table-row invoices';
        const isPaid = invoice.status === 'paid';
        const displayStatus = invoice.effective_status || invoice.status || 'draft';
        const nextStatus = isPaid ? 'unpaid' : 'paid';
        const paymentActionLabel = isPaid ? 'Mark unpaid' : 'Mark paid';
        const paymentLinkActions = invoice.payment_link ? `
                <a class="btn btn-outline btn-small" href="${escapeHtml(invoice.payment_link)}" target="_blank" rel="noopener noreferrer">Open payment link</a>
                <button class="btn btn-outline btn-small" data-action="copy-payment-link" data-id="${invoice.id}">Copy payment link</button>` : '';
        row.innerHTML = `
            <span>#${escapeHtml(invoice.invoice_number)}${invoice.payment_link ? `<small class="invoice-payment-url" title="${escapeHtml(invoice.payment_link)}">${escapeHtml(invoice.payment_link)}</small>` : ''}</span>
            <span>${escapeHtml(invoice.customer?.name || getCustomerName(invoice.customer_id))}</span>
            <span>${formatCurrency(Number(invoice.total))}</span>
            <span>${escapeHtml(displayStatus)}${isPaid && invoice.paid_at ? `<small class="invoice-paid-at">Paid ${escapeHtml(formatDateTime(invoice.paid_at))}</small>` : ''}</span>
            <span>${formatDate(invoice.due_date)}</span>
            <div class="row-actions">
                <button class="btn btn-outline btn-small" data-action="toggle-payment" data-id="${invoice.id}" data-next-status="${nextStatus}">${paymentActionLabel}</button>
                <button class="btn btn-outline btn-small" data-action="edit" data-id="${invoice.id}">Edit</button>
                <button class="btn btn-outline btn-small" data-action="send" data-id="${invoice.id}">Send</button>
                <button class="btn btn-outline btn-small" data-action="download" data-id="${invoice.id}">Download</button>
                ${paymentLinkActions}
                <button class="btn btn-outline btn-small" data-action="delete" data-id="${invoice.id}">Delete</button>
            </div>
        `;
        dom.invoicesTable.appendChild(row);
    });
}

function resetInvoiceForm() {
    if (!dom.invoiceForm) return;
    dom.invoiceForm.reset();
    dom.invoiceForm.querySelector('input[name="id"]').value = '';
    state.editing.invoice = null;
    if (dom.invoiceFormTitle) dom.invoiceFormTitle.textContent = 'New invoice';
    clearInvoiceLineItems();
    addInvoiceLineItem();
    setFormStatus(dom.invoiceFormStatus, '');
}

async function handleInvoiceSubmit(event) {
    event.preventDefault();
    if (!dom.invoiceForm) return;

    const formData = new FormData(dom.invoiceForm);
    let lineItems;
    try {
        lineItems = collectInvoiceLineItems();
    } catch (error) {
        setFormStatus(dom.invoiceFormStatus, error.message, true);
        return;
    }

    if (!lineItems.length) {
        setFormStatus(dom.invoiceFormStatus, 'Add at least one line item.', true);
        return;
    }

    const customerId = Number(formData.get('customer_id'));
    if (!customerId || Number.isNaN(customerId)) {
        setFormStatus(dom.invoiceFormStatus, 'Select a customer.', true);
        return;
    }

    const payload = {
        customer_id: customerId,
        issue_date: formData.get('issue_date'),
        due_date: formData.get('due_date'),
        tax_amount: formData.get('tax_amount') ? Number(formData.get('tax_amount')) : 0,
        status: formData.get('status') || 'draft',
        payment_link: String(formData.get('payment_link') || '').trim() || null,
        line_items: lineItems,
    };

    try {
        if (state.editing.invoice) {
            await api.put(`/api/invoices/${state.editing.invoice}`, payload);
            setFormStatus(dom.invoiceFormStatus, 'Invoice updated.');
        } else {
            await api.post('/api/invoices', payload);
            setFormStatus(dom.invoiceFormStatus, 'Invoice created.');
        }
        await loadInvoices();
        resetInvoiceForm();
    } catch (error) {
        setFormStatus(dom.invoiceFormStatus, getErrorMessage(error, 'Unable to save invoice.'), true);
    }
}

async function downloadInvoice(id, filename, portal = false) {
    try {
        const url = portal ? `/api/portal/invoices/${id}/download` : `/api/invoices/${id}/download`;
        const response = await api.get(url, { responseType: 'blob' });
        const blobUrl = window.URL.createObjectURL(new Blob([response.data]));
        const link = document.createElement('a');
        link.href = blobUrl;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.URL.revokeObjectURL(blobUrl);
    } catch (error) {
        setFormStatus(dom.invoiceFormStatus, 'Unable to download invoice.', true);
    }
}

async function handleInvoiceAction(event) {
    const actionButton = event.target.closest('[data-action]');
    if (!actionButton) return;
    const id = Number(actionButton.dataset.id);
    const action = actionButton.dataset.action;
    const invoice = state.invoices.find((item) => item.id === id);

    if (action === 'edit' && invoice) {
        state.editing.invoice = id;
        if (dom.invoiceFormTitle) dom.invoiceFormTitle.textContent = `Edit ${invoice.invoice_number}`;
        dom.invoiceForm.querySelector('input[name="id"]').value = invoice.id;
        dom.invoiceForm.querySelector('select[name="customer_id"]').value = invoice.customer_id;
        dom.invoiceForm.querySelector('input[name="issue_date"]').value = invoice.issue_date || '';
        dom.invoiceForm.querySelector('input[name="due_date"]').value = invoice.due_date || '';
        dom.invoiceForm.querySelector('input[name="tax_amount"]').value = invoice.tax_amount || 0;
        dom.invoiceForm.querySelector('select[name="status"]').value = invoice.status || 'draft';
        dom.invoiceForm.querySelector('input[name="payment_link"]').value = invoice.payment_link || '';
        clearInvoiceLineItems();
        (invoice.line_items || []).forEach((item) => {
            addInvoiceLineItem({
                description: item.description,
                quantity: item.quantity,
                unit_price: item.unit_price,
                billable_type: mapBillableType(item.billable_type),
                billable_id: item.billable_id,
            });
        });
        if (!(invoice.line_items || []).length) {
            addInvoiceLineItem();
        }
        setFormStatus(dom.invoiceFormStatus, 'Editing invoice.');
    }

    if (action === 'send' && id) {
        try {
            await api.post(`/api/invoices/${id}/send`);
            showToast('Invoice successfully sent');
            await loadInvoices();
        } catch (error) {
            showToast('Unable to send invoice', true);
            setFormStatus(dom.invoiceFormStatus, getErrorMessage(error, 'Unable to send invoice.'), true);
        }
    }

    if (action === 'toggle-payment' && id) {
        const nextStatus = actionButton.dataset.nextStatus;

        if (nextStatus !== 'paid' && nextStatus !== 'unpaid') {
            return;
        }

        actionButton.disabled = true;

        try {
            const payload = { payment_status: nextStatus };

            try {
                await api.patch(`/api/invoices/${id}/payment`, payload);
            } catch (error) {
                const statusCode = Number(error?.response?.status || 0);

                // Fallback for shared-host setups that do not pass PATCH requests cleanly.
                if (statusCode !== 404 && statusCode !== 405) {
                    throw error;
                }

                await api.post(`/api/invoices/${id}/payment`, payload);
            }

            showToast(nextStatus === 'paid' ? 'Invoice marked paid' : 'Invoice marked unpaid');
            await loadInvoices();
        } catch (error) {
            showToast('Unable to update invoice status', true);
            setFormStatus(dom.invoiceFormStatus, getErrorMessage(error, 'Unable to update invoice status.'), true);
        } finally {
            actionButton.disabled = false;
        }
    }

    if (action === 'download' && invoice) {
        await downloadInvoice(id, `Invoice-${invoice.invoice_number}.pdf`);
    }

    if (action === 'copy-payment-link' && invoice?.payment_link) {
        try {
            await navigator.clipboard.writeText(invoice.payment_link);
            showToast('Payment link copied');
        } catch {
            showToast('Unable to copy payment link', true);
        }
    }

    if (action === 'delete' && id) {
        if (!window.confirm('Delete this invoice?')) return;
        try {
            await api.delete(`/api/invoices/${id}`);
            await loadInvoices();
        } catch (error) {
            setFormStatus(dom.invoiceFormStatus, 'Unable to delete invoice.', true);
        }
    }
}

function initializeInvoiceForm() {
    clearInvoiceLineItems();
    addInvoiceLineItem();
}

function handlePortalDownloadLatest() {
    if (!state.portalInvoices.length) return;
    const latest = state.portalInvoices[0];
    downloadInvoice(latest.id, `Invoice-${latest.invoice_number}.pdf`, true);
}

async function handlePortalInvoiceAction(event) {
    const actionButton = event.target.closest('[data-action]');
    if (!actionButton) return;

    const invoiceId = Number(actionButton.dataset.id);
    const action = actionButton.dataset.action;
    const nextStatus = actionButton.dataset.nextStatus;
    const invoice = state.portalInvoices.find((item) => item.id === invoiceId);

    if (!invoiceId || !action) {
        return;
    }

    if (action === 'portal-download-invoice' && invoice) {
        await downloadInvoice(invoice.id, `Invoice-${invoice.invoice_number}.pdf`, true);
        return;
    }

    if (action !== 'portal-toggle-payment') {
        return;
    }

    if (nextStatus !== 'paid' && nextStatus !== 'unpaid') {
        return;
    }

    actionButton.disabled = true;

    try {
        const payload = { payment_status: nextStatus };

        try {
            await api.patch(`/api/portal/invoices/${invoiceId}/payment`, payload);
        } catch (error) {
            const statusCode = Number(error?.response?.status || 0);

            // Fallback for shared-host setups that do not pass PATCH requests cleanly.
            if (statusCode !== 404 && statusCode !== 405) {
                throw error;
            }

            await api.post(`/api/portal/invoices/${invoiceId}/payment`, payload);
        }

        showToast(nextStatus === 'paid' ? 'Invoice marked paid' : 'Invoice marked unpaid');
        await loadPortalInvoices();
    } catch (error) {
        showToast('Unable to update invoice status', true);
    } finally {
        actionButton.disabled = false;
    }
}

function initializeNavigation() {
    const adminOnlyViews = ['monthly-finance', 'proposal-form-edit', 'customer-form-edit', 'staff-tracking', 'email-marketing', 'email-list-detail', 'email-campaign'];
    const staffOnlyViews = ['tasks', 'monthly-tasks'];

    dom.navItems.forEach((item) => {
        item.addEventListener('click', (event) => {
            event.preventDefault();
            if (state.role === 'customer' && !['portal', 'portal-websites', 'portal-website-detail', 'portal-proposals', 'portal-forms', 'portal-support', 'portal-admin'].includes(item.dataset.view)) return;
            if (adminOnlyViews.includes(item.dataset.view) && state.role !== 'admin') return;
            if (item.dataset.view === 'monthly-tasks' && state.role !== 'staff') return;
            setActiveView(item.dataset.view);
            setNavOpen(false);
        });
    });

    dom.quickLinks.forEach((button) => {
        button.addEventListener('click', () => {
            if (button.dataset.goView) {
                if (button.dataset.goView === 'admin' && state.role === 'customer') {
                    return;
                }
                if (adminOnlyViews.includes(button.dataset.goView) && state.role !== 'admin') {
                    return;
                }
                if (button.dataset.goView === 'monthly-tasks' && state.role !== 'staff') {
                    return;
                }
                if (state.role === 'customer' && !['portal', 'portal-websites', 'portal-website-detail', 'portal-proposals', 'portal-forms', 'portal-support', 'portal-admin'].includes(button.dataset.goView)) {
                    return;
                }
                setActiveView(button.dataset.goView);
            }
        });
    });
}

if (dom.themeToggles.length) {
    dom.themeToggles.forEach((button) => {
        button.addEventListener('click', () => {
            const current = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
            const next = current === 'dark' ? 'light' : 'dark';
            saveTheme(next);
        });
    });
}

if (dom.loginForm) {
    dom.loginForm.addEventListener('submit', handleLogin);
}

if (dom.forgotPasswordLink) {
    dom.forgotPasswordLink.addEventListener('click', () => setAuthMode('forgot'));
}

if (dom.forgotPasswordBack) {
    dom.forgotPasswordBack.addEventListener('click', () => setAuthMode('login'));
}

if (dom.forgotPasswordForm) {
    dom.forgotPasswordForm.addEventListener('submit', handleForgotPassword);
}

if (dom.resetPasswordBack) {
    dom.resetPasswordBack.addEventListener('click', () => {
        window.history.replaceState({}, document.title, window.location.pathname);
        setAuthMode('login');
    });
}

if (dom.resetPasswordForm) {
    dom.resetPasswordForm.addEventListener('submit', handleResetPassword);
}

if (dom.logoutButton) {
    dom.logoutButton.addEventListener('click', handleLogout);
}

if (dom.logoutButtonMobile) {
    dom.logoutButtonMobile.addEventListener('click', handleLogout);
}

if (dom.mobileMenuToggle) {
    dom.mobileMenuToggle.addEventListener('click', toggleNav);
}

window.addEventListener('resize', () => {
    if (window.innerWidth > 964) {
        setNavOpen(false);
    }
});

if (dom.logoUploadForm) {
    dom.logoUploadForm.addEventListener('submit', handleLogoUpload);
}

if (dom.organisationSettingsForm) {
    dom.organisationSettingsForm.addEventListener('submit', handleOrganisationSettingsSubmit);
    ['input', 'change'].forEach((type) => {
        document.addEventListener(type, (event) => {
            if (event.target?.form === dom.organisationSettingsForm) handleOrganisationSettingsInput(event);
        });
    });
    document.querySelectorAll('[data-preset-primary]').forEach((button) => {
        button.addEventListener('click', () => applyColourPreset(button));
    });
}

const sidebarCollapsedKey = 'sidebar_collapsed';
const sidebarCollapseToggle = document.getElementById('sidebar-collapse-toggle');

function setSidebarCollapsed(collapsed) {
    document.body.dataset.rail = collapsed ? 'collapsed' : 'expanded';
    sidebarCollapseToggle?.setAttribute('aria-pressed', collapsed ? 'true' : 'false');
    sidebarCollapseToggle?.setAttribute('aria-label', collapsed ? 'Expand sidebar' : 'Collapse sidebar');
    sidebarCollapseToggle?.setAttribute('title', collapsed ? 'Expand sidebar' : 'Collapse sidebar');
}

try {
    setSidebarCollapsed(localStorage.getItem(sidebarCollapsedKey) === '1');
} catch (error) {
    setSidebarCollapsed(false);
}

sidebarCollapseToggle?.addEventListener('click', () => {
    const collapsed = document.body.dataset.rail !== 'collapsed';
    setSidebarCollapsed(collapsed);
    try {
        localStorage.setItem(sidebarCollapsedKey, collapsed ? '1' : '0');
    } catch (error) {
        // Collapse state is a convenience only.
    }
});

const settingsNavLinks = [...document.querySelectorAll('.settings-nav-link')];

function setActiveSettingsLink(id) {
    settingsNavLinks.forEach((link) => link.classList.toggle('active', link.dataset.settingsTarget === id));
}

settingsNavLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
        event.preventDefault();
        const target = document.getElementById(link.dataset.settingsTarget);
        if (!target) return;
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setActiveSettingsLink(link.dataset.settingsTarget);
    });
});

if ('IntersectionObserver' in window && settingsNavLinks.length) {
    const settingsObserver = new IntersectionObserver((entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActiveSettingsLink(visible[0].target.id);
    }, { rootMargin: '-15% 0px -70% 0px' });
    document.querySelectorAll('.settings-section[id]').forEach((section) => settingsObserver.observe(section));
}

if (dom.smtp2goSettingsForm) {
    dom.smtp2goSettingsForm.addEventListener('submit', handleSmtp2goSettingsSubmit);
}

if (dom.invoiceSettingsForm) {
    dom.invoiceSettingsForm.addEventListener('submit', handleInvoiceSettingsSubmit);
}

if (dom.proposalFormsSettingsForm) {
    dom.proposalFormsSettingsForm.addEventListener('submit', handleProposalFormsSettingsSubmit);
}

if (dom.customerFormsSettingsForm) {
    dom.customerFormsSettingsForm.addEventListener('submit', handleCustomerFormsSettingsSubmit);
}

if (dom.customerFormsAddType) {
    dom.customerFormsAddType.addEventListener('click', () => {
        const nextIndex = (state.customerFormSettings.types || []).length;
        state.customerFormSettings.types = [
            ...(state.customerFormSettings.types || []),
            { label: 'New customer form', slug: '', questions: [] },
        ];
        state.editing.customerFormTypeIndex = nextIndex;
        setActiveView('customer-form-edit');
    });
}

if (dom.customerFormsEditor) {
    dom.customerFormsEditor.addEventListener('click', (event) => {
        const button = event.target.closest('[data-action="edit-customer-form-type"]');
        if (!button) return;
        const typeIndex = Number(button.dataset.typeIndex);
        if (Number.isNaN(typeIndex)) return;
        state.editing.customerFormTypeIndex = typeIndex;
        setActiveView('customer-form-edit');
    });
}

if (dom.customerFormEditBack) {
    dom.customerFormEditBack.addEventListener('click', () => {
        state.editing.customerFormTypeIndex = null;
        setActiveView('admin');
    });
}

if (dom.customerFormEditAddQuestion) {
    dom.customerFormEditAddQuestion.addEventListener('click', () => {
        state.customerFormSettings = collectCustomerFormsEditorPayload();
        const typeIndex = Number(state.editing.customerFormTypeIndex);
        if (Number.isNaN(typeIndex) || !state.customerFormSettings.types[typeIndex]) return;
        state.customerFormSettings.types[typeIndex].questions = [
            ...(state.customerFormSettings.types[typeIndex].questions || []),
            { label: 'New question', type: 'text', required: false, options: [] },
        ];
        renderCustomerFormEdit();
    });
}

if (dom.customerFormEditDelete) {
    dom.customerFormEditDelete.addEventListener('click', async () => {
        const typeIndex = Number(state.editing.customerFormTypeIndex);
        if (Number.isNaN(typeIndex) || !state.customerFormSettings.types[typeIndex]) return;
        if (!window.confirm('Delete this customer form?')) return;
        state.customerFormSettings.types.splice(typeIndex, 1);
        try {
            const response = await api.put('/api/admin/customer-forms', { types: state.customerFormSettings.types });
            state.customerFormSettings = response?.data?.data ?? { types: [] };
            state.editing.customerFormTypeIndex = null;
            renderCustomerFormsEditor();
            showToast('Customer form deleted');
            setActiveView('admin');
        } catch (error) {
            setFormStatus(dom.customerFormEditStatus, getErrorMessage(error, 'Unable to delete customer form.'), true);
        }
    });
}

if (dom.customerFormEditEditor) {
    dom.customerFormEditEditor.addEventListener('click', (event) => {
        const button = event.target.closest('[data-action="remove-customer-form-question"]');
        if (!button) return;
        state.customerFormSettings = collectCustomerFormsEditorPayload();
        const typeIndex = Number(state.editing.customerFormTypeIndex);
        const questionIndex = Number(button.closest('[data-question-index]')?.dataset.questionIndex);
        if (Number.isNaN(typeIndex) || Number.isNaN(questionIndex)) return;
        state.customerFormSettings.types[typeIndex].questions.splice(questionIndex, 1);
        renderCustomerFormEdit();
    });
}

if (dom.proposalFormsAddType) {
    dom.proposalFormsAddType.addEventListener('click', () => {
        const nextIndex = (state.proposalFormSettings.types || []).length;
        state.proposalFormSettings.types = [
            ...(state.proposalFormSettings.types || []),
            { label: 'New proposal type', slug: '', questions: [] },
        ];
        state.editing.proposalFormTypeIndex = nextIndex;
        setActiveView('proposal-form-edit');
    });
}

if (dom.proposalFormsEditor) {
    dom.proposalFormsEditor.addEventListener('click', (event) => {
        const button = event.target.closest('[data-action]');
        if (!button) return;

        if (button.dataset.action === 'edit-proposal-form-type') {
            const typeIndex = Number(button.dataset.typeIndex);
            if (Number.isNaN(typeIndex)) return;

            state.editing.proposalFormTypeIndex = typeIndex;
            setActiveView('proposal-form-edit');
        }
    });
}

if (dom.proposalFormEditBack) {
    dom.proposalFormEditBack.addEventListener('click', () => {
        state.editing.proposalFormTypeIndex = null;
        setActiveView('admin');
    });
}

if (dom.proposalFormEditAddQuestion) {
    dom.proposalFormEditAddQuestion.addEventListener('click', () => {
        state.proposalFormSettings = collectProposalFormsEditorPayload();
        const typeIndex = Number(state.editing.proposalFormTypeIndex);
        if (Number.isNaN(typeIndex) || !state.proposalFormSettings.types[typeIndex]) return;

        state.proposalFormSettings.types[typeIndex].questions = [
            ...(state.proposalFormSettings.types[typeIndex].questions || []),
            { label: 'New question', type: 'text', required: false, options: [] },
        ];
        renderProposalFormEdit();
    });
}

if (dom.proposalFormEditDelete) {
    dom.proposalFormEditDelete.addEventListener('click', async () => {
        const typeIndex = Number(state.editing.proposalFormTypeIndex);
        if (Number.isNaN(typeIndex) || !state.proposalFormSettings.types[typeIndex]) return;
        if (!window.confirm('Delete this proposal form?')) return;

        state.proposalFormSettings.types.splice(typeIndex, 1);

        try {
            const response = await api.put('/api/admin/proposal-forms', {
                types: state.proposalFormSettings.types,
            });
            state.proposalFormSettings = response?.data?.data ?? { types: [] };
            state.editing.proposalFormTypeIndex = null;
            renderProposalTypeOptions();
            renderProposalFormsEditor();
            showToast('Proposal form deleted');
            setActiveView('admin');
        } catch (error) {
            setFormStatus(dom.proposalFormEditStatus, getErrorMessage(error, 'Unable to delete proposal form.'), true);
        }
    });
}

if (dom.proposalFormEditEditor) {
    dom.proposalFormEditEditor.addEventListener('click', (event) => {
        const button = event.target.closest('[data-action]');
        if (!button || button.dataset.action !== 'remove-proposal-question') return;

        state.proposalFormSettings = collectProposalFormsEditorPayload();
        const typeIndex = Number(state.editing.proposalFormTypeIndex);
        const questionRow = button.closest('[data-question-index]');
        const questionIndex = Number(questionRow?.dataset.questionIndex);
        if (Number.isNaN(typeIndex) || Number.isNaN(questionIndex)) return;

        state.proposalFormSettings.types[typeIndex].questions.splice(questionIndex, 1);
        renderProposalFormEdit();
    });
}

if (dom.profileForm) {
    dom.profileForm.addEventListener('submit', handleProfileSubmit);
}

if (dom.portalProfileForm) {
    dom.portalProfileForm.addEventListener('submit', handlePortalProfileSubmit);
}

if (dom.passwordForm) {
    dom.passwordForm.addEventListener('submit', handlePasswordSubmit);
}

if (dom.portalPasswordForm) {
    dom.portalPasswordForm.addEventListener('submit', handlePortalPasswordSubmit);
}

if (dom.portalSupportForm) {
    dom.portalSupportForm.addEventListener('submit', handlePortalSupportSubmit);
}

if (dom.staffUserForm) {
    dom.staffUserForm.addEventListener('submit', handleStaffUserSubmit);
}

if (dom.staffUsersRefresh) {
    dom.staffUsersRefresh.addEventListener('click', loadStaffUsers);
}

if (dom.staffUsersTable) {
    dom.staffUsersTable.addEventListener('click', handleStaffUserAction);
}

if (dom.staffUserDetailClose) {
    dom.staffUserDetailClose.addEventListener('click', closeStaffUserDetail);
}

if (dom.staffUserDetailModal) {
    dom.staffUserDetailModal.addEventListener('click', (event) => {
        if (event.target === dom.staffUserDetailModal) closeStaffUserDetail();
    });
}

if (dom.customerForm) {
    dom.customerForm.addEventListener('submit', handleCustomerSubmit);
}

if (dom.customerFormCancel) {
    dom.customerFormCancel.addEventListener('click', resetCustomerForm);
}

if (dom.customersTable) {
    dom.customersTable.addEventListener('click', handleCustomerAction);
}

if (dom.customersRefresh) {
    dom.customersRefresh.addEventListener('click', loadCustomers);
}

if (dom.customersArchivedToggle) {
    dom.customersArchivedToggle.addEventListener('click', () => {
        setCustomersArchivedMode(!isViewingArchivedCustomers());
    });
}

if (dom.customersLoadMore) {
    dom.customersLoadMore.addEventListener('click', () => loadCustomers(true));
}

if (dom.customersSearch) {
    const debouncedSearch = debounce(() => {
        state.filters.customers.search = dom.customersSearch.value.trim();
        loadCustomers();
    }, 300);
    dom.customersSearch.addEventListener('input', debouncedSearch);
}

if (dom.customersClear) {
    dom.customersClear.addEventListener('click', () => {
        if (dom.customersSearch) dom.customersSearch.value = '';
        state.filters.customers.search = '';
        state.filters.customers.archived = false;
        updateCustomerArchiveControls();
        loadCustomers();
    });
}

if (dom.customerWebsiteForm) {
    dom.customerWebsiteForm.addEventListener('submit', handleCustomerWebsiteSubmit);
}

if (dom.customerWebsiteCancel) {
    dom.customerWebsiteCancel.addEventListener('click', () => {
        resetCustomerWebsiteForm();
        setCustomerWebsiteMode('choice');
    });
}

if (dom.customerWebsiteAdd) dom.customerWebsiteAdd.addEventListener('click', () => openCustomerWebsiteModal({ chooseCustomer: false }));
if (dom.customerWebsiteCustomerContinue) dom.customerWebsiteCustomerContinue.addEventListener('click', () => {
    const customerId = Number(dom.customerWebsiteCustomerSelect?.value || 0);
    const customers = state.customerOptions.length ? state.customerOptions : state.customers;
    const customer = customers.find((item) => Number(item.id) === customerId);
    if (!customer) {
        setFormStatus(dom.customerWebsiteCustomerStatus, 'Select a customer to continue.', true);
        return;
    }
    applyCustomerWebsiteTarget(customer);
    setCustomerWebsiteMode('choice');
});
if (dom.customerWebsiteModalClose) dom.customerWebsiteModalClose.addEventListener('click', closeCustomerWebsiteModal);
if (dom.customerWebsiteModal) dom.customerWebsiteModal.addEventListener('click', (event) => {
    if (event.target === dom.customerWebsiteModal) closeCustomerWebsiteModal();
});
if (dom.customerWebsiteChoice) dom.customerWebsiteChoice.addEventListener('click', async (event) => {
    const button = event.target.closest('[data-customer-website-mode]');
    if (!button) return;
    const mode = button.dataset.customerWebsiteMode;
    setCustomerWebsiteMode(mode);
    if (mode === 'create') populateCustomerKrystalPackages();
    if (mode === 'connect') await scanCustomerKrystalWebsites();
});
document.querySelectorAll('[data-customer-website-back]').forEach((button) => button.addEventListener('click', () => setCustomerWebsiteMode('choice')));
if (dom.customerWebsiteKrystalForm) dom.customerWebsiteKrystalForm.addEventListener('submit', handleCustomerKrystalCreate);
if (dom.customerWebsiteKrystalForm) dom.customerWebsiteKrystalForm.addEventListener('click', async (event) => {
    const next = event.target.closest('[data-provision-next]');
    const back = event.target.closest('[data-provision-back]');
    const check = event.target.closest('[data-provision-check]');
    const finish = event.target.closest('[data-provision-finish]');
    const reveal = event.target.closest('[data-reveal-website-credential]');
    const resetLogin = event.target.closest('[data-reset-wordpress-login]');
    if (reveal) {
        reveal.disabled = true;
        try { await revealWebsiteCredential(reveal.dataset.revealWebsiteCredential); await refreshCustomerProvisioningRun(false); }
        catch (error) { showToast(getErrorMessage(error, 'Generated login is unavailable.'), true); }
        finally { reveal.disabled = false; }
        return;
    }
    if (resetLogin) {
        resetLogin.disabled = true;
        try { if (await resetWebsiteCredential(resetLogin.dataset.resetWordpressLogin)) { await refreshCustomerProvisioningRun(false); showToast('WordPress login reset. Reveal the new login once now.'); } }
        catch (error) { showToast(getErrorMessage(error, 'WordPress login could not be reset.'), true); }
        finally { resetLogin.disabled = false; }
        return;
    }
    if (next) {
        if (state.customerProvisioningStage === 1) {
            if (!dom.customerWebsiteKrystalForm.elements.name.value.trim()) return setFormStatus(dom.customerWebsiteKrystalStatus, 'Enter the website name first.', true);
            if (customerWebsiteEnvironment() === 'development' && !state.customerDevelopmentDomain) await generateCustomerDevelopmentDomain();
            if (customerWebsiteEnvironment() === 'development' && !state.customerDevelopmentDomain) return;
            if (customerWebsiteEnvironment() === 'production' && !dom.customerWebsiteKrystalForm.elements.domain.value.trim()) return setFormStatus(dom.customerWebsiteKrystalStatus, 'Enter the live domain first.', true);
        }
        if (state.customerProvisioningStage === 2 && !dom.customerWebsiteKrystalForm.elements.hosting_package_id.value) return setFormStatus(dom.customerWebsiteKrystalStatus, 'Select a Krystal hosting package.', true);
        setFormStatus(dom.customerWebsiteKrystalStatus, ''); setCustomerProvisioningStage(state.customerProvisioningStage + 1);
    }
    if (back) setCustomerProvisioningStage(state.customerProvisioningStage - 1);
    if (check) { check.disabled = true; try { await refreshCustomerProvisioningRun(true); } catch (error) { setFormStatus(dom.customerWebsiteKrystalStatus, getErrorMessage(error, 'Unable to check setup.'), true); } finally { check.disabled = false; } }
    if (finish) {
        const customerId = getCustomerWebsiteTarget()?.id;
        closeCustomerWebsiteModal();
        if (customerId) await refreshWebsiteWizardViews(customerId);
    }
});
if (dom.customerWebsiteKrystalForm) dom.customerWebsiteKrystalForm.addEventListener('change', (event) => {
    if (event.target.name === 'environment') showCustomerWebsiteEnvironment();
    if (event.target.name === 'website_type') showCustomerWebsiteType();
});
if (dom.customerWebsiteKrystalForm?.elements.name) dom.customerWebsiteKrystalForm.elements.name.addEventListener('blur', () => {
    if (customerWebsiteEnvironment() === 'development' && !state.customerDevelopmentDomain) generateCustomerDevelopmentDomain();
});
if (dom.customerWebsiteRegenerateDomain) dom.customerWebsiteRegenerateDomain.addEventListener('click', generateCustomerDevelopmentDomain);
if (dom.customerWebsiteConnectRefresh) dom.customerWebsiteConnectRefresh.addEventListener('click', scanCustomerKrystalWebsites);
if (dom.customerWebsiteConnectList) dom.customerWebsiteConnectList.addEventListener('click', async (event) => {
    const copyButton = event.target.closest('[data-copy-customer-agent-token]');
    if (copyButton) {
        const input = dom.customerWebsiteConnectList.querySelector('[data-customer-agent-token]');
        if (!input?.value) return;
        try { await navigator.clipboard.writeText(input.value); }
        catch (error) { input.focus(); input.select(); document.execCommand('copy'); }
        showToast('Monitoring token copied.');
        return;
    }
    if (event.target.closest('[data-finish-customer-website]')) { closeCustomerWebsiteModal(); return; }
    const button = event.target.closest('[data-connect-customer-domain]');
    const customer = getCustomerWebsiteTarget();
    if (!button || !customer?.id) return;
    button.disabled = true;
    button.textContent = 'Connecting…';
    try {
        const response = await api.post(`/api/hosting-accounts/${button.dataset.hostingAccount}/import-website`, {
            domain: button.dataset.connectCustomerDomain,
            customer_id: Number(customer.id),
            wordpress_enabled: true,
        });
        const token = response?.data?.agent_token;
        await refreshWebsiteWizardViews(customer.id);
        if (token) {
            setFormStatus(dom.customerWebsiteConnectStatus, 'Website connected. Copy this optional WordPress monitoring token now.');
            dom.customerWebsiteConnectList.innerHTML = `<div class="connected-token-result"><input data-customer-agent-token type="text" readonly value="${escapeHtml(token)}" aria-label="WordPress monitoring token"><div class="form-actions"><button class="btn btn-primary" type="button" data-copy-customer-agent-token>Copy token</button><button class="btn btn-outline" type="button" data-finish-customer-website>Finish</button></div></div>`;
            dom.customerWebsiteConnectList.querySelector('[data-customer-agent-token]')?.select();
            showToast('Website connected.');
        } else {
            showToast('Website connected to this customer.');
            closeCustomerWebsiteModal();
        }
    } catch (error) {
        setFormStatus(dom.customerWebsiteConnectStatus, getErrorMessage(error, 'Unable to connect this website.'), true);
        button.disabled = false;
        button.textContent = 'Connect';
    }
});

if (dom.customerWebsitesList) {
    dom.customerWebsitesList.addEventListener('click', handleCustomerWebsiteAction);
}

if (dom.customerFormRequestForm) {
    dom.customerFormRequestForm.addEventListener('submit', handleCustomerFormRequestSubmit);
}

if (dom.customerFormsTable) {
    dom.customerFormsTable.addEventListener('click', (event) => {
        const button = event.target.closest('[data-action]');
        if (!button) return;
        const formRequest = state.customerForms.find((item) => item.id === Number(button.dataset.id));
        if (button.dataset.action === 'view-customer-form') {
            renderCustomerFormReview(formRequest || null);
        }
        if (button.dataset.action === 'delete-customer-form' && formRequest) {
            deleteCustomerFormRequest(formRequest);
        }
    });
}

if (dom.customerFormReview) {
    dom.customerFormReview.addEventListener('click', (event) => {
        if (event.target.closest('[data-action="close-customer-form-review"]')) {
            renderCustomerFormReview(null);
        }
    });
}

if (dom.customerDetailBack) {
    dom.customerDetailBack.addEventListener('click', () => setActiveView('customers'));
}

if (dom.customerDetailArchive) {
    dom.customerDetailArchive.addEventListener('click', handleCustomerArchiveToggle);
}

if (dom.jobForm) {
    dom.jobForm.addEventListener('submit', handleJobSubmit);
}

if (dom.jobFormCancel) {
    dom.jobFormCancel.addEventListener('click', resetJobForm);
}

if (dom.jobsTable) {
    dom.jobsTable.addEventListener('click', handleJobAction);
}

if (dom.jobsRefresh) {
    dom.jobsRefresh.addEventListener('click', loadJobs);
}

if (dom.jobsArchivedToggle) {
    dom.jobsArchivedToggle.addEventListener('click', () => {
        setJobsArchivedMode(!isViewingArchivedJobs());
    });
}

if (dom.jobPhotoJobSelect) {
    dom.jobPhotoJobSelect.addEventListener('change', () => {
        state.editing.jobPhotoJobId = Number(dom.jobPhotoJobSelect.value || 0) || null;
        setFormStatus(dom.jobPhotoUploadStatus, '');
        loadJobPhotos();
    });
}

if (dom.jobPhotoUploadForm) {
    dom.jobPhotoUploadForm.addEventListener('submit', handleJobPhotoUploadSubmit);
}

if (dom.jobPhotosTable) {
    dom.jobPhotosTable.addEventListener('click', handleJobPhotoAction);
}

if (dom.jobPhotosRefresh) {
    dom.jobPhotosRefresh.addEventListener('click', loadJobPhotos);
}

if (dom.jobPhotosDownloadAll) {
    dom.jobPhotosDownloadAll.addEventListener('click', downloadAllJobPhotos);
}

if (dom.jobsLoadMore) {
    dom.jobsLoadMore.addEventListener('click', () => loadJobs(true));
}

if (dom.costForm) {
    dom.costForm.addEventListener('submit', handleCostSubmit);
}

if (dom.recurringCostForm) dom.recurringCostForm.addEventListener('submit', handleRecurringCostSubmit);
if (dom.recurringCostFormCancel) dom.recurringCostFormCancel.addEventListener('click', resetRecurringCostForm);
if (dom.costsMonths) dom.costsMonths.addEventListener('click', (event) => {
    const button = event.target.closest('[data-cost-month]'); if (!button) return;
    state.costsSelectedMonth = button.dataset.costMonth; renderCostMonths(); loadCosts();
});
if (dom.recurringCostsList) dom.recurringCostsList.addEventListener('click', async (event) => {
    const button = event.target.closest('[data-recurring-action]'); if (!button) return;
    if (button.dataset.recurringAction === 'edit') editRecurringCost(button.dataset.id);
    if (button.dataset.recurringAction === 'delete') await deleteRecurringCost(button.dataset.id);
    if (button.dataset.recurringAction === 'stop' && window.confirm('Stop this recurring cost after the current month? Previous months will be kept.')) {
        try { await api.delete(`/api/recurring-costs/${button.dataset.id}`); await Promise.all([loadRecurringCosts(), loadCostMonths()]); }
        catch (error) { setFormStatus(dom.recurringCostFormStatus, getErrorMessage(error, 'Unable to stop recurring cost.'), true); }
    }
});

if (dom.costFormCancel) {
    dom.costFormCancel.addEventListener('click', resetCostForm);
}

if (dom.costsTable) {
    dom.costsTable.addEventListener('click', handleCostAction);
}

if (dom.costsRefresh) {
    dom.costsRefresh.addEventListener('click', () => Promise.all([loadCostMonths(), loadRecurringCosts(), loadCostRange()]));
}

if (dom.costsRangeForm) {
    dom.costsRangeForm.addEventListener('submit', (event) => { event.preventDefault(); loadCostRange(); });
}
[dom.costsRangeFrom, dom.costsRangeTo].forEach((input) => input?.addEventListener('change', () => {
    state.costsRange = null;
    if (dom.costsRangeExport) dom.costsRangeExport.disabled = true;
}));
if (dom.costsRangePresets) {
    dom.costsRangePresets.addEventListener('click', (event) => {
        const button = event.target.closest('[data-range-preset]');
        if (!button) return;
        const range = costRangePreset(button.dataset.rangePreset);
        if (!range) return;
        dom.costsRangeFrom.value = toIsoDate(range[0]);
        dom.costsRangeTo.value = toIsoDate(range[1]);
        loadCostRange();
    });
}
if (dom.costsRangeExport) dom.costsRangeExport.addEventListener('click', exportCostRange);
if (dom.costsRangeTable) {
    dom.costsRangeTable.addEventListener('click', async (event) => {
        const button = event.target.closest('[data-range-receipt]');
        if (!button) return;
        await downloadReceipt(Number(button.dataset.rangeReceipt), undefined, dom.costsRangeStatus);
    });
}

if (dom.jobsFilterStatus) {
    dom.jobsFilterStatus.addEventListener('change', () => {
        state.filters.jobs.status = dom.jobsFilterStatus.value;
        loadJobs();
    });
}

if (dom.jobsFilterCustomer) {
    dom.jobsFilterCustomer.addEventListener('change', () => {
        state.filters.jobs.customer = dom.jobsFilterCustomer.value;
        loadJobs();
    });
}

if (dom.jobsClear) {
    dom.jobsClear.addEventListener('click', () => {
        if (dom.jobsFilterStatus) dom.jobsFilterStatus.value = 'all';
        if (dom.jobsFilterCustomer) dom.jobsFilterCustomer.value = 'all';
        state.filters.jobs.status = 'all';
        state.filters.jobs.customer = 'all';
        state.filters.jobs.archived = false;
        updateJobArchiveControls();
        loadJobs();
    });
}

if (dom.subscriptionForm) {
    dom.subscriptionForm.addEventListener('submit', handleSubscriptionSubmit);
}

if (dom.subscriptionFormCancel) {
    dom.subscriptionFormCancel.addEventListener('click', resetSubscriptionForm);
}

if (dom.subscriptionsTable) {
    dom.subscriptionsTable.addEventListener('click', handleSubscriptionAction);
}

if (dom.subscriptionMonthsTable) {
    dom.subscriptionMonthsTable.addEventListener('click', handleSubscriptionMonthAction);
}

if (dom.subscriptionsRefresh) {
    dom.subscriptionsRefresh.addEventListener('click', loadSubscriptions);
}

if (dom.subscriptionMonthsRefresh) {
    dom.subscriptionMonthsRefresh.addEventListener('click', () => loadSubscriptionMonths(state.editing.subscription));
}

if (dom.subscriptionsLoadMore) {
    dom.subscriptionsLoadMore.addEventListener('click', () => loadSubscriptions(true));
}

if (dom.subscriptionsFilterStatus) {
    dom.subscriptionsFilterStatus.addEventListener('change', () => {
        state.filters.subscriptions.status = dom.subscriptionsFilterStatus.value;
        loadSubscriptions();
    });
}

if (dom.subscriptionsFilterCustomer) {
    dom.subscriptionsFilterCustomer.addEventListener('change', () => {
        state.filters.subscriptions.customer = dom.subscriptionsFilterCustomer.value;
        loadSubscriptions();
    });
}

if (dom.subscriptionsClear) {
    dom.subscriptionsClear.addEventListener('click', () => {
        if (dom.subscriptionsFilterStatus) dom.subscriptionsFilterStatus.value = 'all';
        if (dom.subscriptionsFilterCustomer) dom.subscriptionsFilterCustomer.value = 'all';
        state.filters.subscriptions.status = 'all';
        state.filters.subscriptions.customer = 'all';
        loadSubscriptions();
    });
}

if (dom.taskForm) {
    dom.taskForm.addEventListener('submit', handleTaskSubmit);
}

if (dom.taskFormCancel) {
    dom.taskFormCancel.addEventListener('click', resetTaskForm);
}

if (dom.tasksTable) {
    dom.tasksTable.addEventListener('click', handleTaskAction);
}

if (dom.tasksRefresh) {
    dom.tasksRefresh.addEventListener('click', loadTasks);
}

if (dom.tasksCompletedToggle) {
    dom.tasksCompletedToggle.addEventListener('click', () => {
        setTasksCompletedMode(!isViewingCompletedTasks());
    });
}

if (dom.tasksFilterStatus) {
    dom.tasksFilterStatus.addEventListener('change', () => {
        state.filters.tasks.status = dom.tasksFilterStatus.value;
        loadTasks();
    });
}

if (dom.tasksFilterStaff) {
    dom.tasksFilterStaff.addEventListener('change', () => {
        state.filters.tasks.staff = dom.tasksFilterStaff.value;
        loadTasks();
    });
}

if (dom.tasksClear) {
    dom.tasksClear.addEventListener('click', () => {
        if (dom.tasksFilterStatus) dom.tasksFilterStatus.value = 'all';
        if (dom.tasksFilterStaff) dom.tasksFilterStaff.value = 'all';
        state.filters.tasks.status = 'all';
        state.filters.tasks.staff = 'all';
        state.filters.tasks.completed = false;
        updateTaskCompletedControls();
        loadTasks();
    });
}

if (dom.proposalForm) {
    dom.proposalForm.addEventListener('submit', handleProposalSubmit);
    resetProposalLineItems();
}

if (dom.proposalAddLineItem) {
    dom.proposalAddLineItem.addEventListener('click', () => addProposalLineItem());
}

if (dom.proposalFormCancel) {
    dom.proposalFormCancel.addEventListener('click', resetProposalForm);
}

if (dom.proposalCustomerSelect) {
    dom.proposalCustomerSelect.addEventListener('change', () => {
        setFormStatus(dom.proposalFormStatus, '');
    });
}

if (dom.proposalTypeSelect) {
    dom.proposalTypeSelect.addEventListener('change', () => {
        const selectedType = getSelectedProposalType();
        if (selectedType && !dom.proposalTitle?.value) {
            dom.proposalTitle.value = selectedType.label;
        }
        const firstDescription = dom.proposalLineItems?.querySelector('input[name="description"]');
        if (selectedType && firstDescription && !firstDescription.value) {
            firstDescription.value = selectedType.label;
        }
        renderProposalFormAnswers();
    });
}

if (dom.proposalsTable) {
    dom.proposalsTable.addEventListener('click', handleProposalAction);
}

if (dom.proposalsRefresh) {
    dom.proposalsRefresh.addEventListener('click', loadProposals);
}

if (dom.proposalsLoadMore) {
    dom.proposalsLoadMore.addEventListener('click', () => loadProposals(true));
}

if (dom.seoReportsTable) {
    dom.seoReportsTable.addEventListener('click', handleSeoReportAction);
}

if (dom.seoReportsLoadMore) {
    dom.seoReportsLoadMore.addEventListener('click', () => loadSeoReports(true));
}

if (dom.seoReportsFilterCustomer) {
    dom.seoReportsFilterCustomer.addEventListener('change', () => {
        state.filters.seoReports.customer = dom.seoReportsFilterCustomer.value || 'all';
        loadSeoReports();
    });
}

if (dom.seoReportNew) {
    dom.seoReportNew.addEventListener('click', () => openSeoReportEditor());
}

if (dom.seoReportForm) {
    dom.seoReportForm.addEventListener('submit', handleSeoReportSubmit);
    dom.seoReportForm.querySelector('input[name="report_month"]')?.addEventListener('change', updateSeoHistoryLabels);
}

if (dom.seoReportCustomerSelect) {
    dom.seoReportCustomerSelect.addEventListener('change', handleSeoReportCustomerChange);
}

if (dom.seoReportPull) {
    dom.seoReportPull.addEventListener('click', handleSeoReportPull);
}

if (dom.seoReportPreview) {
    dom.seoReportPreview.addEventListener('click', handleSeoReportPreview);
}

if (dom.seoReportCancel) {
    dom.seoReportCancel.addEventListener('click', closeSeoReportEditor);
}

if (dom.socialReportsTable) {
    dom.socialReportsTable.addEventListener('click', handleSocialReportAction);
}

if (dom.socialReportsLoadMore) {
    dom.socialReportsLoadMore.addEventListener('click', () => loadSocialReports(true));
}

if (dom.socialReportsFilterCustomer) {
    dom.socialReportsFilterCustomer.addEventListener('change', () => {
        state.filters.socialReports.customer = dom.socialReportsFilterCustomer.value || 'all';
        loadSocialReports();
    });
}

if (dom.socialReportNew) {
    dom.socialReportNew.addEventListener('click', () => openSocialReportEditor());
}

if (dom.socialReportForm) {
    dom.socialReportForm.addEventListener('submit', handleSocialReportSubmit);
    dom.socialReportForm.querySelector('input[name="report_month"]')?.addEventListener('change', updateSocialHistoryLabels);
    dom.socialReportForm.addEventListener('change', (event) => {
        if (event.target.matches('[data-social-channel]')) updateSocialChannelSections();
        if (event.target.matches('[data-social-image-file]')) handleSocialImageChange(event);
    });
    dom.socialReportForm.addEventListener('click', (event) => {
        const remove = event.target.closest('[data-social-image-remove]');
        if (!remove) return;
        const slot = remove.closest('[data-social-image-slot]');
        slot.querySelector('input[type="hidden"]').value = '';
        showSocialImage(slot);
    });
}

if (dom.socialReportCustomerSelect) {
    dom.socialReportCustomerSelect.addEventListener('change', handleSocialReportCustomerChange);
}

if (dom.socialReportPreview) {
    dom.socialReportPreview.addEventListener('click', handleSocialReportPreview);
}

if (dom.socialReportCancel) {
    dom.socialReportCancel.addEventListener('click', closeSocialReportEditor);
}

if (dom.opportunityForm) dom.opportunityForm.addEventListener('submit', handleOpportunitySubmit);
if (dom.opportunityFollowUpForm) dom.opportunityFollowUpForm.addEventListener('submit', handleOpportunityFollowUpSubmit);
if (dom.opportunityFollowUpClose) dom.opportunityFollowUpClose.addEventListener('click', closeOpportunityFollowUp);
if (dom.opportunityFollowUpModal) dom.opportunityFollowUpModal.addEventListener('click', (event) => { if (event.target === dom.opportunityFollowUpModal) closeOpportunityFollowUp(); });
document.addEventListener('keydown', (event) => { if (event.key === 'Escape' && dom.opportunityFollowUpModal && !dom.opportunityFollowUpModal.hidden) closeOpportunityFollowUp(); });
if (dom.leadDiscoveryForm) dom.leadDiscoveryForm.addEventListener('submit', handleLeadDiscoverySubmit);
if (dom.leadDiscoveryRefresh) dom.leadDiscoveryRefresh.addEventListener('click', loadLeadDiscoveryData);
if (dom.leadDiscoveryContacted) dom.leadDiscoveryContacted.addEventListener('click', () => {
    state.showingContactedLeads = !state.showingContactedLeads;
    loadLeadDiscoveryData();
});
if (dom.leadContactedUserFilter) dom.leadContactedUserFilter.addEventListener('change', () => {
    state.contactedLeadUser = dom.leadContactedUserFilter.value || 'all';
    loadLeadDiscoveryData();
});
if (dom.discoveredLeadsTable) dom.discoveredLeadsTable.addEventListener('click', handleDiscoveredLeadAction);
if (dom.leadDiscoveryRuns) dom.leadDiscoveryRuns.addEventListener('click', handleDiscoveryRunAction);
if (dom.leadDetailBack) dom.leadDetailBack.addEventListener('click', () => handleLeadDetailAction('back'));
if (dom.leadDetailContacted) dom.leadDetailContacted.addEventListener('click', () => handleLeadDetailAction('contacted'));
if (dom.leadDetailConvert) dom.leadDetailConvert.addEventListener('click', () => handleLeadDetailAction('convert'));
if (dom.leadDetailAudit) dom.leadDetailAudit.addEventListener('click', () => handleLeadDetailAction('audit'));
if (dom.leadDetailDelete) dom.leadDetailDelete.addEventListener('click', () => handleLeadDetailAction('delete'));
if (dom.leadDetailFindings) dom.leadDetailFindings.addEventListener('change', handleLeadFindingChange);
if (dom.opportunityFormCancel) dom.opportunityFormCancel.addEventListener('click', resetOpportunityForm);
if (dom.opportunitiesTable) dom.opportunitiesTable.addEventListener('click', handleOpportunityAction);
if (dom.opportunitiesTable) dom.opportunitiesTable.addEventListener('change', handleOpportunitySelection);
if (dom.opportunitiesRefresh) dom.opportunitiesRefresh.addEventListener('click', loadRevenueOpportunities);
if (dom.opportunitiesBulkEdit) dom.opportunitiesBulkEdit.addEventListener('click', () => setOpportunityBulkEdit(!state.opportunityBulkEdit));
if (dom.opportunitiesBulkDelete) dom.opportunitiesBulkDelete.addEventListener('click', deleteSelectedOpportunities);
if (dom.opportunitiesRecommend) {
    dom.opportunitiesRecommend.addEventListener('click', async () => {
        dom.opportunitiesRecommend.disabled = true;
        try {
            const response = await api.post('/api/revenue-opportunities/recommend');
            showToast(`${response?.data?.created ?? 0} new opportunities found.`);
            await loadRevenueOpportunities();
        } catch (error) {
            showToast(getErrorMessage(error, 'Unable to find opportunities.'), true);
        } finally {
            dom.opportunitiesRecommend.disabled = false;
        }
    });
}
if (dom.opportunitiesFilterStatus) {
    dom.opportunitiesFilterStatus.addEventListener('change', () => {
        state.filters.revenueOpportunities.status = dom.opportunitiesFilterStatus.value;
        loadRevenueOpportunities();
    });
}
if (dom.opportunitiesFilterType) {
    dom.opportunitiesFilterType.addEventListener('change', () => {
        state.filters.revenueOpportunities.type = dom.opportunitiesFilterType.value;
        loadRevenueOpportunities();
    });
}

if (dom.proposalsFilterStatus) {
    dom.proposalsFilterStatus.addEventListener('change', () => {
        state.filters.proposals.status = dom.proposalsFilterStatus.value;
        loadProposals();
    });
}

if (dom.proposalsFilterCustomer) {
    dom.proposalsFilterCustomer.addEventListener('change', () => {
        state.filters.proposals.customer = dom.proposalsFilterCustomer.value;
        loadProposals();
    });
}

if (dom.proposalsClear) {
    dom.proposalsClear.addEventListener('click', () => {
        if (dom.proposalsFilterStatus) dom.proposalsFilterStatus.value = 'all';
        if (dom.proposalsFilterCustomer) dom.proposalsFilterCustomer.value = 'all';
        state.filters.proposals.status = 'all';
        state.filters.proposals.customer = 'all';
        loadProposals();
    });
}

if (dom.invoiceForm) {
    dom.invoiceForm.addEventListener('submit', handleInvoiceSubmit);
}

if (dom.invoiceCustomerSelect) {
    dom.invoiceCustomerSelect.addEventListener('change', () => {
        refreshInvoiceLineItemBillables();
    });
}

if (dom.invoiceFormCancel) {
    dom.invoiceFormCancel.addEventListener('click', resetInvoiceForm);
}

if (dom.invoiceAddLineItem) {
    dom.invoiceAddLineItem.addEventListener('click', () => addInvoiceLineItem());
}

if (dom.invoicesTable) {
    dom.invoicesTable.addEventListener('click', handleInvoiceAction);
}

if (dom.invoicesRefresh) {
    dom.invoicesRefresh.addEventListener('click', loadInvoices);
}

if (dom.invoicesPaidToggle) {
    dom.invoicesPaidToggle.addEventListener('click', () => {
        setInvoicesPaidMode(!isViewingPaidInvoices());
    });
}

if (dom.invoicesLoadMore) {
    dom.invoicesLoadMore.addEventListener('click', () => loadInvoices(true));
}

if (dom.invoicesFilterStatus) {
    dom.invoicesFilterStatus.addEventListener('change', () => {
        state.filters.invoices.status = dom.invoicesFilterStatus.value;
        loadInvoices();
    });
}

if (dom.invoicesFilterCustomer) {
    dom.invoicesFilterCustomer.addEventListener('change', () => {
        state.filters.invoices.customer = dom.invoicesFilterCustomer.value;
        loadInvoices();
    });
}

if (dom.invoicesClear) {
    dom.invoicesClear.addEventListener('click', () => {
        if (dom.invoicesFilterStatus) dom.invoicesFilterStatus.value = 'all';
        if (dom.invoicesFilterCustomer) dom.invoicesFilterCustomer.value = 'all';
        state.filters.invoices.status = 'all';
        state.filters.invoices.customer = 'all';
        state.filters.invoices.paid = false;
        updateInvoicePaidControls();
        loadInvoices();
    });
}

if (dom.monthlyFinanceMonths) {
    dom.monthlyFinanceMonths.addEventListener('click', (event) => {
        const monthButton = event.target.closest('[data-month-start]');
        if (!monthButton) return;

        state.monthlyFinanceSelectedMonth = monthButton.dataset.monthStart || null;
        renderMonthlyFinanceMonths();
        renderMonthlyFinanceCards();
    });
}

if (dom.financeRangeForm) {
    dom.financeRangeForm.addEventListener('submit', (event) => { event.preventDefault(); loadFinanceRange(); });
}
[dom.financeRangeFrom, dom.financeRangeTo].forEach((input) => input?.addEventListener('change', () => {
    state.financeRange = null;
    setFinanceExportButtons({ disabled: true });
}));
if (dom.financeRangePresets) {
    dom.financeRangePresets.addEventListener('click', (event) => {
        const button = event.target.closest('[data-range-preset]');
        if (!button) return;
        const range = costRangePreset(button.dataset.rangePreset);
        if (!range) return;
        dom.financeRangeFrom.value = toIsoDate(range[0]);
        dom.financeRangeTo.value = toIsoDate(range[1]);
        loadFinanceRange();
    });
}
if (dom.financeRangeMetric) {
    dom.financeRangeMetric.addEventListener('change', (event) => setFinanceRangeMetric(event.target.value));
}
if (dom.financeRangeSummary) {
    dom.financeRangeSummary.addEventListener('click', (event) => {
        const tile = event.target.closest('[data-finance-metric]');
        if (tile) setFinanceRangeMetric(tile.dataset.financeMetric);
    });
}
dom.financeRangeExportButtons?.forEach((button) => button.addEventListener('click', exportFinanceRange));

if (dom.monthlyFinanceRefresh) {
    dom.monthlyFinanceRefresh.addEventListener('click', () => { loadMonthlyFinance(); if (state.financeRange) loadFinanceRange(); });
}

if (dom.monthlyTasksMonths) {
    dom.monthlyTasksMonths.addEventListener('click', (event) => {
        const monthButton = event.target.closest('[data-month-start]');
        if (!monthButton) return;
        state.monthlyTasksSelectedMonth = monthButton.dataset.monthStart || null;
        renderMonthlyTaskMonths();
        renderMonthlyTaskCards();
    });
}

if (dom.monthlyTasksRefresh) {
    dom.monthlyTasksRefresh.addEventListener('click', loadMonthlyTasks);
}

if (dom.staffTrackingRefresh) {
    dom.staffTrackingRefresh.addEventListener('click', loadStaffTracking);
}

if (dom.monthlyFinanceSettingsToggle) {
    dom.monthlyFinanceSettingsToggle.addEventListener('click', (event) => {
        event.preventDefault();
        const isOpen = dom.monthlyFinanceSettingsPopover ? dom.monthlyFinanceSettingsPopover.hidden : false;
        setMonthlyFinanceSettingsOpen(isOpen);
    });
}

dom.dashboardProfitYearPrev?.addEventListener('click', () => {
    state.profitChart.year -= 1;
    loadProfitChart();
});
dom.dashboardProfitYearNext?.addEventListener('click', () => {
    state.profitChart.year = Math.min(state.profitChart.year + 1, new Date().getFullYear());
    loadProfitChart();
});
document.querySelectorAll('[data-profit-metric]').forEach((button) => button.addEventListener('click', () => {
    state.profitChart.metric = button.dataset.profitMetric;
    if (state.profitChart.payload !== undefined) renderProfitChart();
    else syncProfitChartControls();
}));
dom.dashboardWebsiteChange?.addEventListener('click', () => {
    setDashboardWebsitePickerOpen(Boolean(dom.dashboardWebsitePicker?.hidden));
});
dom.dashboardWebsiteSelect?.addEventListener('change', () => {
    const value = dom.dashboardWebsiteSelect.value;
    if (value) saveDashboardWebsite(value);
});
dom.dashboardWebsiteOpen?.addEventListener('click', () => {
    const id = dom.dashboardWebsiteOpen.dataset.dashboardOpenWebsite;
    if (id) openWebsiteDetail(id, 'dashboard');
});
dom.dashboardWebsiteRange?.querySelectorAll('[data-dashboard-website-range]').forEach((button) => button.addEventListener('click', () => {
    state.dashboardWebsite.range = button.dataset.dashboardWebsiteRange;
    loadDashboardWebsite();
}));

if (dom.dashboardSettingsToggle) {
    dom.dashboardSettingsToggle.addEventListener('click', (event) => {
        event.preventDefault();
        const isOpen = dom.dashboardSettingsPopover ? dom.dashboardSettingsPopover.hidden : false;
        setDashboardSettingsOpen(isOpen);
    });
}

const monthlyFinanceToggleMap = {
    revenue: dom.monthlyFinanceToggleRevenue,
    costs: dom.monthlyFinanceToggleCosts,
    profit: dom.monthlyFinanceToggleProfit,
    tax: dom.monthlyFinanceToggleTax,
    owed: dom.monthlyFinanceToggleOwed,
};

Object.entries(monthlyFinanceToggleMap).forEach(([key, input]) => {
    if (!input) return;
    input.addEventListener('change', () => {
        state.monthlyFinanceBoxVisibility = {
            ...state.monthlyFinanceBoxVisibility,
            [key]: input.checked,
        };
        applyMonthlyFinanceBoxVisibility();
        saveMonthlyFinanceBoxVisibility();
    });
});

const dashboardToggleMap = {
    revenue: dom.dashboardToggleRevenue,
    costs: dom.dashboardToggleCosts,
    profit: dom.dashboardToggleProfit,
    jobs: dom.dashboardToggleJobs,
    subscriptions: dom.dashboardToggleSubscriptions,
    potential_mrr: dom.dashboardTogglePotentialMrr,
    pipeline_value: dom.dashboardTogglePipelineValue,
    open_opportunities: dom.dashboardToggleOpenOpportunities,
};

Object.entries(dashboardToggleMap).forEach(([key, input]) => {
    if (!input) return;
    input.addEventListener('change', () => {
        state.dashboardTileVisibility = {
            ...state.dashboardTileVisibility,
            [key]: input.checked,
        };
        applyDashboardTileVisibility();
        saveDashboardTileVisibility();
    });
});

document.addEventListener('click', (event) => {
    if (dom.monthlyFinanceSettingsPopover && dom.monthlyFinanceSettingsToggle
        && !dom.monthlyFinanceSettingsPopover.hidden) {
        const popoverClicked = dom.monthlyFinanceSettingsPopover.contains(event.target);
        const toggleClicked = dom.monthlyFinanceSettingsToggle.contains(event.target);
        if (!popoverClicked && !toggleClicked) {
            setMonthlyFinanceSettingsOpen(false);
        }
    }

    if (dom.dashboardSettingsPopover && dom.dashboardSettingsToggle
        && !dom.dashboardSettingsPopover.hidden) {
        const popoverClicked = dom.dashboardSettingsPopover.contains(event.target);
        const toggleClicked = dom.dashboardSettingsToggle.contains(event.target);
        if (!popoverClicked && !toggleClicked) {
            setDashboardSettingsOpen(false);
        }
    }
});

if (dom.portalDownloadLatest) {
    dom.portalDownloadLatest.addEventListener('click', handlePortalDownloadLatest);
}

if (dom.websitesRefresh) dom.websitesRefresh.addEventListener('click', loadManagedWebsites);
if (dom.websitesUnlinkedToggle) dom.websitesUnlinkedToggle.addEventListener('click', () => {
    state.showingUnlinkedWebsites = !state.showingUnlinkedWebsites;
    loadManagedWebsites();
});
if (dom.websitesSearch) dom.websitesSearch.addEventListener('input', loadManagedWebsites);
if (dom.websitesStatus) dom.websitesStatus.addEventListener('change', loadManagedWebsites);
if (dom.managedWebsiteServer) dom.managedWebsiteServer.addEventListener('change', populateHostingPackageOptions);
if (dom.hostingServerForm) dom.hostingServerForm.addEventListener('submit', async (event) => {
    event.preventDefault(); const f=new FormData(dom.hostingServerForm); const id=f.get('id'); const payload={name:String(f.get('name')||''),provider:'krystal',server_type:'reseller',api_type:'whm',hostname:String(f.get('hostname')||''),credentials:{username:String(f.get('username')||''),token:String(f.get('token')||'')},metadata:{ssh_host_fingerprint:String(f.get('ssh_host_fingerprint')||''),development_base_domain:String(f.get('development_base_domain')||'dev.web-stamp.co.uk')},status:'active'};
    try { if(id)await api.put(`/api/hosting-servers/${id}`,payload);else await api.post('/api/hosting-servers',payload); dom.hostingServerForm.elements.token.value=''; await loadHostingOptions(); setFormStatus(dom.hostingServerStatus,'WHM connection saved securely.'); } catch(error){setFormStatus(dom.hostingServerStatus,getErrorMessage(error,'Unable to save WHM connection.'),true);}
});
if (dom.hostingTest) dom.hostingTest.addEventListener('click', async()=>{const id=dom.hostingServerForm?.elements.id.value;if(!id)return showToast('Save the WHM connection first.',true);try{const r=await api.post(`/api/hosting-servers/${id}/test`);showToast(r?.data?.data?.message||'Connection successful.');}catch(e){showToast(getErrorMessage(e,'WHM connection failed.'),true);}});
if (dom.hostingSync) dom.hostingSync.addEventListener('click', scanKrystalWebsites);
if (dom.krystalImportOpen) dom.krystalImportOpen.addEventListener('click', async () => {
    if (dom.krystalImportPanel) dom.krystalImportPanel.hidden = false;
    if (dom.manualWebsitePanel) dom.manualWebsitePanel.hidden = true;
    dom.krystalImportPanel?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (!state.krystalDomains.length) await scanKrystalWebsites();
});
if (dom.krystalImportClose) dom.krystalImportClose.addEventListener('click', () => { if (dom.krystalImportPanel) dom.krystalImportPanel.hidden = true; });
if (dom.manualWebsiteToggle) dom.manualWebsiteToggle.addEventListener('click', () => {
    openCustomerWebsiteModal({ chooseCustomer: true });
    if (dom.manualWebsitePanel) dom.manualWebsitePanel.hidden = true;
    if (dom.krystalImportPanel) dom.krystalImportPanel.hidden = true;
});
if (dom.manualWebsiteClose) dom.manualWebsiteClose.addEventListener('click', () => { if (dom.manualWebsitePanel) dom.manualWebsitePanel.hidden = true; });
if (dom.krystalImportList) dom.krystalImportList.addEventListener('click', async (event) => {
    const cpanelButton = event.target.closest('[data-open-cpanel]');
    if (cpanelButton) {
        try { const response = await api.post(`/api/hosting-accounts/${cpanelButton.dataset.openCpanel}/session`); window.open(response?.data?.data?.url, '_blank', 'noopener'); }
        catch (error) { showToast(getErrorMessage(error, 'Temporary cPanel login is unavailable.'), true); }
        return;
    }
    const websiteButton = event.target.closest('[data-open-website]');
    if (websiteButton) { openWebsiteDetail(websiteButton.dataset.openWebsite, 'websites'); return; }
    const importButton = event.target.closest('[data-import-krystal-domain]');
    if (!importButton) return;
    const key = `${importButton.dataset.importHostingAccount}:${importButton.dataset.importKrystalDomain}`;
    const customerSelect = [...dom.krystalImportList.querySelectorAll('[data-import-customer]')]
        .find((element) => element.dataset.importCustomer === key);
    if (!customerSelect?.value) { showToast('Choose the customer for this website first.', true); customerSelect?.focus(); return; }
    importButton.disabled = true;
    importButton.textContent = 'Connecting…';
    try {
        const response = await api.post(`/api/hosting-accounts/${importButton.dataset.importHostingAccount}/import-website`, {
            domain: importButton.dataset.importKrystalDomain,
            customer_id: Number(customerSelect.value),
            wordpress_enabled: true,
        });
        const token = response?.data?.agent_token;
        if (token && dom.websiteAgentTokenPanel) {
            dom.websiteAgentTokenPanel.hidden = false;
            dom.websiteAgentTokenValue.value = token;
            dom.websiteAgentTokenSite.textContent = `${importButton.dataset.importKrystalDomain} — optional monitoring token. Copy it into WordPress → Settings → WebStamp Agent.`;
        }
        showToast('Website connected to Krystal hosting.');
        await scanKrystalWebsites();
    } catch (error) {
        showToast(getErrorMessage(error, 'Unable to connect this website.'), true);
        importButton.disabled = false;
        importButton.textContent = 'Connect website';
    }
});
if (dom.hostingAccountsList) dom.hostingAccountsList.addEventListener('click',async(event)=>{const map=event.target.closest('[data-map-hosting]');if(map){const id=map.dataset.mapHosting;const customerId=dom.hostingAccountsList.querySelector(`[data-hosting-customer="${id}"]`)?.value;const websiteId=dom.hostingAccountsList.querySelector(`[data-hosting-website="${id}"]`)?.value;try{await api.put(`/api/hosting-accounts/${id}`,{customer_id:customerId?Number(customerId):null,website_id:websiteId?Number(websiteId):null});await loadHostingOptions();showToast('Hosting account mapping saved.');}catch(e){showToast(getErrorMessage(e,'Unable to save mapping.'),true);}return;}const open=event.target.closest('[data-open-cpanel]');if(open){try{const r=await api.post(`/api/hosting-accounts/${open.dataset.openCpanel}/session`);window.open(r?.data?.data?.url,'_blank','noopener');}catch(e){showToast(getErrorMessage(e,'Temporary cPanel login is unavailable.'),true);}}});
if (dom.portalWebsitesRefresh) {
    dom.portalWebsitesRefresh.addEventListener('click', () => {
        loadPortalWebsites();
        loadPortalSeoReports();
        loadPortalSocialReports();
    });
}
if (dom.portalWebsitesDetail) dom.portalWebsitesDetail.addEventListener('click', (event) => {
    const button = event.target.closest('[data-open-portal-website]');
    if (!button) return;
    state.currentPortalWebsite = { id: Number(button.dataset.openPortalWebsite) };
    setActiveView('portal-website-detail');
});
if (dom.portalWebsiteDetailBack) dom.portalWebsiteDetailBack.addEventListener('click', () => setActiveView('portal-websites'));
if (dom.websiteEditForm) dom.websiteEditForm.addEventListener('submit', handleWebsiteEditSubmit);
if (dom.websiteEditClose) dom.websiteEditClose.addEventListener('click', closeWebsiteEditModal);
if (dom.websiteEditCancel) dom.websiteEditCancel.addEventListener('click', closeWebsiteEditModal);
if (dom.websiteEditModal) dom.websiteEditModal.addEventListener('click', (event) => {
    if (event.target === dom.websiteEditModal) closeWebsiteEditModal();
});
if (dom.websitesList) dom.websitesList.addEventListener('click', async (event) => {
    const editButton = event.target.closest('[data-edit-website]');
    if (editButton) { openWebsiteEditModal(editButton.dataset.editWebsite); return; }
    const cpanelButton = event.target.closest('[data-open-website-cpanel]');
    if (cpanelButton) {
        await openWebsiteCpanel(cpanelButton.dataset.openWebsiteCpanel);
        return;
    }
    const tokenButton = event.target.closest('[data-get-agent-token]');
    if (tokenButton) {
        if (!window.confirm('Generate a new connection token? Any previous token for this website will stop working.')) return;
        tokenButton.disabled = true;
        try {
            const response = await api.post(`/api/websites/${tokenButton.dataset.getAgentToken}/regenerate-agent-token`);
            const result = response?.data?.data || {};
            const token = result.agent_token || '';
            const siteName = tokenButton.dataset.siteName || 'Website';
            const isCustom = tokenButton.dataset.sitePlatform === 'custom' || result.site_config !== undefined;
            if (dom.websiteAgentTokenValue) { dom.websiteAgentTokenValue.value = token; dom.websiteAgentTokenValue.hidden = isCustom; }
            if (dom.websiteAgentConfigValue) { dom.websiteAgentConfigValue.value = isCustom ? (result.site_config || '') : ''; dom.websiteAgentConfigValue.hidden = !isCustom || !result.site_config || result.site_config_written; }
            if (dom.websiteAgentTokenTitle) dom.websiteAgentTokenTitle.textContent = isCustom ? 'Custom code website connection' : 'WordPress connection token';
            if (dom.websiteAgentTokenSite) dom.websiteAgentTokenSite.textContent = !isCustom
                ? `${siteName} — copy this into WordPress → Settings → WebStamp Agent, save it, then select Check connection.`
                : result.site_config_written
                    ? `${siteName} — the CRM wrote ws-config.php to the hosting account. Make sure the latest website files (with the /ws-agent endpoint) are uploaded, then select Check connection.`
                    : `${siteName} — ${result.site_config_error ? `${result.site_config_error} ` : ''}Save the text below as ws-config.php in the website's public_html folder (next to index.php), then select Check connection.`;
            if (dom.websiteAgentTokenCopy) dom.websiteAgentTokenCopy.hidden = isCustom && (result.site_config_written || !result.site_config);
            if (dom.websiteAgentTokenPanel) dom.websiteAgentTokenPanel.hidden = false;
            const field = isCustom ? dom.websiteAgentConfigValue : dom.websiteAgentTokenValue;
            if (field && !field.hidden) { field.focus(); field.select(); }
            showToast(isCustom && result.site_config_written ? 'Connection settings written to the website.' : 'New connection token generated.');
        } catch (error) { showToast(getErrorMessage(error, 'Unable to generate a connection token.'), true); }
        finally { tokenButton.disabled = false; }
        return;
    }
    const openButton = event.target.closest('[data-open-website]');
    if (openButton) { openWebsiteDetail(openButton.dataset.openWebsite, 'websites'); return; }
    const button = event.target.closest('[data-check-website]'); if (!button) return;
    const originalLabel = button.textContent;
    button.disabled = true; button.textContent = 'Checking…';
    try {
        const response = await api.post(`/api/websites/${button.dataset.checkWebsite}/check`);
        const errors = response?.data?.data?.errors || [];
        await loadManagedWebsites();
        if (errors.includes('WordPress agent status is unavailable.')) showToast('The monitoring plugin could not be reached. Check the saved token and try again.', true);
        else if (errors.includes('Website connection settings (ws-config.php) are missing.')) showToast('The website is missing its ws-config.php and the CRM could not write it automatically. Select Reconnect monitoring to get the file, then check again.', true);
        else if (errors.includes('Website status endpoint is unavailable.')) showToast('The website status endpoint (/ws-agent) did not answer. Check the website files are uploaded and ws-config.php holds the current connection.', true);
        else showToast('Monitoring connected and website status updated.');
    }
    catch (error) { button.disabled = false; button.textContent = originalLabel; showToast(error?.response?.data?.message || 'Website check failed.', true); }
});
if (dom.websiteAgentTokenCopy) dom.websiteAgentTokenCopy.addEventListener('click', async () => {
    const configShown = dom.websiteAgentConfigValue && !dom.websiteAgentConfigValue.hidden && dom.websiteAgentConfigValue.value;
    const field = configShown ? dom.websiteAgentConfigValue : dom.websiteAgentTokenValue;
    const text = field?.value || '';
    if (!text) return;
    try { await navigator.clipboard.writeText(text); }
    catch (error) { field.focus(); field.select(); document.execCommand('copy'); }
    showToast(configShown ? 'ws-config.php contents copied.' : 'Connection token copied.');
});
if (dom.websiteAgentTokenClose) dom.websiteAgentTokenClose.addEventListener('click', () => {
    if (dom.websiteAgentTokenValue) { dom.websiteAgentTokenValue.value = ''; dom.websiteAgentTokenValue.hidden = false; }
    if (dom.websiteAgentConfigValue) { dom.websiteAgentConfigValue.value = ''; dom.websiteAgentConfigValue.hidden = true; }
    if (dom.websiteAgentTokenTitle) dom.websiteAgentTokenTitle.textContent = 'WordPress connection token';
    if (dom.websiteAgentTokenCopy) dom.websiteAgentTokenCopy.hidden = false;
    if (dom.websiteAgentTokenPanel) dom.websiteAgentTokenPanel.hidden = true;
});
if (dom.websiteDetailBack) dom.websiteDetailBack.addEventListener('click', () => setActiveView(state.websiteDetailReturnView || 'websites'));
if (dom.websiteMonitoringReset) dom.websiteMonitoringReset.addEventListener('click', async () => {
    const site = state.currentWebsite;
    if (!site?.id) return;
    if (!window.confirm(`Reset monitoring for ${site.name || 'this website'}? A new connection token is created and the old one stops working, so you'll need to paste the new one into the WebStamp Site Agent plugin.`)) return;
    dom.websiteMonitoringReset.disabled = true;
    try {
        const response = await api.post(`/api/websites/${site.id}/reset-monitoring`);
        const token = response?.data?.data?.agent_token || '';
        if (dom.websiteMonitoringResetToken) dom.websiteMonitoringResetToken.value = token;
        setFormStatus(dom.websiteMonitoringResetStatus, 'New token created. The old token no longer works.');
        if (dom.websiteMonitoringResetPanel) { dom.websiteMonitoringResetPanel.hidden = false; dom.websiteMonitoringResetPanel.dataset.websiteId = String(site.id); }
        await loadWebsiteDetail(site.id).catch(() => {});
        dom.websiteMonitoringResetToken?.focus(); dom.websiteMonitoringResetToken?.select();
        showToast('Monitoring reset. Paste the new token into WordPress → Settings → WebStamp Agent.');
    } catch (error) { showToast(getErrorMessage(error, 'Unable to reset monitoring.'), true); }
    finally { dom.websiteMonitoringReset.disabled = false; }
});
if (dom.websiteMonitoringResetCopy) dom.websiteMonitoringResetCopy.addEventListener('click', async () => {
    const field = dom.websiteMonitoringResetToken; const text = field?.value || '';
    if (!text) return;
    try { await navigator.clipboard.writeText(text); } catch (error) { field.focus(); field.select(); document.execCommand('copy'); }
    showToast('Connection token copied.');
});
if (dom.websiteMonitoringResetClose) dom.websiteMonitoringResetClose.addEventListener('click', () => { if (dom.websiteMonitoringResetPanel) dom.websiteMonitoringResetPanel.hidden = true; });
if (dom.websiteMonitoringResetCheck) dom.websiteMonitoringResetCheck.addEventListener('click', async () => {
    const id = state.currentWebsite?.id;
    if (!id) return;
    const button = dom.websiteMonitoringResetCheck; const label = button.textContent;
    button.disabled = true; button.textContent = 'Checking…';
    try {
        const response = await api.post(`/api/websites/${id}/check`);
        const errors = response?.data?.data?.errors || [];
        const failed = errors.includes('WordPress agent status is unavailable.');
        setFormStatus(dom.websiteMonitoringResetStatus, failed ? 'The plugin still isn’t answering. Check it is active, the token was saved in Settings → WebStamp Agent, then try again.' : 'Connected. Monitoring is working again.', failed);
        if (!failed && dom.websiteMonitoringResetPanel) dom.websiteMonitoringResetPanel.hidden = true;
        await loadWebsiteDetail(id);
        showToast(failed ? 'The WebStamp Site Agent plugin could not be reached yet.' : 'Monitoring connected.', failed);
    } catch (error) { showToast(getErrorMessage(error, 'Website check failed.'), true); }
    finally { button.disabled = false; button.textContent = label; }
});
if (dom.websiteDetailCheck) dom.websiteDetailCheck.addEventListener('click', async () => {
    if (!state.currentWebsite?.id) return;
    dom.websiteDetailCheck.disabled = true; dom.websiteDetailCheck.textContent = 'Checking…';
    try { await api.post(`/api/websites/${state.currentWebsite.id}/check`); await loadWebsiteDetail(state.currentWebsite.id); showToast('Website check completed.'); }
    catch (error) { showToast('Website check failed.', true); }
    finally { dom.websiteDetailCheck.disabled = false; dom.websiteDetailCheck.textContent = 'Check now'; }
});
document.querySelector('[data-view="website-detail"].view')?.addEventListener('click', async (event) => {
    const target = event.target.closest('[data-overview-tab], [data-overview-edit], [data-overview-cpanel], [data-overview-customer], [data-overview-view]');
    if (!target) return;
    if (target.dataset.overviewTab) { document.querySelector(`[data-website-tab="${target.dataset.overviewTab}"]`)?.click(); return; }
    if (target.dataset.overviewView) { setActiveView(target.dataset.overviewView); return; }
    if (target.dataset.overviewCustomer) { openCustomerDetail(Number(target.dataset.overviewCustomer)); return; }
    if (target.dataset.overviewCpanel) { target.disabled = true; await openWebsiteCpanel(target.dataset.overviewCpanel); target.disabled = false; return; }
    if (state.currentWebsite?.id) openWebsiteEditModal(state.currentWebsite.id);
});
if (dom.websiteGoLiveOpen) dom.websiteGoLiveOpen.addEventListener('click', () => {
    if (!state.currentWebsite || !dom.websiteGoLiveModal || !dom.websiteGoLiveForm) return;
    if (state.websiteLaunchRunId && !['complete', 'failed'].includes(state.websiteLaunchRunState)) {
        // Resume the launch already running in the background instead of resetting it.
        dom.websiteGoLiveModal.hidden = false;
        updateBackgroundTaskPills();
        refreshWebsiteLaunch(false).catch(() => {});
        return;
    }
    dom.websiteGoLiveForm.reset(); state.websiteLaunchRunId = null; setWebsiteLaunchStage(1);
    dom.websiteGoLiveDevelopmentDomain.textContent = state.currentWebsite.development_domain || state.currentWebsite.domain;
    dom.websiteGoLiveModal.hidden = false; setFormStatus(dom.websiteGoLiveStatus, '');
});
const closeWebsiteGoLive = () => { if (dom.websiteGoLiveModal) dom.websiteGoLiveModal.hidden = true; updateBackgroundTaskPills(); };
if (dom.websiteGoLiveClose) dom.websiteGoLiveClose.addEventListener('click', closeWebsiteGoLive);
if (dom.websiteGoLiveModal) dom.websiteGoLiveModal.addEventListener('click', event => { if (event.target === dom.websiteGoLiveModal) closeWebsiteGoLive(); });
if (dom.websiteGoLivePill) dom.websiteGoLivePill.addEventListener('click', () => {
    if (!dom.websiteGoLiveModal) return;
    dom.websiteGoLiveModal.hidden = false;
    updateBackgroundTaskPills();
    refreshWebsiteLaunch(false).catch(() => {});
});
if (dom.websiteCreationPill) dom.websiteCreationPill.addEventListener('click', () => {
    if (!dom.customerWebsiteModal) return;
    dom.customerWebsiteModal.hidden = false;
    setCustomerProvisioningStage(5);
    updateBackgroundTaskPills();
    refreshCustomerProvisioningRun(false).catch(() => {});
});
if (dom.websiteGoLiveForm) dom.websiteGoLiveForm.addEventListener('click', async event => {
    const preflight = event.target.closest('[data-launch-preflight]');
    const back = event.target.closest('[data-launch-back]');
    const check = event.target.closest('[data-launch-check]');
    const finish = event.target.closest('[data-launch-finish]');
    if (preflight) {
        if (!dom.websiteGoLiveForm.elements.production_domain.value.trim()) return setFormStatus(dom.websiteGoLiveStatus, 'Enter the permanent live domain.', true);
        preflight.disabled = true;
        try { const domain = dom.websiteGoLiveForm.elements.production_domain.value.trim(); const response = await api.get(`/api/websites/${state.currentWebsite.id}/go-live/preflight?production_domain=${encodeURIComponent(domain)}`); const result=response?.data?.data||{}; dom.websiteGoLivePreflight.innerHTML=result.ready?'<strong>Ready to launch</strong><br>The production domain is available, and the Krystal account and retained automation access are ready. The full preflight will run again before any change.':`<strong>Not ready</strong><br>${escapeHtml((result.issues||[]).join(' '))}`; setWebsiteLaunchStage(2); }
        catch(error){setFormStatus(dom.websiteGoLiveStatus,getErrorMessage(error,'Unable to check launch readiness.'),true);} finally { preflight.disabled=false; }
    }
    if (back) setWebsiteLaunchStage(1);
    if (check) { check.disabled=true; try { await refreshWebsiteLaunch(true); } catch(error){setFormStatus(dom.websiteGoLiveStatus,getErrorMessage(error,'Unable to resume launch.'),true);} finally { check.disabled=false; } }
    if (finish) { closeWebsiteGoLive(); await loadWebsiteDetail(state.currentWebsite.id); }
});
if (dom.websiteGoLiveForm) dom.websiteGoLiveForm.addEventListener('submit', async event => {
    event.preventDefault(); const submit=dom.websiteGoLiveForm.querySelector('button[type="submit"]'); submit.disabled=true;
    try { const data=new FormData(dom.websiteGoLiveForm); const response=await api.post(`/api/websites/${state.currentWebsite.id}/go-live`,{production_domain:String(data.get('production_domain')||'').trim(),enable_indexing:data.get('enable_indexing')==='on',idempotency_key:crypto.randomUUID()}); renderWebsiteLaunch(response?.data?.data); window.setTimeout(()=>refreshWebsiteLaunch(false).catch(()=>{}),1200); }
    catch(error){setFormStatus(dom.websiteGoLiveStatus,getErrorMessage(error,'Unable to start launch.'),true);} finally { submit.disabled=false; }
});
document.querySelectorAll('[data-website-tab]').forEach((button) => button.addEventListener('click', () => {
    const tab = button.dataset.websiteTab;
    document.querySelectorAll('[data-website-tab]').forEach((item) => { item.classList.toggle('btn-primary', item === button); item.classList.toggle('btn-outline', item !== button); });
    document.querySelectorAll('[data-website-tab-panel]').forEach((panel) => { panel.hidden = panel.dataset.websiteTabPanel !== tab; });
}));
if (dom.websiteDetailProvisioning) dom.websiteDetailProvisioning.addEventListener('click', async (event) => {
    const reveal=event.target.closest('[data-reveal-website-credential]');
    if(reveal){reveal.disabled=true;try{await revealWebsiteCredential(reveal.dataset.revealWebsiteCredential||state.currentWebsite.id);await loadWebsiteDetail(state.currentWebsite.id);}catch(error){showToast(getErrorMessage(error,'Generated login is unavailable.'),true);}finally{reveal.disabled=false;}return;}
    const resetLogin=event.target.closest('[data-reset-wordpress-login]');
    if(resetLogin){resetLogin.disabled=true;try{if(await resetWebsiteCredential(resetLogin.dataset.resetWordpressLogin||state.currentWebsite.id)){await loadWebsiteDetail(state.currentWebsite.id);showToast('WordPress login reset. Reveal the new login once now.');}}catch(error){showToast(getErrorMessage(error,'WordPress login could not be reset.'),true);}finally{resetLogin.disabled=false;}return;}
    const launchButton=event.target.closest('[data-retry-launch]');
    if(launchButton){launchButton.disabled=true;try{await api.post(`/api/website-launches/${launchButton.dataset.retryLaunch}/retry`);await loadWebsiteDetail(state.currentWebsite.id);showToast('Launch resumed.');}catch(error){showToast(getErrorMessage(error,'Unable to resume launch.'),true);}finally{launchButton.disabled=false;}return;}
    const button=event.target.closest('[data-retry-provisioning]'); if(!button)return; button.disabled=true;
    try { await api.post(`/api/website-provisioning/${button.dataset.retryProvisioning}/retry`); await loadWebsiteDetail(state.currentWebsite.id); showToast('Provisioning resumed from the incomplete step.'); }
    catch(error){showToast(getErrorMessage(error,'Unable to retry provisioning.'),true);} finally{button.disabled=false;}
});
const closeWebsiteDelete=()=>{if(dom.websiteDeleteModal)dom.websiteDeleteModal.hidden=true;};
if(dom.websiteDeleteOpen)dom.websiteDeleteOpen.addEventListener('click',async()=>{
    if(!state.currentWebsite?.id)return; dom.websiteDeleteModal.hidden=false; dom.websiteDeleteConfirmation.value=''; if(dom.websiteDeleteForm?.elements.backup_confirmed)dom.websiteDeleteForm.elements.backup_confirmed.checked=false; if(dom.websiteDeleteForm?.elements.other_domains_confirmed)dom.websiteDeleteForm.elements.other_domains_confirmed.checked=false; if(dom.websiteDeleteOtherDomainsRow)dom.websiteDeleteOtherDomainsRow.hidden=true; dom.websiteDeleteSubmit.disabled=true; setFormStatus(dom.websiteDeleteStatus,'');
    try {
        const response=await api.get(`/api/websites/${state.currentWebsite.id}/deletion-preview`); const preview=response?.data?.data||{};
        dom.websiteDeleteModal.dataset.domain=preview.domain||'';
        dom.websiteDeleteHostingChoice.disabled=!preview.hosting_termination_allowed||!preview.hosting_termination_ready;
        const otherDomains=preview.hosting_account_other_domains||[];
        if(dom.websiteDeleteOtherDomainsRow) dom.websiteDeleteOtherDomainsRow.hidden=otherDomains.length===0;
        if(dom.websiteDeleteOtherDomainsText) dom.websiteDeleteOtherDomainsText.textContent=`I understand this hosting account also has ${otherDomains.length} other domain(s) — ${otherDomains.join(', ')} — that will be permanently removed along with it.`;
        const backup=preview.latest_known_backup_at?`${escapeHtml(formatDate(preview.latest_known_backup_at))} (${escapeHtml(preview.backup_status||'status unknown')})`:'Backup status cannot be verified';
        let hostingStatus;
        if (!preview.hosting_termination_allowed) hostingStatus=`<br><br><strong>Hosting deletion is blocked:</strong> ${escapeHtml((preview.blocking_reasons||[]).join(' '))}`;
        else if (!preview.hosting_termination_ready) hostingStatus=`<br><br><strong>Hosting deletion would fail if attempted:</strong> ${escapeHtml(preview.hosting_termination_not_ready_reason||'Live termination is currently disabled on this server.')}`;
        else hostingStatus='<br><br>Full hosting deletion passed the ownership and shared-account checks.';
        if (otherDomains.length) hostingStatus+=`<br><br><strong>Warning:</strong> This account also has other domains that will be removed too: ${escapeHtml(otherDomains.join(', '))}.`;
        dom.websiteDeletePreview.innerHTML=`<strong>Website:</strong> ${escapeHtml(preview.domain||'—')}<br><strong>Customer:</strong> ${escapeHtml(preview.customer||'—')}<br><strong>cPanel account:</strong> ${escapeHtml(preview.cpanel_username||'—')}<br><strong>Hosting:</strong> ${escapeHtml(preview.hosting_server||'—')}<br><br><strong>Latest known backup:</strong> ${backup}<br>${escapeHtml(preview.backup_warning||'')}${hostingStatus}`;
    }
    catch(error){setFormStatus(dom.websiteDeleteStatus,getErrorMessage(error,'Unable to run deletion checks.'),true);}
});
const updateWebsiteDeleteButton=()=>{const values=new FormData(dom.websiteDeleteForm);const full=values.get('deletion_type')==='hosting_and_crm';const domainMatches=dom.websiteDeleteConfirmation.value.trim().toLowerCase()===(dom.websiteDeleteModal.dataset.domain||'').trim().toLowerCase();const otherDomainsOk=dom.websiteDeleteOtherDomainsRow?.hidden!==false||dom.websiteDeleteForm.elements.other_domains_confirmed.checked;dom.websiteDeleteSubmit.textContent=full?'Permanently Delete Website & Hosting':'Remove Website from CRM';dom.websiteDeleteSubmit.disabled=!domainMatches||(full&&(!dom.websiteDeleteForm.elements.backup_confirmed.checked||!otherDomainsOk));};
if(dom.websiteDeleteConfirmation)dom.websiteDeleteConfirmation.addEventListener('input',updateWebsiteDeleteButton);
if(dom.websiteDeleteForm)dom.websiteDeleteForm.addEventListener('change',updateWebsiteDeleteButton);
if(dom.websiteDeleteClose)dom.websiteDeleteClose.addEventListener('click',closeWebsiteDelete);
if(dom.websiteDeleteCancel)dom.websiteDeleteCancel.addEventListener('click',closeWebsiteDelete);
if(dom.websiteDeleteForm)dom.websiteDeleteForm.addEventListener('submit',async(event)=>{
    event.preventDefault(); if(!state.currentWebsite?.id||dom.websiteDeleteSubmit.disabled)return;
    const values=new FormData(dom.websiteDeleteForm); const deletionType=values.get('deletion_type'); dom.websiteDeleteSubmit.disabled=true; setFormStatus(dom.websiteDeleteStatus,deletionType==='hosting_and_crm'?'Terminating the verified hosting account, then removing the CRM record…':'Removing the CRM record while leaving hosting online…');
    try { await api.post(`/api/websites/${state.currentWebsite.id}/delete`,{deletion_type:deletionType,confirmation:values.get('confirmation'),backup_confirmed:values.get('backup_confirmed')==='on',other_domains_confirmed:values.get('other_domains_confirmed')==='on',idempotency_key:crypto.randomUUID()}); closeWebsiteDelete(); showToast('Website deletion completed.'); setActiveView('websites'); await loadManagedWebsites(); }
    catch(error){setFormStatus(dom.websiteDeleteStatus,getErrorMessage(error,'Website deletion failed. Nothing else was removed.'),true); dom.websiteDeleteSubmit.disabled=false;}
});
if (dom.websiteAnalyticsForm) dom.websiteAnalyticsForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!state.currentWebsite?.id) return;
    const formData = new FormData(dom.websiteAnalyticsForm);
    const propertyId = String(formData.get('google_analytics_property_id') || '').trim();
    const dashboardUrl = String(formData.get('google_analytics_dashboard_url') || '').trim() || null;
    if (!propertyId) {
        setFormStatus(dom.websiteAnalyticsStatus, 'Enter a GA4 property ID first.', true);
        return;
    }
    setFormStatus(dom.websiteAnalyticsStatus, 'Saving and verifying access…');
    try {
        const response = await api.post(`/api/websites/${state.currentWebsite.id}/analytics/connect`, {
            property_id: propertyId,
            dashboard_url: dashboardUrl,
        });
        const result = response?.data?.data || {};
        const driverNote = result.driver === 'mock' ? ' ⚠ Sample data — the server is running the mock analytics driver, not live Google Analytics.' : '';
        setFormStatus(dom.websiteAnalyticsStatus, (result.connected ? 'Connected. Backfilling traffic history…' : (result.last_error || 'Saved, but access could not be confirmed.')) + driverNote, !result.connected || Boolean(driverNote));
        await loadWebsiteDetail(state.currentWebsite.id);
    } catch (error) {
        // A 422 means Google refused access: the server sends the reason and the fix in data.last_error
        const refused = error?.response?.status === 422 ? error.response.data?.data?.last_error : '';
        setFormStatus(dom.websiteAnalyticsStatus, refused || getErrorMessage(error, 'Unable to save Analytics link.'), true);
        if (refused) await loadWebsiteDetail(state.currentWebsite.id).catch(() => {});
    }
});
if (dom.websiteAnalyticsDisconnect) dom.websiteAnalyticsDisconnect.addEventListener('click', async () => {
    if (!state.currentWebsite?.id || !window.confirm('Stop syncing Google Analytics for this website? Stored history is kept.')) return;
    try {
        await api.delete(`/api/websites/${state.currentWebsite.id}/analytics`);
        await loadWebsiteDetail(state.currentWebsite.id);
    } catch (error) { showToast(getErrorMessage(error, 'Unable to disconnect Analytics.'), true); }
});
dom.websiteAnalyticsRange?.querySelectorAll('[data-analytics-range]').forEach((button) => button.addEventListener('click', () => {
    state.analyticsRange = button.dataset.analyticsRange;
    if (state.currentWebsite?.id) loadWebsiteAnalytics(state.currentWebsite.id);
}));
if (dom.websiteAnalyticsSync) dom.websiteAnalyticsSync.addEventListener('click', async () => {
    if (!state.currentWebsite?.id) return;
    dom.websiteAnalyticsSync.disabled = true;
    try {
        await api.post(`/api/websites/${state.currentWebsite.id}/analytics/sync`);
        showToast('Analytics sync queued. This can take a minute.');
        window.setTimeout(() => { if (state.currentWebsite?.id) loadWebsiteAnalytics(state.currentWebsite.id); }, 6000);
    } catch (error) {
        showToast(getErrorMessage(error, 'Could not queue the sync.'), true);
    } finally {
        dom.websiteAnalyticsSync.disabled = false;
    }
});
if (dom.websiteAnalyticsBackfill) dom.websiteAnalyticsBackfill.addEventListener('click', async () => {
    if (!state.currentWebsite?.id) return;
    if (!window.confirm('Rebuild the full traffic history for this website from Google Analytics? This re-pulls up to a year of data, overwrites everything currently stored (including any old sample data), and can take a minute or two.')) return;
    dom.websiteAnalyticsBackfill.disabled = true;
    setFormStatus(dom.websiteAnalyticsPanelStatus, 'Rebuilding full history from Google Analytics… this can take a minute or two.');
    try {
        const response = await api.post(`/api/websites/${state.currentWebsite.id}/analytics/backfill`);
        showToast(response?.data?.message || 'History rebuild queued.');
        // With QUEUE_CONNECTION=sync the rebuild has already finished by the time
        // this resolves; on a real queue it hasn't started yet, so a follow-up
        // reload after a delay picks it up either way.
        await loadWebsiteAnalytics(state.currentWebsite.id);
        window.setTimeout(() => { if (state.currentWebsite?.id) loadWebsiteAnalytics(state.currentWebsite.id); }, 20000);
    } catch (error) {
        setFormStatus(dom.websiteAnalyticsPanelStatus, getErrorMessage(error, 'Could not rebuild history.'), true);
    } finally {
        dom.websiteAnalyticsBackfill.disabled = false;
    }
});
if (dom.managedWebsiteForm) dom.managedWebsiteForm.addEventListener('submit', async (event) => {
    event.preventDefault(); setFormStatus(dom.managedWebsiteStatus, 'Saving…');
    const values = Object.fromEntries(new FormData(dom.managedWebsiteForm).entries());
    const submit=dom.managedWebsiteForm.querySelector('button[type="submit"]'); if(submit)submit.disabled=true;
    try {
        const enteredDomain=String(values.login_url||'').trim();
        let domain;
        try {
            const parsed=new URL(/^https?:\/\//i.test(enteredDomain)?enteredDomain:`https://${enteredDomain}`);
            if(!parsed.hostname)throw new Error();
            domain=parsed.hostname.toLowerCase();
        } catch(error) { throw new Error('Enter a valid domain, for example example.co.uk.'); }
        values.login_url=`https://${domain}`;
        const payload = { ...values, customer_id: Number(values.customer_id), platform: values.platform || (values.website_type === 'custom' ? 'custom' : values.website_type === 'wordpress' ? 'wordpress' : null), management_enabled: dom.managedWebsiteForm.elements.management_enabled.checked, hosting_enabled: dom.managedWebsiteForm.elements.hosting_enabled.checked };
        let response;
        if (dom.managedWebsiteForm.elements.create_cpanel_account?.checked) {
            const server=state.hostingOptions.servers.find(item=>Number(item.id)===Number(values.hosting_server_id)); const packageItem=(server?.packages||[]).find(item=>Number(item.id)===Number(values.hosting_package_id));
            if(!server||!packageItem)throw new Error('Select a hosting provider and package.');
            if(!window.confirm(`Create website for ${domain}?\n\nCustomer: ${dom.managedWebsiteCustomer?.selectedOptions[0]?.textContent||''}\nHosting: ${server.name}\nPackage: ${packageItem.name}\nAction: Create cPanel account${values.website_type==='wordpress'?' and prepare WordPress':values.website_type==='custom'?' and write the custom code site settings':''}.`))return;
            response=await api.post('/api/website-provisioning',{customer_id:Number(values.customer_id),name:values.name,domain,environment:values.environment,hosting_server_id:Number(values.hosting_server_id),hosting_package_id:Number(values.hosting_package_id),wordpress_profile_id:values.wordpress_profile_id?Number(values.wordpress_profile_id):null,website_type:values.website_type,options:{install_agent:true,enable_monitoring:true,initial_check:true},idempotency_key:crypto.randomUUID()});
        } else response = await api.post('/api/websites', payload);
        const token = response?.data?.agent_token;
        dom.managedWebsiteForm.reset(); dom.managedWebsiteForm.elements.management_enabled.checked = true;
        setFormStatus(dom.managedWebsiteStatus, token ? `Saved. Copy this agent token now: ${token}` : 'Website created. Open its details to review provisioning progress.', 'success'); await Promise.all([loadManagedWebsites(),loadHostingOptions()]);
    } catch (error) { setFormStatus(dom.managedWebsiteStatus, getErrorMessage(error,error?.message||'Unable to save website.'), true); }
    finally { if(submit)submit.disabled=false; }
});

if (invoiceTables.portal) {
    invoiceTables.portal.addEventListener('click', handlePortalInvoiceAction);
}

if (dom.portalProposalsRefresh) {
    dom.portalProposalsRefresh.addEventListener('click', loadPortalProposals);
}

if (dom.portalProposals) {
    dom.portalProposals.addEventListener('click', handlePortalProposalAction);
}

if (dom.portalFormsRefresh) {
    dom.portalFormsRefresh.addEventListener('click', loadPortalForms);
}

if (dom.portalFormsTable) {
    dom.portalFormsTable.addEventListener('click', (event) => {
        const button = event.target.closest('[data-action="open-portal-form"]');
        if (button) openPortalForm(Number(button.dataset.id));
    });
}

if (dom.portalCustomerForm) {
    dom.portalCustomerForm.addEventListener('submit', handlePortalCustomerFormSubmit);
}

if (dom.portalFormClose) {
    dom.portalFormClose.addEventListener('click', closePortalFormModal);
}

if (dom.portalFormPanel) {
    dom.portalFormPanel.addEventListener('click', (event) => {
        if (event.target === dom.portalFormPanel) closePortalFormModal();
    });
}

emailMarketing = initEmailMarketing({ api, showToast, escapeHtml, formatDate, getErrorMessage, setFormStatus, setActiveView, resetTable, buildQuery, debounce });
initializeInvoiceForm();
initializeNavigation();
applyStoredTheme();
initializePasswordResetMode();
applyMonthlyFinanceBoxVisibility();
applyDashboardTileVisibility();
renderSubscriptionMonths();
updateCustomerArchiveControls();
updateJobArchiveControls();
loadSession();
