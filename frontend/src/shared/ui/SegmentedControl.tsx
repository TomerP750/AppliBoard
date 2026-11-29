export type SegmentedOption<T extends string> = {
    value: T;
    label: string;
};

type SegmentedControlProps<T extends string> = {
    options: SegmentedOption<T>[];
    value: T;
    onChange: (value: T) => void;
    /** Read by screen readers, e.g. "Sort by". */
    ariaLabel: string;
    /** "fill" stretches the options across the width; "fit" keeps them as small as their labels. */
    width?: "fill" | "fit";
};

/** A single choice between a few options, shown as one pill-shaped group (a radio group). */
export function SegmentedControl<T extends string>({ options, value, onChange, ariaLabel, width = "fill" }: SegmentedControlProps<T>) {
    return (
        <div
            role="radiogroup"
            aria-label={ariaLabel}
            className={`gap-1 rounded-lg bg-zinc-100 p-1 dark:bg-white/5 ${width === "fill" ? "flex" : "inline-flex"}`}
        >
            {options.map((option) => {
                const isSelected = option.value === value;

                return (
                    <button
                        key={option.value}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => onChange(option.value)}
                        className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/40 ${width === "fill" ? "flex-1" : ""} ${isSelected
                            ? "bg-white text-zinc-900 shadow-xs dark:bg-dark-surface dark:text-white"
                            : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"}`}
                    >
                        {option.label}
                    </button>
                );
            })}
        </div>
    );
}
