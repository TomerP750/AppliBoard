import { useDailyActivity } from "../../analytics/hooks/useDailyActivity";
import type { DailyActivityDto } from "../../analytics/models/DailyActivityDto";
import { parseLocalDate } from "../../analytics/utils/parseLocalDate";
import { pluralize } from "../utils/pluralize";

const shortWeekdayFormat = new Intl.DateTimeFormat("en-US", { weekday: "short" });
const longWeekdayFormat = new Intl.DateTimeFormat("en-US", { weekday: "long" });

function WeekChart({ days }: { days: DailyActivityDto[] }) {
    const highestDayCount = Math.max(...days.map(({ sent }) => sent));

    return (
        <>
            <ul className="sr-only">
                {days.map(({ date, sent }) => (
                    <li key={date}>{longWeekdayFormat.format(parseLocalDate(date))}: {pluralize(sent, "application", "applications")}</li>
                ))}
            </ul>

            <div aria-hidden="true" className="grid grid-cols-7 gap-2 text-xs text-zinc-600 dark:text-zinc-400">
                {days.map(({ date, sent }, index) => {
                    // The range is oldest first and always ends today.
                    const isToday = index === days.length - 1;

                    return (
                        <div key={date} className={isToday ? "font-semibold text-zinc-950 dark:text-white" : ""}>
                            <div className="flex h-24 flex-col justify-end border-b border-zinc-400 dark:border-zinc-600">
                                {sent > 0 && (
                                    <>
                                        <span className="mb-1 tabular-nums">{sent}</span>
                                        {/* 75% leaves room for the number above the tallest bar. */}
                                        <span
                                            className={isToday ? "bg-brand-ink dark:bg-brand-secondary" : "bg-brand-primary"}
                                            style={{ height: `${(sent / highestDayCount) * 75}%` }}
                                        />
                                    </>
                                )}
                            </div>
                            <span className="mt-2 block">{isToday ? "Today" : shortWeekdayFormat.format(parseLocalDate(date))}</span>
                        </div>
                    );
                })}
            </div>
        </>
    );
}

/** Uses the daily activity endpoint because it counts days in the user's time zone, so "today" is always right. */
export function WeeklySentSection() {
    const { data: days, isError } = useDailyActivity("7d");
    const sentCount = days?.reduce((total, { sent }) => total + sent, 0);

    return (
        <section aria-labelledby="weekly-sent-heading" aria-busy={!days && !isError}>
            <h2 id="weekly-sent-heading" className="mb-4 text-lg font-semibold tracking-tight text-zinc-950 dark:text-white">
                {sentCount === undefined ? "Sent in the last 7 days" : `${sentCount} sent in the last 7 days`}
            </h2>

            {days ? (
                <WeekChart days={days} />
            ) : isError ? (
                <p role="alert" className="text-sm text-zinc-600 dark:text-zinc-400">
                    Couldn't load the last 7 days. Reload the page to try again.
                </p>
            ) : (
                <div aria-hidden="true" className="h-30 animate-pulse rounded-lg bg-zinc-100 motion-reduce:animate-none dark:bg-white/10" />
            )}
        </section>
    );
}
