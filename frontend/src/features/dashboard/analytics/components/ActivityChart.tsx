import { useMemo, useState, type ReactNode } from "react";
import { RotateCcw } from "lucide-react";
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Button } from "../../../../shared/ui/Button";
import { SegmentedControl, type SegmentedOption } from "../../../../shared/ui/SegmentedControl";
import { useDailyActivity } from "../hooks/useDailyActivity";
import type { AnalyticsRange } from "../models/AnalyticsRange";
import { chartAxisTick, chartCursorStyle, chartTooltipStyle } from "../utils/chartTheme";
import { parseLocalDate } from "../utils/parseLocalDate";

const RANGE_OPTIONS: SegmentedOption<AnalyticsRange>[] = [
    { value: "7d", label: "7 days" },
    { value: "30d", label: "30 days" },
];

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
        <section aria-labelledby="activity-chart-heading">
            <header className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b-2 border-zinc-900 pb-3 dark:border-zinc-300">
                <h2 id="activity-chart-heading" className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-white">
                    {shownDayCount > 0 ? `${totalSent} sent in the last ${shownDayCount} days` : "Activity"}
                </h2>
                <SegmentedControl options={RANGE_OPTIONS} value={range} onChange={setRange} ariaLabel="Time range" width="fit" />
            </header>

            <figure aria-busy={isLoading} className="h-72 text-zinc-500 dark:text-zinc-400">
                <figcaption className="sr-only">Applications sent and responses per day for the last {shownDayCount} days</figcaption>
                {isLoading ? (
                    <ChartMessage>Loading activity…</ChartMessage>
                ) : isError && !activity ? (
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
                            <Legend
                                iconType="square"
                                iconSize={10}
                                wrapperStyle={{ fontSize: 13 }}
                                // Recharts colors the text like the bar, which is too light to read at this size.
                                formatter={(name) => <span className="text-zinc-700 dark:text-zinc-300">{name}</span>}
                            />
                            <Bar name="Sent" dataKey="sent" fill="var(--color-brand-primary)" maxBarSize={48} />
                            <Bar name="Responses" dataKey="responses" fill="var(--chart-responses)" maxBarSize={48} />
                        </BarChart>
                    </ResponsiveContainer>
                )}
            </figure>
        </section>
    );
}
