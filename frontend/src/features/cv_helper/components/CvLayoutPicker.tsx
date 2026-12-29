import { useId } from "react";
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

function TextLines({ count }: { count: number }) {
    return (
        <div className="flex flex-col gap-1">
            {Array.from({ length: count }, (_, index) => (
                <div key={index} className={`h-1 bg-zinc-300 dark:bg-white/20 ${index % 2 === 0 ? "w-full" : "w-3/4"}`} />
            ))}
        </div>
    );
}

/** A tiny sketch of a CV page so the two layouts can be told apart at a glance. */
function LayoutThumbnail({ layout }: { layout: CvColumnLayout }) {
    const isSplit = layout === CvColumnLayout.SPLIT_COLUMN;

    return (
        <div aria-hidden="true" className="flex h-14 w-11 shrink-0 flex-col gap-1.5 border border-zinc-300 bg-white p-1.5 dark:border-white/20 dark:bg-dark-surface">
            <div className="h-1.5 w-3/5 bg-zinc-400 transition-colors group-has-checked:bg-brand-primary dark:bg-white/30 dark:group-has-checked:bg-brand-primary" />
            {isSplit ? (
                <div className="grid flex-1 grid-cols-[1fr_2fr] gap-1">
                    <div className="bg-zinc-200 dark:bg-white/10" />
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
            <legend className="text-lg font-bold tracking-tight text-zinc-950 dark:text-white">CV layout</legend>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {layoutOptions.map(({ value, label, description }) => (
                    <label
                        key={value}
                        className="group relative flex cursor-pointer items-center gap-4 border border-field-border p-3 transition-colors hover:bg-zinc-50 has-checked:border-brand-primary-strong has-checked:bg-brand-primary/10 has-checked:ring-1 has-checked:ring-inset has-checked:ring-brand-primary-strong has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand-primary dark:hover:bg-white/5 dark:has-checked:border-brand-secondary dark:has-checked:bg-brand-primary/20 dark:has-checked:ring-brand-secondary"
                    >
                        <input
                            type="radio"
                            name={groupName}
                            value={value}
                            checked={selectedLayout === value}
                            onChange={() => setSelectedLayout(value)}
                            className="sr-only"
                        />

                        <LayoutThumbnail layout={value} />

                        <span className="min-w-0 text-sm">
                            <span className="block font-semibold text-zinc-950 dark:text-white">{label}</span>
                            <span className="mt-0.5 block text-zinc-600 dark:text-zinc-400">{description}</span>
                        </span>
                    </label>
                ))}
            </div>
        </fieldset>
    );
}
