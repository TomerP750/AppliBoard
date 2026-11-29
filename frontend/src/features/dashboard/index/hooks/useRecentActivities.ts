import { useQuery } from "@tanstack/react-query";
import activityService, { type AllActivitiesParams } from "../api/activityService";

export const activityQueryKeys = {
    all: ["activities"] as const,
    list: (params: AllActivitiesParams) => ["activities", params] as const,
};

const ONE_MINUTE_MS = 1000 * 60;

/** The latest activities of the signed-in user, newest first. */
export function useRecentActivities(size: number) {
    const params: AllActivitiesParams = { page: 0, size };

    return useQuery({
        queryKey: activityQueryKeys.list(params),
        queryFn: () => activityService.allActivities(params),
        staleTime: ONE_MINUTE_MS,
    });
}
