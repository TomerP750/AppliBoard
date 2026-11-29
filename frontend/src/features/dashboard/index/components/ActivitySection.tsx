import { RotateCcw } from "lucide-react";
import { Button } from "../../../../shared/ui/Button";
import { useRecentActivities } from "../hooks/useRecentActivities";
import { ActivityRow } from "./ActivityRow";

const MAX_ACTIVITY_COUNT = 10;
const SKELETON_ROW_COUNT = 4;

// About 4 rows tall; the rest scroll inside the card so the page itself doesn't grow.
const rowsContainerClassName = "max-h-60 divide-y divide-zinc-100 overflow-y-auto dark:divide-white/5";

function ActivitySkeleton() {
    return (
        <ul aria-hidden="true" className={rowsContainerClassName}>
            {Array.from({ length: SKELETON_ROW_COUNT }, (_, index) => (
                <li key={index} className="flex items-start gap-3 px-5 py-3">
                    <span className="h-8 w-8 shrink-0 animate-pulse rounded-full bg-zinc-100 dark:bg-white/10" />
                    <span className="flex-1 space-y-2 pt-1">
                        <span className="block h-3 w-4/5 animate-pulse rounded bg-zinc-100 dark:bg-white/10" />
                        <span className="block h-2.5 w-1/4 animate-pulse rounded bg-zinc-100 dark:bg-white/10" />
                    </span>
                </li>
            ))}
        </ul>
    );
}

export function ActivitySection() {

    const { data: activities, isLoading, isError, refetch, isFetching } = useRecentActivities(MAX_ACTIVITY_COUNT);
    const activitiesList = activities?.content ?? [];

    return (
        <section
            aria-labelledby="recent-activity-heading"
            aria-busy={isLoading}
            className="flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-white/10 dark:bg-dark-surface"
        >
            <header className="border-b border-zinc-200 px-5 py-4 dark:border-white/10">
                <h2 id="recent-activity-heading" className="text-base font-semibold text-zinc-900 dark:text-white">
                    Recent activity
                </h2>
            </header>

            {isLoading ? (
                <ActivitySkeleton />
            ) : isError ? (
                <div role="alert" className="flex flex-col items-center gap-3 px-5 py-8 text-center">
                    <p className="text-sm text-zinc-600 dark:text-zinc-400">Couldn't load your recent activity.</p>
                    <Button
                        variant="secondary"
                        size="sm"
                        loading={isFetching}
                        leftIcon={<RotateCcw size={14} aria-hidden="true" />}
                        onClick={() => refetch()}
                    >
                        Try again
                    </Button>
                </div>
            ) : activitiesList.length === 0 ? (
                <p className="px-5 py-8 text-center text-sm text-zinc-500 dark:text-zinc-400">
                    No activity yet. Adding, editing or deleting an application shows up here.
                </p>
            ) : (
                <ol className={rowsContainerClassName}>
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
