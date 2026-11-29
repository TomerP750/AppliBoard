import { ArrowRightIcon, Building2Icon, CheckCircle2, ClockAlertIcon, RotateCcw } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "../../../../shared/ui/Button";
import { useFollowUpApplications } from "../hooks/useFollowUpApplications";
import type { FollowUpApplication } from "../models/FollowUpApplication";

// Opens the Applications page with the "Needs Follow-Up Only" filter already on.
const STALE_APPLICATIONS_PATH = "/dashboard/applications?stale=true";
const SKELETON_ROW_COUNT = 3;
/** Mirrors StaleApplicationPolicy.STALE_AFTER on the backend. */
const STALE_AFTER_DAYS = 14;

function FollowUpRow({ application }: { application: FollowUpApplication }) {
    const { daysSinceUpdate } = application;
    // Without a date we still know it's stale, so show the minimum instead of a number we don't have.
    const staleLabel = daysSinceUpdate === null
        ? `${STALE_AFTER_DAYS}+ days without an update`
        : `${daysSinceUpdate} ${daysSinceUpdate === 1 ? "day" : "days"} without an update`;

    return (
        <li className="flex items-center gap-4 px-5 py-3.5">
            <span
                aria-hidden="true"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-primary/10 text-sm font-semibold text-brand-primary-strong dark:bg-brand-primary/15 dark:text-indigo-300"
            >
                <Building2Icon size={18} strokeWidth={1.75} />
            </span>

            <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-zinc-900 dark:text-zinc-50" title={application.companyName}>
                    {application.companyName}
                </p>
                <p className="truncate text-sm text-zinc-500 dark:text-zinc-400">{application.position}</p>
                {/* On small screens the label moves under the role so the row doesn't get squeezed. */}
                <p className="mt-0.5 text-xs font-medium text-amber-700 sm:hidden dark:text-amber-300">{staleLabel}</p>
            </div>

            <span className="hidden shrink-0 items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-800 ring-1 ring-inset ring-amber-600/20 sm:inline-flex dark:bg-amber-400/10 dark:text-amber-300 dark:ring-amber-400/20">
                <ClockAlertIcon size={14} aria-hidden="true" />
                {staleLabel}
            </span>
        </li>
    );
}

function FollowUpSkeleton() {
    return (
        <ul aria-hidden="true" className="divide-y divide-zinc-100 dark:divide-white/5">
            {Array.from({ length: SKELETON_ROW_COUNT }, (_, index) => (
                <li key={index} className="flex items-center gap-4 px-5 py-3.5">
                    <span className="h-10 w-10 shrink-0 animate-pulse rounded-lg bg-zinc-100 dark:bg-white/10" />
                    <span className="flex-1 space-y-2">
                        <span className="block h-3 w-2/5 animate-pulse rounded bg-zinc-100 dark:bg-white/10" />
                        <span className="block h-2.5 w-1/4 animate-pulse rounded bg-zinc-100 dark:bg-white/10" />
                    </span>
                </li>
            ))}
        </ul>
    );
}

export function FollowUpList() {
    const { data, isLoading, isError, refetch, isFetching } = useFollowUpApplications();
    const applications = data?.applications ?? [];

    return (
        <section
            aria-labelledby="follow-up-heading"
            aria-busy={isLoading}
            className="flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-white/10 dark:bg-dark-surface"
        >
            <header className="flex items-center justify-between gap-3 border-b border-zinc-200 px-5 py-4 dark:border-white/10">
                <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-500/10 text-amber-600 dark:bg-amber-400/10 dark:text-amber-300">
                        <ClockAlertIcon size={18} aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                        <h2 id="follow-up-heading" className="text-base font-semibold text-zinc-900 dark:text-white">
                            Needs follow-up
                        </h2>
                        <p className="mt-0.5 text-sm text-zinc-500 dark:text-zinc-400">
                            Applications that haven't changed in a while
                        </p>
                    </div>
                </div>
                <Link
                    to={STALE_APPLICATIONS_PATH}
                    className="inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-1 text-sm font-medium text-brand-primary-strong hover:bg-brand-primary/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/40 dark:text-indigo-300"
                >
                    View all
                    <ArrowRightIcon size={15} aria-hidden="true" />
                </Link>
            </header>

            {isLoading ? (
                <FollowUpSkeleton />
            ) : isError ? (
                <div role="alert" className="flex flex-col items-center gap-3 px-6 py-10 text-center">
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
            ) : applications.length === 0 ? (
                <div className="flex flex-col items-center px-6 py-12 text-center">
                    <CheckCircle2 size={28} aria-hidden="true" className="text-emerald-600 dark:text-emerald-300" />
                    <p className="mt-3 text-sm font-semibold text-zinc-900 dark:text-zinc-50">You're all caught up</p>
                    <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">Every application was updated in the last {STALE_AFTER_DAYS} days.</p>
                </div>
            ) : (
                <ul className="divide-y divide-zinc-100 dark:divide-white/5">
                    {applications.map((application) => (
                        <FollowUpRow key={application.id} application={application} />
                    ))}
                </ul>
            )}
        </section>
    );
}
