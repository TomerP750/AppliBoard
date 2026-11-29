import { useId } from "react";
import { CheckCircle2 } from "lucide-react";
import { CvColumnLayout } from "../models/CvColumnLayout";

type LayoutOption = {
    value: CvColumnLayout;
    label: string;
    description: string;
};

const layoutOptions: LayoutOption[] = [
    {
        value: CvColumnLayout.SINGLE_COLUMN,
        label: "One column",
        description: "Classic and ATS friendly",
    },
    {
        value: CvColumnLayout.SPLIT_COLUMN,
        label: "Two columns",
        description: "Sidebar for skills and contact",
    },
];

const skeletonLineClassName = "h-1 rounded-full bg-zinc-200 dark:bg-white/15";

function TextLines({ count }: { count: number }) {
    return (
        <div className="flex flex-col gap-1">
            {Array.from({ length: count }, (_, index) => (
                <div key={index} className={`${skeletonLineClassName} ${index % 2 === 0 ? "w-full" : "w-3/4"}`} />
            ))}
        </div>
    );
}

/** A tiny sketch of a CV page so the two layouts can be told apart at a glance. */
function LayoutThumbnail({ layout }: { layout: CvColumnLayout }) {
    const isSplit = layout === CvColumnLayout.SPLIT_COLUMN;

    return (
        <div aria-hidden="true" className="flex h-14 w-11 shrink-0 flex-col gap-1.5 rounded-md border border-zinc-200 bg-zinc-50 p-1.5 dark:border-white/10 dark:bg-white/5">
            <div className="h-1.5 w-3/5 rounded-full bg-zinc-300 transition-colors group-has-checked:bg-brand-primary/70 dark:bg-white/25" />
            {isSplit ? (
                <div className="grid flex-1 grid-cols-[1fr_2fr] gap-1">
                    <div className="rounded-sm bg-zinc-200/70 dark:bg-white/10" />
                    <TextLines count={4} />
                </div>
            ) : (
                <TextLines count={5} />
            )}
        </div>
    );
}

type CvLayoutPickerProps = {
    value: CvColumnLayout;
    onChange: (layout: CvColumnLayout) => void;
};

/** Controlled, so a form (React Hook Form Controller) owns the chosen layout. */
export function CvLayoutPicker({ value: selectedLayout, onChange: setSelectedLayout }: CvLayoutPickerProps) {
    const groupName = useId();

    return (
        <fieldset className="min-w-0">
            <legend className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">CV layout</legend>

            <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {layoutOptions.map(({ value, label, description }) => {
                    const isSelected = selectedLayout === value;

                    return (
                        <label
                            key={value}
                            className="group relative flex cursor-pointer items-center gap-3 rounded-lg border border-zinc-200 bg-white p-2.5 pr-9 transition-colors hover:border-zinc-300 has-checked:border-brand-primary has-checked:bg-brand-primary/5 has-checked:ring-1 has-checked:ring-brand-primary has-focus-visible:ring-2 has-focus-visible:ring-brand-primary/50 dark:border-white/10 dark:bg-dark-surface dark:hover:border-white/20 dark:has-checked:border-brand-primary dark:has-checked:bg-brand-primary/10"
                        >
                            <input
                                type="radio"
                                name={groupName}
                                value={value}
                                checked={isSelected}
                                onChange={() => setSelectedLayout(value)}
                                className="sr-only"
                            />

                            <LayoutThumbnail layout={value} />

                            <span className="min-w-0">
                                <span className="block text-sm font-semibold text-zinc-900 dark:text-zinc-50">{label}</span>
                                <span className="block truncate text-xs text-zinc-500 dark:text-zinc-400">{description}</span>
                            </span>

                            {isSelected && (
                                <CheckCircle2
                                    aria-hidden="true"
                                    className="absolute right-3 top-1/2 size-4 -translate-y-1/2 text-brand-primary-strong dark:text-indigo-300"
                                />
                            )}
                        </label>
                    );
                })}
            </div>
        </fieldset>
    );
}
