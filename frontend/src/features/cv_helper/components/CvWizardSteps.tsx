import { Check } from "lucide-react";

type CvWizardStepsProps = {
    stepLabels: string[];
    currentStepIndex: number;
    /** Only steps before the current one can be opened directly. */
    onStepSelect: (stepIndex: number) => void;
};

export function CvWizardSteps({ stepLabels, currentStepIndex, onStepSelect }: CvWizardStepsProps) {
    return (
        <nav aria-label="CV form steps" className="rounded-xl border border-zinc-200 bg-white px-4 py-3 dark:border-white/10 dark:bg-dark-surface">
            <p className="mb-2 text-xs font-medium text-zinc-500 sm:hidden dark:text-zinc-400">
                Step {currentStepIndex + 1} of {stepLabels.length} · {stepLabels[currentStepIndex]}
            </p>
            <ol className="flex items-center gap-2">
                {stepLabels.map((label, index) => {
                    const isDone = index < currentStepIndex;
                    const isCurrent = index === currentStepIndex;
                    const isLast = index === stepLabels.length - 1;

                    return (
                        <li key={label} className={`flex items-center gap-2 ${isLast ? "" : "flex-1"}`}>
                            <button
                                type="button"
                                disabled={!isDone}
                                aria-current={isCurrent ? "step" : undefined}
                                onClick={() => onStepSelect(index)}
                                className="group flex shrink-0 items-center gap-2 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/40 enabled:cursor-pointer"
                            >
                                <span
                                    className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold transition-colors ${isCurrent
                                        ? "bg-brand-primary-strong text-white"
                                        : isDone
                                            ? "bg-brand-primary/10 text-brand-primary-strong group-hover:bg-brand-primary/20 dark:bg-brand-primary/15 dark:text-indigo-300"
                                            : "bg-zinc-100 text-zinc-500 dark:bg-white/5 dark:text-zinc-400"}`}
                                >
                                    {isDone ? <Check size={14} aria-hidden="true" /> : index + 1}
                                </span>
                                <span className={`hidden text-sm sm:inline ${isCurrent ? "font-semibold text-zinc-900 dark:text-white" : "text-zinc-500 dark:text-zinc-400"}`}>
                                    {label}
                                </span>
                            </button>
                            {!isLast && (
                                <span
                                    aria-hidden="true"
                                    className={`h-px flex-1 ${isDone ? "bg-brand-primary/50" : "bg-zinc-200 dark:bg-white/10"}`}
                                />
                            )}
                        </li>
                    );
                })}
            </ol>
        </nav>
    );
}
