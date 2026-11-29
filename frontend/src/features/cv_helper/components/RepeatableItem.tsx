import type { ReactNode } from "react";
import { Trash2Icon } from "lucide-react";

type RepeatableItemProps = {
    label: string;
    onRemove: () => void;
    children: ReactNode;
};

/** One entry in a list the user can add to (an experience, a school, a project). */
export function RepeatableItem({ label, onRemove, children }: RepeatableItemProps) {
    return (
        <div className="rounded-lg border border-zinc-200 p-4 dark:border-white/10">
            <div className="mb-4 flex items-center justify-between gap-3">
                <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">{label}</p>
                <button
                    type="button"
                    onClick={onRemove}
                    aria-label={`Remove ${label}`}
                    title="Remove"
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md text-zinc-500 transition-colors hover:bg-rose-50 hover:text-rose-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/40 dark:text-zinc-400 dark:hover:bg-rose-400/10 dark:hover:text-rose-300"
                >
                    <Trash2Icon size={16} aria-hidden="true" />
                </button>
            </div>
            {children}
        </div>
    );
}

type AddItemButtonProps = {
    label: string;
    onClick: () => void;
    isAtLimit: boolean;
};

export function AddItemButton({ label, onClick, isAtLimit }: AddItemButtonProps) {
    if (isAtLimit) {
        return <p className="text-xs text-zinc-500 dark:text-zinc-400">Limit reached</p>;
    }

    return (
        <button
            type="button"
            onClick={onClick}
            className="inline-flex cursor-pointer items-center gap-1 rounded-md px-2 py-1 text-sm font-medium text-brand-primary-strong hover:bg-brand-primary/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/40 dark:text-indigo-300"
        >
            + {label}
        </button>
    );
}

export function EmptyListHint({ children }: { children: ReactNode }) {
    return <p className="text-sm text-zinc-500 dark:text-zinc-400">{children}</p>;
}
