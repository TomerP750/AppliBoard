import { queryOptions, useQuery } from "@tanstack/react-query";
import analyticsService from "../api/analyticsService";

/** Shared, so every screen uses one cache entry. The application modals invalidate ["analytics"] after each change. */
export const analyticsQueryOptions = queryOptions({
    queryKey: ["analytics"],
    queryFn: () => analyticsService.getAnalytics(),
});

/** Totals and counts per status. */
export function useAnalytics() {
    return useQuery(analyticsQueryOptions);
}
