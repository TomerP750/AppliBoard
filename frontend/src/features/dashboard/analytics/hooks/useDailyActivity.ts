import { useQuery } from "@tanstack/react-query";
import analyticsService, { type DailyActivityParams } from "../api/analyticsService";
import type { AnalyticsRange } from "../models/AnalyticsRange";

const userTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

/**
 * Sent and responses per day for the range. Under the "analytics" key, so the
 * application modals' invalidation of ["analytics"] refreshes it too.
 */
export function useDailyActivity(range: AnalyticsRange) {
    const params: DailyActivityParams = { range, timeZone: userTimeZone };

    return useQuery({
        queryKey: ["analytics", "activity", params],
        queryFn: () => analyticsService.getDailyActivity(params),
        placeholderData: (previousData) => previousData,
    });
}
