import { timeAgo } from "../../../../shared/util/timeAgo";
import type { ActivityDto } from "../models/ActivityDto";
import { getIconFromActivityType } from "../utils/getIconFromActivityType";

interface ActivityRowProps {
    activity: ActivityDto;
}

export function ActivityRow({ activity }: ActivityRowProps) {
    const createdAt = new Date(activity.createdAt);

    return (
        <div className="flex items-start gap-3">
            <span aria-hidden="true" className="mt-0.5 shrink-0 text-zinc-500 dark:text-zinc-400">
                {getIconFromActivityType(activity.activityType)}
            </span>
            <div className="min-w-0">
                {/* Not clamped: the company name comes last in the message, so cutting it would hide the name. */}
                <p className="break-words text-sm text-zinc-800 dark:text-zinc-100">{activity.message}</p>
                <time dateTime={createdAt.toISOString()} className="mt-0.5 block text-xs text-zinc-600 dark:text-zinc-400">
                    {timeAgo(createdAt)}
                </time>
            </div>
        </div>
    );
}
