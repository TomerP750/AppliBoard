import { Button } from "../../../../../shared/ui/Button";
import type { WeeklyReviewDto } from "../../current/models/WeeklyReviewDto";
import { ReviewStats } from "../../shared/components/ReviewStats";
import { formatReviewDate, formatWeekRange } from "../../shared/utils/formatReviewDates";
import { REVIEW_NOTE_TYPES, reviewNoteStyles } from "../../shared/utils/reviewNoteStyles";

type SummaryHistoryCardProps = {
    review: WeeklyReviewDto;
};

export function SummaryHistoryCard({ review }: SummaryHistoryCardProps) {
    return (
        <article className="grid gap-4 py-8 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-12">
            <div>
                <h2 className="text-lg font-bold tracking-tight text-zinc-950 dark:text-white">
                    {formatWeekRange(review.weekStart, review.weekEnd)}
                </h2>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                    Analyzed {formatReviewDate(review.createdAt)}
                </p>
            </div>

            <div className="min-w-0">
                <ReviewStats review={review} />

                <p className="mt-4 line-clamp-3 max-w-3xl leading-7 text-zinc-800 dark:text-zinc-200">
                    {review.summary}
                </p>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-zinc-600 dark:text-zinc-400">
                        {REVIEW_NOTE_TYPES.map((noteType) => {
                            const count = review.notes.filter((note) => note.type === noteType).length;
                            if (count === 0) return null;

                            const { label, icon: Icon, iconStyle } = reviewNoteStyles[noteType];

                            return (
                                <span key={noteType} className="inline-flex items-center gap-2">
                                    <Icon className={`size-4 ${iconStyle}`} aria-hidden="true" />
                                    {label}
                                    <span className="font-semibold tabular-nums text-zinc-950 dark:text-white">{count}</span>
                                </span>
                            );
                        })}
                    </div>

                    <Button variant="secondary" className="min-h-11 rounded-none!">
                        View review
                    </Button>
                </div>
            </div>
        </article>
    );
}
