import { ArrowRightIcon, CheckCircle2, RotateCcw } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "../../../../shared/ui/Button";
import { useFollowUpApplications } from "../hooks/useFollowUpApplications";
import type { FollowUpApplication } from "../models/FollowUpApplication";
import { pluralize } from "../utils/pluralize";

// Opens the Applications page with the "Needs Follow-Up Only" filter already on.
const STALE_APPLICATIONS_PATH = "/dashboard/applications?stale=true";
const SKELETON_ROW_COUNT = 3;
/** Mirrors StaleApplicationPolicy.STALE_AFTER on the backend. */
const STALE_AFTER_DAYS = 14;

const columnHeaderClassName = "py-2.5 text-xs font-medium text-zinc-600 dark:text-zinc-400";

function FollowUpRow({ application }: { application: FollowUpApplication }) {
    const { companyName, position, daysSinceUpdate } = application;
    // Without a date we still know it's stale, so show the minimum instead of a number we don't have.
    const lastUpdateLabel = daysSinceUpdate === null
        ? `${STALE_AFTER_DAYS}+ days ago`
        : `${pluralize(daysSinceUpdate, "day", "days")} ago`;

    return (
        <tr>
            <th scope="row" className="py-3.5 pr-4 font-normal">
                <span className="block truncate font-semibold text-zinc-950 dark:text-zinc-50" title={companyName}>
                    {companyName}
                </span>
                {/* On small screens the role moves under the company so the row doesn't get squeezed. */}
                <span className="block truncate text-zinc-600 sm:hidden dark:text-zinc-400">{position}</span>
            </th>
            <td className="hidden truncate py-3.5 pr-4 text-zinc-700 sm:table-cell dark:text-zinc-300">{position}</td>
            <td className="py-3.5 text-right font-semibold tabular-nums text-amber-700 dark:text-amber-300">{lastUpdateLabel}</td>
        </tr>
    );
}

function FollowUpTable({ applications }: { applications: FollowUpApplication[] }) {
    return (
        <table aria-labelledby="follow-up-heading" className="w-full table-fixed text-left text-sm">
            <thead>
                <tr className="border-b border-zinc-200 dark:border-white/10">
                    <th scope="col" className={`${columnHeaderClassName} pr-4`}>Company</th>
                    <th scope="col" className={`${columnHeaderClassName} hidden w-1/4 pr-4 sm:table-cell`}>Role</th>
                    <th scope="col" className={`${columnHeaderClassName} w-28 text-right`}>Last update</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 dark:divide-white/10">
                {applications.map((application) => (
                    <FollowUpRow key={application.id} application={application} />
                ))}
            </tbody>
        </table>
    );
}

function FollowUpSkeleton() {
    return (
        <ul aria-hidden="true" className="divide-y divide-zinc-200 dark:divide-white/10">
            {Array.from({ length: SKELETON_ROW_COUNT }, (_, index) => (
                <li key={index} className="flex items-center justify-between gap-4 py-4">
                    <span className="h-3 w-2/5 animate-pulse rounded bg-zinc-100 motion-reduce:animate-none dark:bg-white/10" />
                    <span className="h-3 w-16 animate-pulse rounded bg-zinc-100 motion-reduce:animate-none dark:bg-white/10" />
                </li>
            ))}
        </ul>
    );
}

type FollowUpListProps = {
    /** The user hasn't added any application, which is different from being caught up. */
    hasNoApplications: boolean;
};

export function FollowUpList({ hasNoApplications }: FollowUpListProps) {
    const { data, isPending, isError, refetch, isFetching } = useFollowUpApplications();
    const applications = data?.applications ?? [];
    const totalCount = data?.totalCount ?? 0;

    return (
        <section aria-labelledby="follow-up-heading" aria-busy={isPending}>
            <header className="flex min-h-11 items-center justify-between gap-3 border-b-2 border-zinc-900 pb-2 dark:border-zinc-300">
                <h2 id="follow-up-heading" className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-white">
                    {totalCount > 0 ? `${pluralize(totalCount, "needs", "need")} a follow-up` : "Needs follow-up"}
                </h2>
                <Link
                    to={STALE_APPLICATIONS_PATH}
                    className="inline-flex min-h-11 shrink-0 items-center gap-1 rounded-md px-2 text-sm font-medium text-brand-primary-strong hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary dark:text-brand-secondary"
                >
                    View all
                    <ArrowRightIcon size={15} aria-hidden="true" />
                </Link>
            </header>

            {isPending ? (
                <FollowUpSkeleton />
            ) : isError ? (
                <div role="alert" className="flex flex-col items-start gap-3 py-6">
                    <p className="text-sm text-zinc-600 dark:text-zinc-400">Couldn't load the applications that need a follow-up.</p>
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
            ) : hasNoApplications ? (
                <p className="py-6 text-sm text-zinc-600 dark:text-zinc-400">
                    Applications with no update for {STALE_AFTER_DAYS} days show up here.
                </p>
            ) : applications.length === 0 ? (
                <div className="flex items-start gap-3 py-6">
                    <CheckCircle2 size={20} aria-hidden="true" className="shrink-0 text-emerald-600 dark:text-emerald-300" />
                    <div>
                        <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">You're all caught up</p>
                        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">Every application was updated in the last {STALE_AFTER_DAYS} days.</p>
                    </div>
                </div>
            ) : (
                <FollowUpTable applications={applications} />
            )}
        </section>
    );
}
