import type { ReactNode } from "react";
import { PlusIcon, Trash2Icon } from "lucide-react";
import { Button } from "../../../shared/ui/Button";

type RepeatableItemProps = {
    label: string;
    onRemove: () => void;
    children: ReactNode;
};

/** One entry in a list the user can add to (an experience, a school, a project). */
export function RepeatableItem({ label, onRemove, children }: RepeatableItemProps) {
    return (
        <div className="border-t border-zinc-300 pt-2 pb-4 dark:border-white/20">
            <div className="mb-2 flex items-center justify-between gap-3">
                <p className="text-sm font-semibold text-zinc-950 dark:text-white">{label}</p>
                <button
                    type="button"
                    onClick={onRemove}
                    aria-label={`Remove ${label}`}
                    title="Remove"
                    className="inline-flex size-11 cursor-pointer items-center justify-center text-zinc-500 transition-colors hover:bg-rose-50 hover:text-rose-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary dark:text-zinc-400 dark:hover:bg-rose-400/10 dark:hover:text-rose-300"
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
        return <p className="text-sm text-zinc-600 dark:text-zinc-400">Limit reached</p>;
    }

    return (
        <Button
            variant="secondary"
            onClick={onClick}
            leftIcon={<PlusIcon size={16} aria-hidden="true" />}
            className="min-h-11 rounded-none!"
        >
            {label}
        </Button>
    );
}

export function EmptyListHint({ children }: { children: ReactNode }) {
    return <p className="text-sm text-zinc-600 dark:text-zinc-400">{children}</p>;
}
