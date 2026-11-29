import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

type CvWorkspaceProps = {
    title: string;
    description: string;
    children: ReactNode;
};

export function CvWorkspace({ title, description, children }: CvWorkspaceProps) {
    return (
        // Exactly one screen tall: the page never scrolls, the form inside does (children fill the rest).
        <section className="flex h-dvh flex-col bg-zinc-50 p-4 pb-28 dark:bg-dark-background sm:p-6 md:pb-8 lg:p-8">
            <div className="mx-auto flex min-h-0 w-full max-w-6xl flex-1 flex-col gap-5">
                <div className="shrink-0">
                    <Link to="/dashboard/cv-helper" className="inline-flex min-h-11 items-center gap-2 rounded-lg text-sm font-medium text-zinc-600 hover:text-indigo-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-500 dark:text-zinc-400 dark:hover:text-indigo-300">
                        <ArrowLeft aria-hidden="true" className="size-4" /> All CV tools
                    </Link>
                    <h2 className="mt-1 text-2xl font-semibold uppercase tracking-wide sm:text-3xl"><span className="bg-linear-to-r from-indigo-700 to-sky-700 bg-clip-text text-transparent dark:from-indigo-300 dark:to-sky-300 forced-colors:bg-none forced-colors:text-[CanvasText]">{title}</span></h2>
                    <p className="mt-1 max-w-2xl text-sm leading-6 text-zinc-600 dark:text-zinc-400">{description}</p>
                </div>
                <div className="flex min-h-0 flex-1 flex-col">{children}</div>
            </div>
        </section>
    );
}
