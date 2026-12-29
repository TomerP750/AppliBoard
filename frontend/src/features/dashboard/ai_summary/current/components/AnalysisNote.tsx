import type { ReviewNoteDto } from "../models/ReviewNoteDto";
import type { ReviewNoteType } from "../models/ReviewNoteType";
import { reviewNoteStyles } from "../../shared/utils/reviewNoteStyles";

type AnalysisNoteGroupProps = {
    type: ReviewNoteType;
    notes: ReviewNoteDto[];
};

/** All notes of one type under a shared title. */
export function AnalysisNoteGroup({ type, notes }: AnalysisNoteGroupProps) {
    const { label, icon: Icon, iconStyle } = reviewNoteStyles[type];

    return (
        <section className="border-t border-zinc-300 pt-4 dark:border-white/20">
            <h2 className="flex items-center gap-2 font-bold text-zinc-950 dark:text-white">
                <Icon className={`size-4.5 shrink-0 ${iconStyle}`} aria-hidden="true" />
                {label}
            </h2>
            <ul className="mt-3 space-y-3 text-sm leading-6 text-zinc-700 dark:text-zinc-300">
                {notes.map((note, index) => (
                    <li key={index}>{note.content}</li>
                ))}
            </ul>
        </section>
    );
}
