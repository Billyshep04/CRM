<?php

namespace App\Http\Controllers;

use App\Exceptions\AnalyticsMisconfiguredException;
use App\Models\Website;
use App\Services\Analytics\SeoReportAnalytics;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Log;
use Throwable;

/**
 * "Pull Data" on the SEO report form. Only reads: nothing is saved until the report is.
 */
class SeoReportAnalyticsController extends Controller
{
    public function websites(): JsonResponse
    {
        $websites = Website::query()
            ->where('google_analytics_enabled', true)
            ->whereNotNull('google_analytics_property_id')
            ->where('google_analytics_property_id', '!=', '')
            ->orderBy('name')
            ->get(['id', 'customer_id', 'name', 'domain', 'current_domain']);

        return response()->json(['data' => $websites->map(fn (Website $website): array => [
            'id' => $website->id,
            'customer_id' => $website->customer_id,
            'name' => $website->name ?: ($website->current_domain ?: $website->domain),
            'domain' => $website->current_domain ?: $website->domain,
        ])]);
    }

    public function show(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'website_id' => ['required', 'integer'],
            'month' => ['required', 'date_format:Y-m'],
        ]);

        $website = Website::query()->findOrFail($validated['website_id']);
        if (! $website->analyticsConfigured()) {
            return response()->json(['message' => 'This website is not linked to Google Analytics.'], 422);
        }

        $month = Carbon::parse($validated['month'].'-01');
        if ($month->greaterThan(Carbon::yesterday())) {
            return response()->json(['message' => 'There is no data for '.$month->format('F Y').' yet.'], 422);
        }

        try {
            // Resolved inside the try: a wrong ANALYTICS_DRIVER throws while the provider is built.
            $data = app(SeoReportAnalytics::class)->pull($website, $month);
        } catch (Throwable $exception) {
            Log::error('SEO report data pull failed.', ['website_id' => $website->id, 'exception' => $exception->getMessage()]);

            return response()->json(['message' => $exception instanceof AnalyticsMisconfiguredException
                ? 'Analytics is not configured correctly on this server. An administrator needs to check the ANALYTICS_DRIVER setting.'
                : 'Google Analytics could not be read for this website. Check its Analytics connection on the website page, then try again.'], 502);
        }

        return $data === null
            ? response()->json(['message' => 'Google Analytics has no visits recorded for this website in '.$month->format('F Y').'.'], 422)
            : response()->json(['data' => $data]);
    }
}
