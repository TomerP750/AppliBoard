import { ArrowRightIcon, type LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";

type ActionColor = "indigo" | "sky" | "emerald";

type ActionButtonProps = {
    title: string;
    description: string;
    Icon: LucideIcon;
    to: string;
    color: ActionColor;
};

// Light-mode icons use the -600 shade so they keep 3:1 contrast on white.
const iconTileClassNames: Record<ActionColor, string> = {
    indigo: "bg-brand-primary/10 text-brand-primary-strong dark:bg-brand-primary/15 dark:text-indigo-300",
    sky: "bg-sky-500/10 text-sky-600 dark:bg-sky-400/10 dark:text-sky-300",
    emerald: "bg-emerald-500/10 text-emerald-600 dark:bg-emerald-400/10 dark:text-emerald-300",
};

export function ActionButton({ title, description, Icon, to, color }: ActionButtonProps) {
    return (
        <Link
            to={to}
            className="group flex items-center gap-4 rounded-xl border border-zinc-200 bg-white p-4 transition-colors hover:border-zinc-300 hover:bg-zinc-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/40 dark:border-white/10 dark:bg-dark-surface dark:hover:border-white/20 dark:hover:bg-white/5"
        >
            <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${iconTileClassNames[color]}`}>
                <Icon size={20} aria-hidden="true" />
            </span>

            <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                    {title}
                </span>
                <span className="mt-0.5 block text-sm text-zinc-500 dark:text-zinc-400">
                    {description}
                </span>
            </span>

            <ArrowRightIcon
                size={18}
                aria-hidden="true"
                className="shrink-0 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:text-zinc-700 dark:text-zinc-500 dark:group-hover:text-zinc-200"
            />
        </Link>
    );
}
