import { ClockAlertIcon, SendIcon } from "lucide-react";
import type { DayOfWeek } from "../../analytics/models/AnalyticsDto";

type DashboardGreetingProps = {
    firstName?: string;
    sentThisWeekCount: number;
    /** Undefined while loading or after an error; the pill is hidden instead of showing a wrong 0. */
    followUpCount?: number;
    sentByDay: Record<DayOfWeek, number>;
};

// Same order as Date.getDay(), so index 0 is Sunday.
const WEEK_DAYS: { day: DayOfWeek; label: string; shortLabel: string }[] = [
    { day: "SUNDAY", label: "Sunday", shortLabel: "S" },
    { day: "MONDAY", label: "Monday", shortLabel: "M" },
    { day: "TUESDAY", label: "Tuesday", shortLabel: "T" },
    { day: "WEDNESDAY", label: "Wednesday", shortLabel: "W" },
    { day: "THURSDAY", label: "Thursday", shortLabel: "T" },
    { day: "FRIDAY", label: "Friday", shortLabel: "F" },
    { day: "SATURDAY", label: "Saturday", shortLabel: "S" },
];

const MIN_BAR_HEIGHT_PERCENT = 6;

const summaryPillClassName =
    "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-medium ring-1 ring-inset";

function getGreetingForHour(hour: number) {
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
}

function pluralize(count: number, singular: string, plural: string) {
    return `${count} ${count === 1 ? singular : plural}`;
}

function WeekSentChart({ sentByDay, todayIndex }: { sentByDay: Record<DayOfWeek, number>; todayIndex: number }) {
    const highestDayCount = Math.max(...WEEK_DAYS.map(({ day }) => sentByDay[day]), 0);

    return (
        <figure className="shrink-0">
            <figcaption className="text-xs font-medium uppercase tracking-wide text-white/80">This week</figcaption>

            <ul className="sr-only">
                {WEEK_DAYS.map(({ day, label }) => (
                    <li key={day}>{label}: {pluralize(sentByDay[day], "application", "applications")}</li>
                ))}
            </ul>

            <div aria-hidden="true" className="mt-3 flex items-end gap-2">
                {WEEK_DAYS.map(({ day, shortLabel }, index) => {
                    const count = sentByDay[day];
                    const heightPercent = highestDayCount === 0
                        ? MIN_BAR_HEIGHT_PERCENT
                        : Math.max((count / highestDayCount) * 100, MIN_BAR_HEIGHT_PERCENT);
                    const isToday = index === todayIndex;

                    return (
                        <div key={day} className="flex w-6 flex-col items-center gap-1.5">
                            <div className="flex h-20 w-full items-end">
                                <div
                                    className={`w-full rounded-t-md ${isToday ? "bg-white" : "bg-white/30"}`}
                                    style={{ height: `${heightPercent}%` }}
                                />
                            </div>
                            <span className={`text-xs ${isToday ? "font-semibold text-white" : "text-white/80"}`}>{shortLabel}</span>
                        </div>
                    );
                })}
            </div>
        </figure>
    );
}

export function DashboardGreeting({ firstName, sentThisWeekCount, followUpCount, sentByDay }: DashboardGreetingProps) {
    const now = new Date();
    const greeting = getGreetingForHour(now.getHours());

    return (
        <section className="flex flex-col gap-6 rounded-2xl bg-linear-to-br from-brand-primary-strong to-indigo-700 p-6 text-white shadow-sm sm:flex-row sm:items-end sm:justify-between sm:p-8">
            <div className="min-w-0">
                <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                    {firstName ? `${greeting}, ${firstName}` : greeting}
                </h1>
                <p className="mt-1 text-sm text-white/80">Here's where your job search stands today.</p>

                <div className="mt-5 flex flex-wrap gap-2">
                    <span className={`${summaryPillClassName} bg-white/15 ring-white/20`}>
                        <SendIcon size={14} aria-hidden="true" />
                        {pluralize(sentThisWeekCount, "application", "applications")} sent this week
                    </span>
                    {followUpCount !== undefined && (
                        <span className={`${summaryPillClassName} ${followUpCount > 0 ? "bg-amber-300/20 text-amber-50 ring-amber-200/40" : "bg-white/15 ring-white/20"}`}>
                            <ClockAlertIcon size={14} aria-hidden="true" />
                            {followUpCount > 0
                                ? `${pluralize(followUpCount, "needs", "need")} a follow-up`
                                : "Nothing needs a follow-up"}
                        </span>
                    )}
                </div>
            </div>

            <WeekSentChart sentByDay={sentByDay} todayIndex={now.getDay()} />
        </section>
    );
}
