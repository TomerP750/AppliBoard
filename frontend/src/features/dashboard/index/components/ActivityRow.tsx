import { timeAgo } from "../../../../shared/util/timeAgo";
import type { ActivityDto } from "../models/ActivityDto";
import { ActivityType } from "../models/ActivityType";
import { getIconFromActivityType } from "../utils/getIconFromActivityType";

interface ActivityRowProps {
    activity: ActivityDto;
}

const activityIconClassNames: Record<ActivityType, string> = {
    [ActivityType.CREATED]: "bg-emerald-500/10 text-emerald-600 dark:bg-emerald-400/10 dark:text-emerald-300",
    [ActivityType.UPDATED]: "bg-sky-500/10 text-sky-600 dark:bg-sky-400/10 dark:text-sky-300",
    [ActivityType.DELETED]: "bg-rose-500/10 text-rose-600 dark:bg-rose-400/10 dark:text-rose-300",
};

export function ActivityRow({ activity }: ActivityRowProps) {
    const createdAt = new Date(activity.createdAt);

    return (
        <div className="flex items-start gap-3">
            <span aria-hidden="true" className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${activityIconClassNames[activity.activityType]}`}>
                {getIconFromActivityType(activity.activityType)}
            </span>
            <div className="min-w-0">
                <p className="line-clamp-2 text-sm text-zinc-800 dark:text-zinc-100">{activity.message}</p>
                <time dateTime={createdAt.toISOString()} className="mt-0.5 block text-xs text-zinc-500 dark:text-zinc-400">
                    {timeAgo(createdAt)}
                </time>
            </div>
        </div>
    );
}
