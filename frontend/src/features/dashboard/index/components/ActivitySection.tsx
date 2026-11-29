import { useQuery } from "@tanstack/react-query";
import activityService from "../api/activityService";
import { ActivityRow } from "./ActivityRow";
import type { ActivityDto } from "../models/ActivityDto";

const MAX_ACTIVITY_COUNT = 10;

export function ActivitySection() {

    const { data: activities } = useQuery({
        queryKey: ["activities"],
        queryFn: () => activityService.getActivities(),
        staleTime: 1000 * 60 * 1
    });

    const activitiesList: ActivityDto[] = activities?.content.slice(0, MAX_ACTIVITY_COUNT) ?? [];

    return (
        <section aria-labelledby="recent-activity-heading" className="flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-white/10 dark:bg-dark-surface">
            <header className="border-b border-zinc-200 px-5 py-4 dark:border-white/10">
                <h2 id="recent-activity-heading" className="text-base font-semibold text-zinc-900 dark:text-white">
                    Recent activity
                </h2>
            </header>

            {activitiesList.length === 0 ? (
                <p className="px-5 py-8 text-center text-sm text-zinc-500 dark:text-zinc-400">No recent activity yet.</p>
            ) : (
                // About 4 rows tall; the rest scroll inside the card so the page itself doesn't grow.
                <ol className="max-h-60 divide-y divide-zinc-100 overflow-y-auto dark:divide-white/5">
                    {activitiesList.map((activity) => (
                        <li key={activity.id} className="px-5 py-3">
                            <ActivityRow activity={activity} />
                        </li>
                    ))}
                </ol>
            )}
        </section>
    )
}
