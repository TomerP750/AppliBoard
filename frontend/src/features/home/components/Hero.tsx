import { ArrowRight } from "lucide-react";
import { NavLink } from "react-router-dom";
import darkModeLogo from "../../../assets/appliboard-logo-dark-mode.svg";

type PipelineStage = {
    label: string;
    barCount: number;
    heightClassName: string;
    barClassName: string;
};

// Illustration only, not real data: many applications start, few reach the last stage.
const PIPELINE_STAGES: PipelineStage[] = [
    { label: "Pending", barCount: 24, heightClassName: "h-[22%]", barClassName: "bg-brand-primary" },
    { label: "In progress", barCount: 8, heightClassName: "h-[46%]", barClassName: "bg-brand-secondary" },
    { label: "Interview", barCount: 4, heightClassName: "h-[72%]", barClassName: "bg-white" },
    { label: "Accepted", barCount: 2, heightClassName: "h-full", barClassName: "bg-emerald-400" },
];

/** Wide steps that climb like the bars. They overlap, so the background gets lighter with each step. */
function BackgroundSteps() {
    return (
        <div aria-hidden="true" className="absolute inset-0 -z-10">
            <div className="absolute bottom-0 left-[28%] right-0 h-[42%] bg-brand-primary/15" />
            <div className="absolute bottom-0 left-[54%] right-0 h-[72%] bg-brand-primary/15" />
            <div className="absolute bottom-0 left-[76%] right-0 h-full bg-brand-primary/15" />
        </div>
    );
}

function PipelineIllustration() {
    return (
        <div
            role="img"
            aria-label="Example job search, one bar per application: 24 pending, 8 in progress, 4 at the interview stage and 2 accepted"
            className="flex min-h-0 flex-col justify-end lg:col-start-1 lg:row-start-1"
        >
            {/* The bars take the height that's left, up to a maximum, so the hero never outgrows the screen. */}
            <div className="flex max-h-56 min-h-0 flex-1 items-end gap-2 sm:max-h-72 lg:max-h-[clamp(20rem,30vw,27rem)] lg:gap-4">
                {PIPELINE_STAGES.map(({ label, barCount, heightClassName, barClassName }) => (
                    <div
                        key={label}
                        className={`group/stage flex min-w-0 basis-0 flex-col gap-3 ${heightClassName}`}
                        style={{ flexGrow: barCount }}
                    >
                        <div className="flex flex-1 gap-0.5 sm:gap-1 lg:gap-2">
                            {Array.from({ length: barCount }, (_, index) => (
                                <span key={index} className={`flex-1 ${barClassName}`} />
                            ))}
                        </div>
                        {/* The last column can be narrower than its label, so that label grows to the left. */}
                        <span className="hidden whitespace-nowrap text-sm text-white/80 group-last/stage:self-end lg:block">
                            {label} <span className="font-semibold tabular-nums text-white">{barCount}</span>
                        </span>
                    </div>
                ))}
            </div>

            {/* On small screens the columns are too narrow for labels, so a legend names the stages. */}
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/80 lg:hidden">
                {PIPELINE_STAGES.map(({ label, barCount, barClassName }) => (
                    <span key={label} className="inline-flex items-center gap-2">
                        <span className={`size-2.5 ${barClassName}`} />
                        {label}
                        <span className="font-semibold tabular-nums text-white">{barCount}</span>
                    </span>
                ))}
            </div>        </div>
    );
}

export function Hero() {
    return (
        // The minimum height keeps the text and the bars from overlapping on very short screens, which scroll instead.
        // isolate keeps the background steps (-z-10) above this section's own color.
        <header className="relative isolate flex h-svh min-h-176 flex-col bg-brand-ink px-6 pb-8 text-white min-[22.5rem]:min-h-160 md:px-10">

            <BackgroundSteps />

            {/* NAVBAR */}
            <div className="flex h-20 shrink-0 items-center justify-between md:h-24">
                <img src={darkModeLogo} alt="AppliBoard" className="h-8 w-auto md:h-10" />

                <NavLink
                    to="/auth/login"
                    className="inline-flex min-h-11 items-center rounded-lg border border-white/50 px-4 text-sm font-medium transition-colors hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white md:text-base"
                >
                    Login
                </NavLink>
            </div>

            {/* On desktop the text and the bars share one grid cell: the text sits above the short "Pending" bars. */}
            <div className="grid min-h-0 flex-1 grid-rows-[auto_minmax(0,1fr)] gap-8 pt-4 lg:grid-rows-[minmax(0,1fr)] lg:gap-0">

                {/* z-10 keeps the button clickable: the bars' box overlaps this section. */}
                <section className="relative z-10 self-start lg:col-start-1 lg:row-start-1 lg:max-w-[56%]">
                    <h1 className="text-balance text-4xl font-bold leading-[1.08] md:text-5xl xl:text-6xl">
                        See where every job application stands
                    </h1>

                    <p className="mt-6 max-w-lg text-base leading-relaxed text-white/80 md:text-lg lg:max-w-xl">
                        Track each one from applied to accepted, and get a reminder when one goes quiet for two weeks.
                    </p>

                    <NavLink
                        to="/auth/signup"
                        className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-lg bg-white px-6 font-semibold text-brand-ink transition-colors hover:bg-brand-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-ink"
                    >
                        Start tracking
                        <ArrowRight size={18} aria-hidden="true" />
                    </NavLink>
                </section>

                <PipelineIllustration />

            </div>
        </header>
    );
}
