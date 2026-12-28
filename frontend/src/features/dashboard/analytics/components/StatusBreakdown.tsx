import { Link } from "react-router-dom";
import { toTitleCase } from "../../../../shared/util/toTitleCase";
import { Status } from "../../applications/models/Status";

type StatusBreakdownProps = {
    countByStatus: Record<Status, number>;
};

// In the order an application moves forward, the same as on the dashboard.
const STATUS_ORDER = [
    Status.PENDING,
    Status.IN_PROGRESS,
    Status.INTERVIEW_SCHEDULED,
    Status.ACCEPTED,
    Status.REJECTED,
];

const keyFigureClassName = "text-4xl sm:text-5xl font-bold leading-none tracking-tight tabular-nums text-zinc-950 dark:text-white";
const keyFigureLabelClassName = "text-sm text-zinc-600 dark:text-zinc-400";

function formatShare(count: number, totalCount: number) {
    const percent = (count / totalCount) * 100;
    if (percent > 0 && percent < 1) return "<1%";
    if (percent > 99 && percent < 100) return ">99%";
    return `${Math.round(percent)}%`;
}

/** Totals, reply rate and how the applications split between the statuses. */
export function StatusBreakdown({ countByStatus }: StatusBreakdownProps) {
    const totalCount = STATUS_ORDER.reduce((total, status) => total + countByStatus[status], 0);

    if (totalCount === 0) {
        return (
            <section className="border-y border-zinc-200 py-8 dark:border-white/10">
                <h2 className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-white">No applications yet</h2>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                    Your totals and reply rate show up here after you add the first one.
                </p>
                <Link
                    to="/dashboard/applications"
                    className="mt-2 inline-flex min-h-11 items-center rounded-md text-sm font-medium text-brand-primary-strong hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary dark:text-brand-secondary"
                >
                    Go to applications
                </Link>
            </section>
        );
    }

    // Same rule as the backend: any status other than Pending means the company answered.
    const replyCount = totalCount - countByStatus[Status.PENDING];

    return (
        <section aria-label="Application totals" className="grid grid-cols-1 gap-x-14 gap-y-10 lg:grid-cols-3">
            <dl className="grid grid-cols-2 content-start gap-6 lg:grid-cols-1 lg:gap-8">
                <div className="flex flex-col-reverse justify-end gap-2">
                    <dt className={keyFigureLabelClassName}>{totalCount === 1 ? "application sent" : "applications sent"}</dt>
                    <dd className={keyFigureClassName}>{totalCount}</dd>
                </div>
                <div className="flex flex-col-reverse justify-end gap-2">
                    <dt className={keyFigureLabelClassName}>got a reply ({replyCount} of {totalCount})</dt>
                    <dd className={keyFigureClassName}>{formatShare(replyCount, totalCount)}</dd>
                </div>
            </dl>

            <div className="min-w-0 lg:col-span-2">
                <h2 className="border-b-2 border-zinc-900 pb-3 text-lg font-semibold tracking-tight text-zinc-950 dark:border-zinc-300 dark:text-white">
                    By status
                </h2>

                <ul className="divide-y divide-zinc-200 text-sm dark:divide-white/10">
                    {STATUS_ORDER.map((status) => (
                        // On small screens the bar moves to its own line under the label and the numbers.
                        <li
                            key={status}
                            className="grid grid-cols-[1fr_3rem_3.5rem] items-center gap-y-2 py-3.5 sm:grid-cols-[10rem_1fr_3rem_3.5rem]"
                        >
                            <span className="text-zinc-700 dark:text-zinc-300">{toTitleCase(status)}</span>
                            <span aria-hidden="true" className="col-span-3 row-start-2 h-3 bg-zinc-100 sm:col-span-1 sm:row-start-auto dark:bg-white/10">
                                <span
                                    className="block h-full bg-brand-primary"
                                    style={{ width: `${(countByStatus[status] / totalCount) * 100}%` }}
                                />
                            </span>
                            <span className="text-right font-semibold tabular-nums text-zinc-950 dark:text-white">{countByStatus[status]}</span>
                            <span className="text-right tabular-nums text-zinc-600 dark:text-zinc-400">
                                {formatShare(countByStatus[status], totalCount)}
                            </span>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
