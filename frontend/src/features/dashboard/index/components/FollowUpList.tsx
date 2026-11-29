import { ArrowRightIcon, CheckCircle2, ClockAlertIcon } from "lucide-react";
import { Link } from "react-router-dom";
import type { FollowUpApplication } from "../models/FollowUpApplication";

type FollowUpListProps = {
    applications: FollowUpApplication[];
};

const APPLICATIONS_PATH = "/dashboard/applications";

function FollowUpRow({ application }: { application: FollowUpApplication }) {
    const companyInitial = application.companyName.trim().charAt(0).toUpperCase() || "?";
    const staleLabel = `${application.daysSinceUpdate} ${application.daysSinceUpdate === 1 ? "day" : "days"} without an update`;

    return (
        <li className="flex items-center gap-4 px-5 py-3.5">
            <span
                aria-hidden="true"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-primary/10 text-sm font-semibold text-brand-primary-strong dark:bg-brand-primary/15 dark:text-indigo-300"
            >
                {companyInitial}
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

export function FollowUpList({ applications }: FollowUpListProps) {
    return (
        <section aria-labelledby="follow-up-heading" className="flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-white/10 dark:bg-dark-surface">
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
                    to={APPLICATIONS_PATH}
                    className="inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-1 text-sm font-medium text-brand-primary-strong hover:bg-brand-primary/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/40 dark:text-indigo-300"
                >
                    All applications
                    <ArrowRightIcon size={15} aria-hidden="true" />
                </Link>
            </header>

            {applications.length === 0 ? (
                <div className="flex flex-col items-center px-6 py-12 text-center">
                    <CheckCircle2 size={28} aria-hidden="true" className="text-emerald-600 dark:text-emerald-300" />
                    <p className="mt-3 text-sm font-semibold text-zinc-900 dark:text-zinc-50">You're all caught up</p>
                    <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">Every application was updated recently.</p>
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
