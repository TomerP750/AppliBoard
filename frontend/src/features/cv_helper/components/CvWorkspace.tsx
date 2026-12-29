import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

type CvWorkspaceProps = {
    title: string;
    description: string;
    children: ReactNode;
};

// Set here once instead of on every field. The hidden file and radio inputs keep their own size.
const squareFieldsClassName = "[&_input]:rounded-none! [&_input:not(.sr-only)]:min-h-11 [&_textarea]:rounded-none!";

export function CvWorkspace({ title, description, children }: CvWorkspaceProps) {
    return (
        // Exactly one screen tall: the page never scrolls, the form inside does (children fill the rest).
        <section className="flex h-dvh flex-col bg-white px-6 pt-4 pb-24 md:px-10 md:pb-8 dark:bg-dark-background">
            <div className="mx-auto flex min-h-0 w-full max-w-7xl flex-1 flex-col gap-5">
                <header className="shrink-0 border-b-2 border-zinc-900 pb-4 dark:border-zinc-300">
                    <Link
                        to="/dashboard/cv-helper"
                        className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-zinc-600 hover:text-brand-primary-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary dark:text-zinc-400 dark:hover:text-brand-secondary"
                    >
                        <ArrowLeft aria-hidden="true" className="size-4" /> All CV tools
                    </Link>
                    <h1 className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-white">{title}</h1>
                    <p className="mt-1 text-sm leading-6 text-zinc-600 sm:text-base dark:text-zinc-400">{description}</p>
                </header>
                <div className={`flex min-h-0 flex-1 flex-col ${squareFieldsClassName}`}>{children}</div>
            </div>
        </section>
    );
}
