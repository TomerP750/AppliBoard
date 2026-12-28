import { Plus, RotateCcw } from "lucide-react";
import { Button } from "../../../../shared/ui/Button";
import type { AnalyticsDto } from "../../analytics/models/AnalyticsDto";
import { Status } from "../../applications/models/Status";
import { pluralize } from "../utils/pluralize";
import { PipelineBars } from "./PipelineBars";

type PipelineOverviewProps = {
    /** Undefined while loading or after a failed request. */
    analytics?: AnalyticsDto;
    isError: boolean;
    onRetry: () => void;
};

type DashboardGreetingProps = PipelineOverviewProps & {
    firstName?: string;
    onAddApplication: () => void;
};

const headerButtonClassName =
    "inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg bg-white px-4 text-sm font-semibold text-brand-ink transition-colors hover:bg-brand-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-ink";

function getGreetingForHour(hour: number) {
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
}

function getHeadline(analytics?: AnalyticsDto) {
    if (!analytics) return "Where your job search stands";

    const { totalApplicationsSent, countByStatus } = analytics;
    if (totalApplicationsSent === 0) return "No applications yet";

    // Same rule as the backend: any status other than Pending means the company answered.
    const replyCount = totalApplicationsSent - countByStatus[Status.PENDING];
    return `${pluralize(totalApplicationsSent, "application", "applications")} out, ${pluralize(replyCount, "reply", "replies")} back`;
}

function PipelineOverview({ analytics, isError, onRetry }: PipelineOverviewProps) {
    if (analytics && analytics.totalApplicationsSent > 0) {
        return <PipelineBars countByStatus={analytics.countByStatus} />;
    }

    if (analytics) {
        return (
            <p className="max-w-lg text-white/80">
                Add the first job you applied for. Each application shows up here as a bar that climbs as it moves forward.
            </p>
        );
    }

    if (isError) {
        return (
            <div role="alert" className="flex flex-wrap items-center gap-4">
                <p>Couldn't load your application numbers.</p>
                <Button
                    variant="headless"
                    onClick={onRetry}
                    leftIcon={<RotateCcw size={16} aria-hidden="true" />}
                    className={headerButtonClassName}
                >
                    Try again
                </Button>
            </div>
        );
    }

    // Close to the loaded height at each width, so the page doesn't jump.
    return <div aria-hidden="true" className="h-80 animate-pulse rounded-lg bg-white/10 motion-reduce:animate-none sm:h-60 lg:h-44" />;
}

export function DashboardGreeting({ firstName, analytics, isError, onRetry, onAddApplication }: DashboardGreetingProps) {
    const greeting = getGreetingForHour(new Date().getHours());

    return (
        <section aria-busy={!analytics && !isError} className="bg-brand-ink px-6 py-8 text-white md:px-10">
            <div className="mx-auto flex max-w-7xl flex-col gap-8">

                <div className="flex flex-wrap items-start justify-between gap-5">
                    <div className="min-w-0">
                        <p className="text-white/80">{firstName ? `${greeting}, ${firstName}` : greeting}</p>
                        <h1 className="mt-1 text-balance text-3xl font-bold leading-tight tracking-tight lg:text-4xl">
                            {getHeadline(analytics)}
                        </h1>
                    </div>

                    <Button
                        variant="headless"
                        onClick={onAddApplication}
                        leftIcon={<Plus size={18} aria-hidden="true" />}
                        className={headerButtonClassName}
                    >
                        Add application
                    </Button>
                </div>

                <PipelineOverview analytics={analytics} isError={isError} onRetry={onRetry} />

            </div>
        </section>
    );
}
