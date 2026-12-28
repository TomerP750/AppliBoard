import { toTitleCase } from "../../../../shared/util/toTitleCase";
import { Status } from "../../applications/models/Status";

type PipelineBarsProps = {
    countByStatus: Record<Status, number>;
};

type PipelineStage = {
    status: Status;
    heightClassName: string;
    barClassName: string;
};

// The bars climb as an application moves forward. Rejected is outlined, so it doesn't rely on color alone.
const PIPELINE_STAGES: PipelineStage[] = [
    { status: Status.PENDING, heightClassName: "h-1/4", barClassName: "bg-brand-primary" },
    { status: Status.IN_PROGRESS, heightClassName: "h-1/2", barClassName: "bg-brand-secondary" },
    { status: Status.INTERVIEW_SCHEDULED, heightClassName: "h-3/4", barClassName: "bg-white" },
    // brand-accent is too dark on brand-ink, so this uses a lighter success green.
    { status: Status.ACCEPTED, heightClassName: "h-full", barClassName: "bg-emerald-400" },
    { status: Status.REJECTED, heightClassName: "h-1/4", barClassName: "border border-rose-300" },
];

/** Above this, single bars get too thin to see, so each stage becomes one block as wide as its share. */
const MAX_SINGLE_BARS = 60;

export function PipelineBars({ countByStatus }: PipelineBarsProps) {
    const totalCount = PIPELINE_STAGES.reduce((total, { status }) => total + countByStatus[status], 0);
    const showsSingleBars = totalCount <= MAX_SINGLE_BARS;

    return (
        <div className="flex flex-col gap-6">
            {/* The list below has the same numbers as text. */}
            <div aria-hidden="true" className="flex h-24 items-end gap-2 lg:gap-4">
                {PIPELINE_STAGES.filter(({ status }) => countByStatus[status] > 0).map(({ status, heightClassName, barClassName }) => (
                    <div
                        key={status}
                        className={`flex min-w-1 basis-0 gap-px sm:gap-0.5 lg:gap-1 ${heightClassName}`}
                        style={{ flexGrow: countByStatus[status] }}
                    >
                        {Array.from({ length: showsSingleBars ? countByStatus[status] : 1 }, (_, index) => (
                            <span key={index} className={`flex-1 ${barClassName}`} />
                        ))}
                    </div>
                ))}
            </div>

            <dl className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3 lg:grid-cols-5">
                {PIPELINE_STAGES.map(({ status, barClassName }) => (
                    <div key={status} className="flex flex-col-reverse justify-end gap-1">
                        <dt className="flex items-center gap-2 text-sm text-white/80">
                            <span aria-hidden="true" className={`size-2.5 shrink-0 ${barClassName}`} />
                            {toTitleCase(status)}
                        </dt>
                        <dd className="text-3xl font-semibold leading-none tracking-tight tabular-nums">{countByStatus[status]}</dd>
                    </div>
                ))}
            </dl>
        </div>
    );
}
