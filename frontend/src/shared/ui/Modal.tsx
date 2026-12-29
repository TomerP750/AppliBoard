import { useEffect, useId, useRef, type HTMLAttributes, type MouseEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { XIcon } from "lucide-react";
import { Button } from "./Button";

type ModalSize = "sm" | "md" | "lg";

export type ModalProps = HTMLAttributes<HTMLDivElement> & {
    isOpen: boolean;
    onClose: () => void;
    title?: ReactNode;
    description?: ReactNode;
    /** Stays visible below the content, which scrolls when it doesn't fit. */
    footer?: ReactNode;
    size?: ModalSize;
    closeOnBackdropClick?: boolean;
};

const sizeClasses: Record<ModalSize, string> = {
    sm: "max-w-md",
    md: "max-w-lg",
    lg: "max-w-2xl",
};

/** Focuses the element marked with data-autofocus when it opens, or the dialog itself when there is none. */
export function Modal({
    isOpen,
    onClose,
    title,
    description,
    footer,
    size = "md",
    closeOnBackdropClick = true,
    className = "",
    children,
    ...props
}: ModalProps) {
    const titleId = useId();
    const descriptionId = useId();
    const dialogRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!isOpen) {
            return;
        }

        const originalOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        // A normal autoFocus would run before this effect, and the button that opened the modal would be lost.
        const previouslyFocused = document.activeElement;
        const dialog = dialogRef.current;
        (dialog?.querySelector<HTMLElement>("[data-autofocus]") ?? dialog)?.focus();

        return () => {
            document.body.style.overflow = originalOverflow;
            if (previouslyFocused instanceof HTMLElement) {
                previouslyFocused.focus();
            }
        };
    }, [isOpen]);

    useEffect(() => {
        if (!isOpen) {
            return;
        }

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                onClose();
            }
        };

        document.addEventListener("keydown", handleKeyDown);
        return () => document.removeEventListener("keydown", handleKeyDown);
    }, [isOpen, onClose]);

    if (!isOpen) {
        return null;
    }

    const handleBackdropMouseDown = (event: MouseEvent<HTMLDivElement>) => {
        if (closeOnBackdropClick && event.target === event.currentTarget) {
            onClose();
        }
    };

    return createPortal(
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
            onMouseDown={handleBackdropMouseDown}
        >
            <div
                ref={dialogRef}
                tabIndex={-1}
                role="dialog"
                aria-modal="true"
                aria-labelledby={title ? titleId : undefined}
                aria-describedby={description ? descriptionId : undefined}
                className={`relative flex max-h-full w-full flex-col border border-zinc-200 bg-white shadow-xl focus:outline-none dark:border-white/10 dark:bg-dark-surface ${sizeClasses[size]} ${className}`}
                {...props}
            >
                <div className={`mx-6 flex shrink-0 items-start justify-between gap-4 pt-4 ${title ? "border-b-2 border-zinc-900 pb-3 dark:border-zinc-300" : ""}`}>
                    <div className="min-w-0 self-center">
                        {title ? (
                            <h2 id={titleId} className="break-words text-xl font-bold tracking-tight text-zinc-950 dark:text-white">
                                {title}
                            </h2>
                        ) : null}

                        {description ? (
                            <p id={descriptionId} className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                                {description}
                            </p>
                        ) : null}
                    </div>

                    <Button
                        variant="headless"
                        onClick={onClose}
                        leftIcon={<XIcon size={20} aria-hidden="true" />}
                        aria-label="Close"
                        className="-mr-3 inline-flex size-11 shrink-0 cursor-pointer items-center justify-center text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-zinc-100"
                    />
                </div>

                <div className={`min-h-0 overflow-y-auto px-6 pb-6 ${title ? "pt-5" : ""}`}>{children}</div>

                {footer ? (
                    <div className="flex shrink-0 flex-wrap items-center justify-end gap-3 border-t border-zinc-200 px-6 py-4 dark:border-white/10">
                        {footer}
                    </div>
                ) : null}
            </div>
        </div>,
        document.body,
    );
}
