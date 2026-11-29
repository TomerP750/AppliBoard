import { useId } from "react";
import { Button } from "../../../shared/ui/Button";

type CvReviewPreviewProps = {
    submitLabel: string;
};

/** Footer of a CV form. Submitting only validates for now, because the CV isn't generated yet. */
export function CvReviewPreview({ submitLabel }: CvReviewPreviewProps) {
    const noteId = useId();

    return (
        <div className="flex flex-col gap-4 rounded-xl border border-zinc-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6 dark:border-white/10 dark:bg-dark-surface">
            <p id={noteId} className="max-w-xl text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                This form isn't connected to CV generation yet. Submitting checks that every required field is filled in.
            </p>
            <Button type="submit" aria-describedby={noteId} className="min-h-11 shrink-0">{submitLabel}</Button>
        </div>
    );
}
