import { toTitleCase } from "../../../../shared/util/toTitleCase";
import { Status } from "../models/Status";

type StageStyle = {
    /** How many of the four bars are filled. */
    reachedBarCount: number;
    barClassName: string;
    labelClassName: string;
};

const BAR_HEIGHT_CLASS_NAMES = ["h-1/4", "h-1/2", "h-3/4", "h-full"];

// Rejected is outlined, so it doesn't rely on color alone.
const STAGE_STYLES: Record<Status, StageStyle> = {
    [Status.PENDING]: {
        reachedBarCount: 1,
        barClassName: "bg-brand-primary",
        labelClassName: "text-zinc-700 dark:text-zinc-300",
    },
    [Status.IN_PROGRESS]: {
        reachedBarCount: 2,
        barClassName: "bg-brand-primary",
        labelClassName: "font-semibold text-brand-primary-strong dark:text-brand-secondary",
    },
    [Status.INTERVIEW_SCHEDULED]: {
        reachedBarCount: 3,
        barClassName: "bg-brand-primary-strong dark:bg-brand-secondary",
        labelClassName: "font-semibold text-brand-primary-strong dark:text-brand-secondary",
    },
    [Status.ACCEPTED]: {
        reachedBarCount: 4,
        barClassName: "bg-brand-accent dark:bg-emerald-400",
        labelClassName: "font-semibold text-brand-accent dark:text-emerald-300",
    },
    [Status.REJECTED]: {
        reachedBarCount: 1,
        barClassName: "border border-rose-600 dark:border-rose-300",
        labelClassName: "text-rose-700 dark:text-rose-300",
    },
};

/** The status as four climbing bars. Decorative, so always show the status name next to it. */
export function StageBars({ status }: { status: Status }) {
    const { reachedBarCount, barClassName } = STAGE_STYLES[status];

    return (
        <span aria-hidden="true" className="flex h-4 shrink-0 items-end gap-0.5">
            {BAR_HEIGHT_CLASS_NAMES.map((heightClassName, index) => (
                <span
                    key={heightClassName}
                    className={`w-1 ${heightClassName} ${index < reachedBarCount ? barClassName : "bg-zinc-200 dark:bg-white/15"}`}
                />
            ))}
        </span>
    );
}

export function ApplicationStage({ status }: { status: Status }) {
    return (
        <span className="flex items-center gap-3">
            <StageBars status={status} />
            <span className={STAGE_STYLES[status].labelClassName}>{toTitleCase(status)}</span>
        </span>
    );
}
