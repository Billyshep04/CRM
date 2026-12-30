<?php

namespace App\Contracts;

use App\Services\Analytics\AnalyticsReport;

interface AnalyticsProvider
{
    /**
     * Pull a report for the inclusive date range (both dates as Y-m-d).
     *
     * @param  list<string>  $sections  Any of: series, totals, dimensions, key_events.
     *                                   Providers may return more than requested, never less.
     */
    public function fetchReport(
        string $propertyId,
        string $startDate,
        string $endDate,
        array $sections = ['series', 'totals', 'dimensions', 'key_events'],
    ): AnalyticsReport;

    /**
     * Organic search figures for an SEO report. Dates are inclusive Y-m-d strings.
     *
     * "months" is keyed by Y-m and leaves out months Google returned nothing for. Search Console
     * figures are null when Google gave none, with its reason in "problem" if it refused outright.
     *
     * @return array{
     *     months: array<string, array{sessions: int, key_events: int, all_sessions: int, all_key_events: int}>,
     *     landing_pages: array{current: array<string, int>, previous: array<string, int>},
     *     search_console: array{current: ?array{clicks: int, impressions: int, position: float}, previous: ?array{clicks: int, impressions: int, position: float}, problem: ?string}
     * }
     */
    public function fetchOrganicSearch(
        string $propertyId,
        string $historyStart,
        string $monthStart,
        string $monthEnd,
        string $previousStart,
        string $previousEnd,
    ): array;

    /**
     * Whether the configured credentials can read this property.
     */
    public function verifyAccess(string $propertyId): bool;

    /**
     * Why the last verifyAccess() call returned false, in plain English with the fix (null when unknown).
     */
    public function accessProblem(): ?string;

    /**
     * GA4 properties the configured credentials can see.
     *
     * @return list<array{property_id: string, display_name: string, account_name: ?string}>
     */
    public function listProperties(): array;
}
