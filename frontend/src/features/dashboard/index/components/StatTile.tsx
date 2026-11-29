import type { LucideIcon } from "lucide-react";

export type StatAccent = "neutral" | "indigo" | "sky" | "emerald";

type StatTileProps = {
    label: string;
    value: string;
    Icon: LucideIcon;
    accent: StatAccent;
    /** Short context shown next to the value, e.g. "got a reply". */
    hint?: string;
    /** 0–100. Draws a thin bar under the value, for values that are a share of a whole. */
    progressPercent?: number;
};

// Light mode uses -600 shades so icons and bars keep 3:1 contrast on white.
const accentClassNames: Record<StatAccent, { iconTile: string; bar: string }> = {
    neutral: {
        iconTile: "bg-zinc-100 text-zinc-600 dark:bg-white/5 dark:text-zinc-300",
        bar: "bg-zinc-600 dark:bg-zinc-300",
    },
    indigo: {
        iconTile: "bg-brand-primary/10 text-brand-primary-strong dark:bg-brand-primary/15 dark:text-indigo-300",
        bar: "bg-brand-primary-strong dark:bg-indigo-400",
    },
    sky: {
        iconTile: "bg-sky-500/10 text-sky-600 dark:bg-sky-400/10 dark:text-sky-300",
        bar: "bg-sky-600 dark:bg-sky-400",
    },
    emerald: {
        iconTile: "bg-emerald-500/10 text-emerald-600 dark:bg-emerald-400/10 dark:text-emerald-300",
        bar: "bg-emerald-600 dark:bg-emerald-400",
    },
};

export function StatTile({ label, value, Icon, accent, hint, progressPercent }: StatTileProps) {
    const { iconTile, bar } = accentClassNames[accent];
    const clampedProgressPercent = progressPercent === undefined
        ? undefined
        : Math.min(Math.max(progressPercent, 0), 100);

    return (
        <div className="flex items-center gap-4 rounded-xl border border-zinc-200 bg-white px-4 py-3.5 shadow-xs transition-shadow hover:shadow-md dark:border-white/10 dark:bg-dark-surface dark:shadow-none">
            <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${iconTile}`}>
                <Icon size={20} aria-hidden="true" />
            </span>

            <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-zinc-600 dark:text-zinc-400">{label}</p>
                <p className="flex items-baseline gap-2">
                    <span className="text-2xl font-semibold tracking-tight text-zinc-950 tabular-nums dark:text-white">
                        {value}
                    </span>
                    {hint && (
                        <span className="truncate text-xs text-zinc-500 dark:text-zinc-400">{hint}</span>
                    )}
                </p>

                {clampedProgressPercent !== undefined && (
                    <div aria-hidden="true" className="mt-1.5 h-1 overflow-hidden rounded-full bg-zinc-100 dark:bg-white/10">
                        <div className={`h-full rounded-full ${bar}`} style={{ width: `${clampedProgressPercent}%` }} />
                    </div>
                )}
            </div>
        </div>
    );
}
