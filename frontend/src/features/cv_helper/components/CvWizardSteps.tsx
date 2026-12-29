import { Check } from "lucide-react";

type CvWizardStepsProps = {
    stepLabels: string[];
    currentStepIndex: number;
    /** Only steps before the current one can be opened directly. */
    onStepSelect: (stepIndex: number) => void;
};

/** The steps as bars that fill in as the user moves forward. */
export function CvWizardSteps({ stepLabels, currentStepIndex, onStepSelect }: CvWizardStepsProps) {
    return (
        <nav aria-label="CV form steps">
            {/* The labels only fit next to each other on wide screens, so smaller ones name just the current step. */}
            <p className="text-sm text-zinc-600 lg:hidden dark:text-zinc-400">
                Step {currentStepIndex + 1} of {stepLabels.length}:{" "}
                <span className="font-semibold text-zinc-950 dark:text-white">{stepLabels[currentStepIndex]}</span>
            </p>
            <ol className="flex gap-2">
                {stepLabels.map((label, index) => {
                    const isDone = index < currentStepIndex;
                    const isCurrent = index === currentStepIndex;

                    return (
                        <li key={label} className="flex-1">
                            <button
                                type="button"
                                disabled={!isDone}
                                aria-current={isCurrent ? "step" : undefined}
                                onClick={() => onStepSelect(index)}
                                className={`flex min-h-11 w-full flex-col justify-end gap-2 text-left text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary enabled:cursor-pointer enabled:hover:underline ${isCurrent
                                    ? "font-semibold text-zinc-950 dark:text-white"
                                    : "text-zinc-600 dark:text-zinc-400"}`}
                            >
                                <span
                                    aria-hidden="true"
                                    className={`h-2 w-full ${isDone || isCurrent ? "bg-brand-primary" : "bg-zinc-200 dark:bg-white/15"}`}
                                />
                                <span className="sr-only lg:not-sr-only">
                                    {isDone && <Check aria-hidden="true" className="mr-1 inline size-4" />}
                                    {label}
                                </span>
                            </button>
                        </li>
                    );
                })}
            </ol>
        </nav>
    );
}
