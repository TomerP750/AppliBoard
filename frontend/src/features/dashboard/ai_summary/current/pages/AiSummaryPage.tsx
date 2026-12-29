import { useNavigate } from "react-router-dom";
import { useCurrentWeeklyReview, useGenerateWeeklyReview } from "../../hooks/useWeeklyReview";
import { ReviewLoadError, ReviewLoading } from "../../shared/components/ReviewQueryStates";
import { AnalysisSummary } from "../components/AnalysisSummary";
import { WeeklyReviewHero } from "../components/WeeklyReviewHero";

export function AiSummaryPage() {
    const navigate = useNavigate();
    const { data: reviewStatus, isLoading, isError, refetch } = useCurrentWeeklyReview();
    const { generateReview, isGenerating } = useGenerateWeeklyReview();

    return (
        <section className="min-h-screen bg-white px-6 py-8 pb-24 md:px-10 md:pb-10 dark:bg-dark-background">
            <div className="mx-auto max-w-7xl">
                {isLoading && <ReviewLoading label="Loading your weekly review..." />}

                {isError && !reviewStatus && (
                    <ReviewLoadError message="Couldn't load your weekly review." onRetry={() => refetch()} />
                )}

                {reviewStatus && (
                    <>
                        <WeeklyReviewHero
                            weekStart={reviewStatus.weekStart}
                            weekEnd={reviewStatus.weekEnd}
                            canGenerate={reviewStatus.canGenerate}
                            nextAvailableAt={reviewStatus.nextAvailableAt}
                            isGenerating={isGenerating}
                            onGenerate={() => generateReview()}
                            onViewHistory={() => navigate("/dashboard/ai-summary/history")}
                        />

                        {isGenerating
                            ? <ReviewLoading label="Analyzing last week. This can take a few seconds..." />
                            : <AnalysisSummary review={reviewStatus.review} />}
                    </>
                )}
            </div>
        </section>
    );
}
