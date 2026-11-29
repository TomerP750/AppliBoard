/**
 * Classes for a native <select>, using the same theme-aware field colors as Input and TextArea
 * (bg-field, border-field-border, text-field-foreground in index.css).
 * The error border replaces the normal one instead of being stacked on top of it.
 */
export function getSelectClassName(hasError = false) {
    return [
        "w-full cursor-pointer rounded-lg border bg-field px-3 py-2 text-sm text-field-foreground transition-colors",
        "focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:opacity-60",
        hasError
            ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
            : "border-field-border focus:border-brand-primary focus:ring-brand-primary/40",
    ].join(" ");
}
