import { useQuery } from "@tanstack/react-query";
import { analyticsQueryOptions } from "../../analytics/hooks/useAnalytics";
import type { AnalyticsDto } from "../../analytics/models/AnalyticsDto";

// Module-level so React Query can keep the selected result between renders.
function selectCountByStatus(analytics: AnalyticsDto) {
    return analytics.countByStatus;
}

/** How many applications the user has in each status, reusing the analytics query and cache. */
export function useStatusCounts() {
    return useQuery({ ...analyticsQueryOptions, select: selectCountByStatus });
}
