import { ArrowRight } from "lucide-react";
import { NavLink } from "react-router-dom";
import appliboardIcon from "../../../assets/appliboard-icon.svg";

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
    // brand-accent is too dark on brand-ink, so this uses a lighter success green.
    { label: "Accepted", barCount: 2, heightClassName: "h-full", barClassName: "bg-emerald-400" },
];

function PipelineIllustration() {
    return (
        <div
            role="img"
            aria-label="Applications climbing through four stages: pending, in progress, interview and accepted"
            className="self-end lg:col-start-1 lg:row-start-1"
        >
            <div className="flex h-56 items-end gap-2 sm:h-72 lg:h-[clamp(28rem,42vw,38rem)] lg:gap-4">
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
                            {label}
                        </span>
                    </div>
                ))}
            </div>

            {/* On small screens the columns are too narrow for labels, so a legend names the stages. */}
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/80 lg:hidden">
                {PIPELINE_STAGES.map(({ label, barClassName }) => (
                    <span key={label} className="inline-flex items-center gap-2">
                        <span className={`size-2.5 ${barClassName}`} />
                        {label}
                    </span>
                ))}
            </div>
        </div>
    );
}

export function Hero() {
    return (
        <header className="flex min-h-screen flex-col bg-brand-ink px-6 pb-8 text-white md:px-10">

            {/* NAVBAR */}
            <div className="flex h-20 shrink-0 items-center justify-between md:h-24">
                <p className="inline-flex items-center gap-2.5 text-xl font-semibold tracking-tight md:text-2xl">
                    <img src={appliboardIcon} alt="" className="h-8 w-8 md:h-9 md:w-9" />
                    AppliBoard
                </p>

                <NavLink
                    to="/auth/login"
                    className="inline-flex min-h-11 items-center rounded-lg border border-white/50 px-4 text-sm font-medium transition-colors hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white md:text-base"
                >
                    Login
                </NavLink>
            </div>

            {/* On desktop the text and the bars share one grid cell: the text sits above the short "Pending" bars. */}
            <div className="grid flex-1 gap-12 pt-8 lg:gap-0">

                {/* z-10 keeps the button clickable: the bars' box overlaps this section. */}
                <section className="relative z-10 self-start lg:col-start-1 lg:row-start-1 lg:max-w-[56%] lg:pb-48">
                    <h1 className="text-balance text-4xl font-bold leading-[1.08] tracking-tight md:text-5xl xl:text-6xl">
                        Track your job applications with clarity and control
                    </h1>

                    <p className="mt-6 max-w-lg text-base leading-relaxed text-white/80 md:text-lg">
                        Organize applications, follow up on interviews, and stay consistent with your job search in one clean workspace.
                    </p>

                    <NavLink
                        to="/auth/signup"
                        className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-lg bg-white px-6 font-semibold text-brand-ink transition-colors hover:bg-brand-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-ink"
                    >
                        Get Started
                        <ArrowRight size={18} aria-hidden="true" />
                    </NavLink>
                </section>

                <PipelineIllustration />

            </div>
        </header>
    );
}
