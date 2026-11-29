import { useId, type ReactNode } from "react";

type CvFormSectionProps = {
    /** Leave out when the content brings its own heading (e.g. the layout picker's legend). */
    title?: string;
    description?: string;
    /** Shown at the right of the header, e.g. an "Add" button. */
    action?: ReactNode;
    children: ReactNode;
};

/** One card of a CV form, with a header and its fields. */
export function CvFormSection({ title, description, action, children }: CvFormSectionProps) {
    const titleId = useId();

    return (
        <section
            aria-labelledby={title ? titleId : undefined}
            className="rounded-xl border border-zinc-200 bg-white dark:border-white/10 dark:bg-dark-surface"
        >
            {title && (
                <header className="flex flex-wrap items-start justify-between gap-3 border-b border-zinc-200 px-5 py-4 dark:border-white/10 sm:px-6">
                    <div className="min-w-0">
                        <h3 id={titleId} className="text-base font-semibold text-zinc-900 dark:text-white">{title}</h3>
                        {description && (
                            <p className="mt-0.5 text-sm text-zinc-500 dark:text-zinc-400">{description}</p>
                        )}
                    </div>
                    {action}
                </header>
            )}
            <div className="p-5 sm:p-6">{children}</div>
        </section>
    );
}
