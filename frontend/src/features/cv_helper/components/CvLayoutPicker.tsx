import { useId, useState } from "react";
import { AlignJustify, CheckCircle2, Columns2, type LucideIcon } from "lucide-react";
import { CvColumnLayout } from "../models/CvColumnLayout";

type LayoutOption = {
    value: CvColumnLayout;
    label: string;
    description: string;
    Icon: LucideIcon;
};

const layoutOptions: LayoutOption[] = [
    {
        value: CvColumnLayout.SINGLE_COLUMN,
        label: "One column",
        description: "Classic and ATS friendly. Fits most roles.",
        Icon: AlignJustify,
    },
    {
        value: CvColumnLayout.SPLIT_COLUMN,
        label: "Two columns",
        description: "A sidebar for skills and contact details.",
        Icon: Columns2,
    },
];

const skeletonLineClassName = "h-1.5 rounded-full bg-zinc-200 dark:bg-white/10";

const thumbnailLineWidths = ["w-full", "w-11/12", "w-4/5", "w-full", "w-3/4"];

function TextLines() {
    return (
        <div className="flex flex-col gap-1.5">
            {thumbnailLineWidths.map((width, index) => (
                <div key={index} className={`${skeletonLineClassName} ${width}`} />
            ))}
        </div>
    );
}

/** A small sketch of a CV page so the two layouts can be compared at a glance. */
function LayoutThumbnail({ layout }: { layout: CvColumnLayout }) {
    const isSplit = layout === CvColumnLayout.SPLIT_COLUMN;

    return (
        <div aria-hidden="true" className="flex aspect-4/3 flex-col gap-3 rounded-lg border border-zinc-200 bg-zinc-50 p-4 dark:border-white/10 dark:bg-white/5">
            <div className="h-2.5 w-2/5 rounded-full bg-zinc-300 transition-colors group-has-checked:bg-brand-primary/60 dark:bg-white/20" />
            <div className={isSplit ? "grid flex-1 grid-cols-[1fr_2fr] gap-3" : "flex flex-1 flex-col gap-3"}>
                {isSplit ? (
                    <>
                        <div className="rounded-md bg-zinc-100 p-2 dark:bg-white/5">
                            <TextLines />
                        </div>
                        <div className="flex flex-col gap-3">
                            <TextLines />
                            <TextLines />
                        </div>
                    </>
                ) : (
                    <>
                        <TextLines />
                        <TextLines />
                    </>
                )}
            </div>
        </div>
    );
}

export function CvLayoutPicker() {
    const groupName = useId();
    const [selectedLayout, setSelectedLayout] = useState<CvColumnLayout>(CvColumnLayout.SINGLE_COLUMN);

    return (
        <fieldset className="min-w-0">
            <legend className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">CV layout</legend>
            <p className="mt-1 text-sm leading-6 text-zinc-600 dark:text-zinc-400">Choose how the sections of your CV are arranged.</p>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {layoutOptions.map(({ value, label, description, Icon }) => {
                    const isSelected = selectedLayout === value;

                    return (
                        <label
                            key={value}
                            className="group relative flex cursor-pointer flex-col gap-4 rounded-xl border border-zinc-200 bg-white p-3 transition-colors hover:border-zinc-300 has-checked:border-brand-primary has-checked:ring-1 has-checked:ring-brand-primary has-focus-visible:ring-2 has-focus-visible:ring-brand-primary/50 dark:border-white/10 dark:bg-dark-surface dark:hover:border-white/20 dark:has-checked:border-brand-primary"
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

                            <div className="flex items-start gap-3 px-1 pb-1">
                                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-zinc-100 text-zinc-600 transition-colors group-has-checked:bg-brand-primary/10 group-has-checked:text-brand-primary-strong dark:bg-white/5 dark:text-zinc-300 dark:group-has-checked:bg-brand-primary/15 dark:group-has-checked:text-indigo-300">
                                    <Icon size={18} aria-hidden="true" />
                                </span>
                                <span className="min-w-0">
                                    <span className="block text-sm font-semibold text-zinc-900 dark:text-zinc-50">{label}</span>
                                    <span className="mt-0.5 block text-xs leading-5 text-zinc-500 dark:text-zinc-400">{description}</span>
                                </span>
                            </div>

                            {isSelected && (
                                <CheckCircle2
                                    aria-hidden="true"
                                    className="absolute right-5 top-5 size-5 rounded-full bg-white text-brand-primary-strong dark:bg-dark-surface dark:text-indigo-300"
                                />
                            )}
                        </label>
                    );
                })}
            </div>
        </fieldset>
    );
}
