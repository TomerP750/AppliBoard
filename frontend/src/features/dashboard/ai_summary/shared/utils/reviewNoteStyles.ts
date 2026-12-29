import { CheckCircle2, Info, Lightbulb, type LucideIcon } from "lucide-react";
import { ReviewNoteType } from "../../current/models/ReviewNoteType";

export type ReviewNoteStyle = {
    label: string;
    icon: LucideIcon;
    iconStyle: string;
};

/** Single source of truth for how each note type looks in the current review and the history. */
export const reviewNoteStyles: Record<ReviewNoteType, ReviewNoteStyle> = {
    [ReviewNoteType.GOOD]: {
        label: "Went well",
        icon: CheckCircle2,
        iconStyle: "text-emerald-700 dark:text-emerald-300",
    },
    [ReviewNoteType.NEUTRAL]: {
        label: "Good to know",
        icon: Info,
        iconStyle: "text-zinc-500 dark:text-zinc-400",
    },
    [ReviewNoteType.IMPROVE]: {
        label: "Try next week",
        icon: Lightbulb,
        iconStyle: "text-brand-primary-strong dark:text-brand-secondary",
    },
};

export const REVIEW_NOTE_TYPES: ReviewNoteType[] = [
    ReviewNoteType.GOOD,
    ReviewNoteType.NEUTRAL,
    ReviewNoteType.IMPROVE,
];
