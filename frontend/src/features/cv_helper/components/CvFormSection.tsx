import { useId, type ReactNode } from "react";

type CvFormSectionProps = {
    /** Leave out when the content brings its own heading (e.g. the layout picker's legend). */
    title?: string;
    description?: string;
    /** Shown at the right of the header, e.g. an "Add" button. */
    action?: ReactNode;
    children: ReactNode;
};

/** One section of a CV form, with a header and its fields. The page draws the lines between sections. */
export function CvFormSection({ title, description, action, children }: CvFormSectionProps) {
    const titleId = useId();

    return (
        <section aria-labelledby={title ? titleId : undefined}>
            {title && (
                <header className="mb-5 flex flex-wrap items-center justify-between gap-3">
                    <div className="min-w-0">
                        <h2 id={titleId} className="text-lg font-bold tracking-tight text-zinc-950 dark:text-white">{title}</h2>
                        {description && (
                            <p className="mt-0.5 text-sm text-zinc-600 dark:text-zinc-400">{description}</p>
                        )}
                    </div>
                    {action}
                </header>
            )}
            {children}
        </section>
    );
}
