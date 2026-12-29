import { ReviewStats } from "../../shared/components/ReviewStats";
import { REVIEW_NOTE_TYPES } from "../../shared/utils/reviewNoteStyles";
import type { WeeklyReviewDto } from "../models/WeeklyReviewDto";
import { AnalysisNoteGroup } from "./AnalysisNote";
import { EmptyAnalysis } from "./EmptyAnalysis";

type AnalysisSummaryProps = {
    review: WeeklyReviewDto | null;
};

export function AnalysisSummary({ review }: AnalysisSummaryProps) {
    if (!review) {
        return <EmptyAnalysis />;
    }

    const noteGroups = REVIEW_NOTE_TYPES
        .map((type) => ({ type, notes: review.notes.filter((note) => note.type === type) }))
        .filter(({ notes }) => notes.length > 0);

    return (
        <article className="pt-8">
            <p className="max-w-3xl text-xl leading-9 text-zinc-900 dark:text-zinc-100">{review.summary}</p>

            <div className="mt-6">
                <ReviewStats review={review} />
            </div>

            {/* Columns follow the number of groups, because a review doesn't always have all three. */}
            <div className="mt-10 grid gap-8 lg:auto-cols-fr lg:grid-flow-col lg:gap-10">
                {noteGroups.map(({ type, notes }) => (
                    <AnalysisNoteGroup key={type} type={type} notes={notes} />
                ))}
            </div>

            <p className="mt-10 text-sm text-zinc-500 dark:text-zinc-400">The summary and notes are written by AI.</p>
        </article>
    );
}
