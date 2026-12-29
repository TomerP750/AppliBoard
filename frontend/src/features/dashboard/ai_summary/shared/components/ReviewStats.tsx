import { TrendBadge } from "../../current/components/TrendBadge";
import type { WeeklyReviewDto } from "../../current/models/WeeklyReviewDto";

type ReviewStatsProps = {
    review: WeeklyReviewDto;
};

const numberClassName = "font-semibold tabular-nums text-zinc-950 dark:text-white";

/** The numbers of one week in a single line, for the current review and the history. */
export function ReviewStats({ review }: ReviewStatsProps) {
    const { totalApplications, activeDays, longestStreak, trend } = review;

    return (
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-zinc-600 dark:text-zinc-400">
            <span>
                <span className={numberClassName}>{totalApplications}</span>{" "}
                {totalApplications === 1 ? "application" : "applications"}
            </span>
            <span>
                <span className={numberClassName}>{activeDays}</span> of 7 days active
            </span>
            <span>
                Best streak{" "}
                <span className={numberClassName}>{longestStreak} {longestStreak === 1 ? "day" : "days"}</span>
            </span>
            <TrendBadge trend={trend} />
        </div>
    );
}
