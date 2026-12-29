import { Plus, RotateCcw } from "lucide-react";
import { Button } from "../../../../shared/ui/Button";
import { pluralize } from "../utils/pluralize";

type DashboardGreetingProps = {
    firstName?: string;
    /** Undefined while loading or after a failed request. */
    applicationCount?: number;
    isError: boolean;
    onRetry: () => void;
    onAddApplication: () => void;
};

const headerButtonClassName =
    "inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg bg-white px-4 text-sm font-semibold text-brand-ink transition-colors hover:bg-brand-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-ink";

function getGreetingForHour(hour: number) {
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
}

function getHeadline(applicationCount?: number) {
    if (applicationCount === undefined) return "Where your job search stands";
    if (applicationCount === 0) return "No applications yet";
    return `${pluralize(applicationCount, "application", "applications")} sent`;
}

export function DashboardGreeting({ firstName, applicationCount, isError, onRetry, onAddApplication }: DashboardGreetingProps) {
    const greeting = getGreetingForHour(new Date().getHours());
    const isCountMissing = applicationCount === undefined;

    return (
        <section aria-busy={isCountMissing && !isError} className="bg-brand-ink px-6 py-8 text-white md:px-10">
            <div className="mx-auto flex max-w-7xl flex-col gap-6">

                <div className="flex flex-wrap items-center justify-between gap-5">
                    <div className="min-w-0">
                        <p className="text-white/80">{firstName ? `${greeting}, ${firstName}` : greeting}</p>
                        <h1 className="mt-1 text-balance text-3xl font-bold leading-tight tracking-tight lg:text-4xl">
                            {getHeadline(applicationCount)}
                        </h1>
                        {applicationCount === 0 && (
                            <p className="mt-2 max-w-lg text-white/80">Add the first job you applied for to start tracking it.</p>
                        )}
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

                {isError && isCountMissing && (
                    <div role="alert" className="flex flex-wrap items-center gap-4">
                        <p>Couldn't load your application count.</p>
                        <Button
                            variant="headless"
                            onClick={onRetry}
                            leftIcon={<RotateCcw size={16} aria-hidden="true" />}
                            className={headerButtonClassName}
                        >
                            Try again
                        </Button>
                    </div>
                )}

            </div>
        </section>
    );
}
