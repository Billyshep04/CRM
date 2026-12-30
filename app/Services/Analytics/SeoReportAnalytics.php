<?php

namespace App\Services\Analytics;

use App\Contracts\AnalyticsProvider;
use App\Models\Website;
use Illuminate\Support\Carbon;

/**
 * Turns a website's Google Analytics figures into the SEO report form's own fields, so a month can
 * be filled in with one click. Anything Google can't answer is left null and stays as typed.
 */
class SeoReportAnalytics
{
    public function __construct(private readonly AnalyticsProvider $provider) {}

    /**
     * @param  Carbon  $month  Any day in the report month, which must have at least one finished day.
     * @return array{fields: array<string, mixed>, filled: list<string>, notes: list<string>}|null  Null when Google has no data for the month.
     */
    public function pull(Website $website, Carbon $month): ?array
    {
        $month = $month->copy()->startOfMonth();
        $previous = $month->copy()->subMonth();
        $yesterday = Carbon::yesterday();
        $end = $month->copy()->endOfMonth()->min($yesterday);

        $report = $this->provider->fetchOrganicSearch(
            (string) $website->google_analytics_property_id,
            $month->copy()->subMonths(11)->toDateString(),
            $month->toDateString(),
            $end->toDateString(),
            $previous->toDateString(),
            $previous->copy()->endOfMonth()->toDateString(),
        );

        $months = $report['months'];
        if (($months[$month->format('Y-m')]['all_sessions'] ?? 0) === 0) {
            return null;
        }

        $firstMonth = array_key_first(array_filter($months, fn (array $row): bool => $row['all_sessions'] > 0));
        $figure = function (Carbon $for, string $metric) use ($months, $firstMonth): ?int {
            $key = $for->format('Y-m');

            // Before tracking began is unknown; a quiet month after that is a real zero.
            return $key < $firstMonth ? null : ($months[$key][$metric] ?? 0);
        };

        // Without any key events the site isn't tracking enquiries, so 0 would be misleading.
        $tracksEnquiries = array_sum(array_column($months, 'all_key_events')) > 0;
        $search = $report['search_console'];
        $pair = fn (string $key): array => ['current' => $search['current'][$key] ?? null, 'previous' => $search['previous'][$key] ?? null];

        $landingPages = [];
        foreach (array_slice($report['landing_pages']['current'], 0, 5, true) as $path => $sessions) {
            $landingPages[] = [
                'path' => mb_substr((string) $path, 0, 80),
                'sessions' => $sessions,
                'previous' => $report['landing_pages']['previous'][$path] ?? null,
            ];
        }

        $fields = [
            'metrics' => [
                'sessions' => ['current' => $figure($month, 'sessions'), 'previous' => $figure($previous, 'sessions')],
                'clicks' => $pair('clicks'),
                'impressions' => $pair('impressions'),
                'avg_position' => $pair('position'),
                'enquiries' => [
                    'current' => $tracksEnquiries ? $figure($month, 'key_events') : null,
                    'previous' => $tracksEnquiries ? $figure($previous, 'key_events') : null,
                ],
            ],
            // The ten months before last month, oldest first, matching the form.
            'traffic_history' => array_map(fn (int $back): ?int => $figure($month->copy()->subMonths($back), 'sessions'), range(11, 2)),
            'landing_pages' => $landingPages,
        ];

        $filled = ['organic sessions'];
        $notes = [];
        if ($firstMonth < $previous->format('Y-m')) {
            $filled[] = 'traffic history';
        }
        if ($landingPages !== []) {
            $filled[] = 'top landing pages';
        }
        if ($tracksEnquiries) {
            $filled[] = 'enquiries (key events from search)';
        } else {
            $notes[] = 'Enquiries were left alone because this website has no key events set up in Google Analytics.';
        }
        if ($search['current'] !== null) {
            $filled[] = 'search clicks, impressions and average position';
        } else {
            $notes[] = $search['problem'] !== null
                ? 'Search clicks, impressions and average position could not be pulled. Google said: "'.mb_substr($search['problem'], 0, 300).'"'
                : 'Google Analytics returned no search clicks, impressions or average position for '.$month->format('F Y').'. Check that Search Console is linked to this property and has data for that month.';
        }
        if ($end->isSameDay($yesterday) && ! $yesterday->isSameDay($month->copy()->endOfMonth())) {
            $notes[] = $month->format('F').' has not finished, so the figures run up to '.$end->format('j F').'.';
        }
        if ($firstMonth > $month->copy()->subMonths(11)->format('Y-m')) {
            $notes[] = 'Google Analytics only has data for this website from '.Carbon::parse($firstMonth.'-01')->format('F Y').'.';
        }
        if (AnalyticsDriver::current() === AnalyticsDriver::MOCK) {
            $notes[] = 'These are sample figures: this server is not connected to the real Google Analytics.';
        }

        return ['fields' => $fields, 'filled' => $filled, 'notes' => $notes];
    }
}
