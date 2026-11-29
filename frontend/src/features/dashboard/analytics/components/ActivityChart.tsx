import { useMemo, useState, type ReactNode } from "react";
import { RotateCcw } from "lucide-react";
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Button } from "../../../../shared/ui/Button";
import { SegmentedControl, type SegmentedOption } from "../../../../shared/ui/SegmentedControl";
import { useDailyActivity } from "../hooks/useDailyActivity";
import type { AnalyticsRange } from "../models/AnalyticsRange";
import { chartAxisTick, chartCursorStyle, chartTooltipStyle } from "../utils/chartTheme";

const RANGE_OPTIONS: SegmentedOption<AnalyticsRange>[] = [
    { value: "7d", label: "7 days" },
    { value: "30d", label: "30 days" },
];

/** "2026-11-29" as a local date. new Date("2026-11-29") would be UTC midnight and can show the day before. */
function parseLocalDate(isoDate: string) {
    const [year, month, day] = isoDate.split("-").map(Number);
    return new Date(year, month - 1, day);
}

const weekdayFormat = new Intl.DateTimeFormat("en-US", { weekday: "short" });
const monthDayFormat = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" });
const fullDayFormat = new Intl.DateTimeFormat("en-US", { weekday: "short", month: "short", day: "numeric" });

function ChartMessage({ children }: { children: ReactNode }) {
    return <div className="flex h-full flex-col items-center justify-center gap-3 text-center text-sm">{children}</div>;
}

/** Applications sent and responses per day, for the last 7 or 30 days. */
export function ActivityChart() {
    const [range, setRange] = useState<AnalyticsRange>("7d");
    const { data: activity, isLoading, isError, isFetching, refetch } = useDailyActivity(range);

    // Labels follow the data, not the toggle: while the new range loads, the previous days stay on screen.
    const chartData = useMemo(() => {
        const days = activity ?? [];
        const isWeekView = days.length <= 7;

        return days.map((day) => {
            const date = parseLocalDate(day.date);
            return {
                label: isWeekView ? weekdayFormat.format(date) : monthDayFormat.format(date),
                fullLabel: fullDayFormat.format(date),
                sent: day.sent,
                responses: day.responses,
            };
        });
    }, [activity]);

    const totalSent = chartData.reduce((total, day) => total + day.sent, 0);
    const shownDayCount = chartData.length;

    return (
        <section
            aria-labelledby="activity-chart-heading"
            className="rounded-xl border border-black/10 bg-white p-4 dark:border-white/10 dark:bg-dark-surface"
        >
            <header className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h2 id="activity-chart-heading" className="text-base font-semibold text-zinc-900 dark:text-white">Activity</h2>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">
                        {shownDayCount > 0 ? `${totalSent} sent in the last ${shownDayCount} days` : "Applications sent and responses per day"}
                    </p>
                </div>
                <SegmentedControl options={RANGE_OPTIONS} value={range} onChange={setRange} ariaLabel="Time range" width="fit" />
            </header>

            <figure aria-busy={isLoading} className="h-72 text-zinc-500 dark:text-zinc-400">
                <figcaption className="sr-only">Applications sent and responses per day for the last {shownDayCount} days</figcaption>
                {isLoading ? (
                    <ChartMessage>Loading activity…</ChartMessage>
                ) : isError ? (
                    <ChartMessage>
                        <span role="alert">Couldn't load your activity.</span>
                        <Button variant="secondary" size="sm" loading={isFetching} leftIcon={<RotateCcw size={14} aria-hidden="true" />} onClick={() => refetch()}>
                            Try again
                        </Button>
                    </ChartMessage>
                ) : (
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={chartData} margin={{ top: 8, right: 8 }} barGap={2}>
                            <CartesianGrid stroke="var(--chart-grid)" vertical={false} />
                            <XAxis dataKey="label" tickMargin={10} tickLine={false} axisLine={false} tick={chartAxisTick} minTickGap={12} />
                            <YAxis allowDecimals={false} tickLine={false} axisLine={false} tick={chartAxisTick} width={32} />
                            <Tooltip
                                cursor={chartCursorStyle}
                                contentStyle={chartTooltipStyle}
                                labelFormatter={(_, payload) => payload?.[0]?.payload.fullLabel ?? ""}
                            />
                            <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 13 }} />
                            <Bar name="Sent" dataKey="sent" fill="var(--color-brand-primary)" radius={[4, 4, 0, 0]} maxBarSize={32} />
                            <Bar name="Responses" dataKey="responses" fill="var(--color-brand-accent)" radius={[4, 4, 0, 0]} maxBarSize={32} />
                        </BarChart>
                    </ResponsiveContainer>
                )}
            </figure>
        </section>
    );
}
