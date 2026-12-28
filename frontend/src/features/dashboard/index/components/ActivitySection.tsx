import { RotateCcw } from "lucide-react";
import { Button } from "../../../../shared/ui/Button";
import { useRecentActivities } from "../hooks/useRecentActivities";
import { ActivityRow } from "./ActivityRow";

const MAX_ACTIVITY_COUNT = 10;
const SKELETON_ROW_COUNT = 4;

// The rest scroll inside the list so the page itself doesn't grow.
const rowsContainerClassName = "max-h-96 divide-y divide-zinc-200 overflow-y-auto dark:divide-white/10";

function ActivitySkeleton() {
    return (
        <ul aria-hidden="true" className={rowsContainerClassName}>
            {Array.from({ length: SKELETON_ROW_COUNT }, (_, index) => (
                <li key={index} className="space-y-2 py-3.5">
                    <span className="block h-3 w-4/5 animate-pulse rounded bg-zinc-100 motion-reduce:animate-none dark:bg-white/10" />
                    <span className="block h-2.5 w-1/4 animate-pulse rounded bg-zinc-100 motion-reduce:animate-none dark:bg-white/10" />
                </li>
            ))}
        </ul>
    );
}

export function ActivitySection() {

    const { data: activities, isPending, isError, refetch, isFetching } = useRecentActivities(MAX_ACTIVITY_COUNT);
    const activitiesList = activities?.content ?? [];

    return (
        <section aria-labelledby="recent-activity-heading" aria-busy={isPending}className="min-w-0">
            <header className="flex min-h-11 items-center border-b-2 border-zinc-900 pb-2 dark:border-zinc-300">
                <h2 id="recent-activity-heading" className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-white">
                    Recent activity
                </h2>
            </header>

            {isPending ? (
                <ActivitySkeleton />
            ) : isError ? (
                <div role="alert" className="flex flex-col items-start gap-3 py-6">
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
                <p className="py-6 text-sm text-zinc-600 dark:text-zinc-400">
                    No activity yet. Adding, editing or deleting an application shows up here.
                </p>
            ) : (
                <ol className={rowsContainerClassName}>
                    {activitiesList.map((activity) => (
                        <li key={activity.id} className="py-3.5 pr-2">
                            <ActivityRow activity={activity} />
                        </li>
                    ))}
                </ol>
            )}
        </section>
    )
}
