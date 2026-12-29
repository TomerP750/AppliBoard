import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { usePaginationMetadata } from "../../../../../shared/hooks/usePaginationMetadata";
import { Button } from "../../../../../shared/ui/Button";
import { Pagination } from "../../../../../shared/ui/Pagination";
import { useWeeklyReviewHistory } from "../../hooks/useWeeklyReview";
import { ReviewLoadError, ReviewLoading } from "../../shared/components/ReviewQueryStates";
import { SummaryHistoryCard } from "../components/SummaryHistoryCard";

const DEFAULT_PAGE_SIZE = 10;

export function AiSummaryHistoryPage() {
    const navigate = useNavigate();
    const [page, setPage] = useState(0);
    const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);

    const { data: reviewPage, isLoading, isError, refetch } = useWeeklyReviewHistory({ page, size: pageSize });
    const { currentPage, totalPages, canGoToPreviousPage, canGoToNextPage } = usePaginationMetadata(reviewPage, page);
    const reviews = reviewPage?.content ?? [];
    const goToCurrentReview = () => navigate("/dashboard/ai-summary");

    const handlePageSizeChange = (newPageSize: number) => {
        setPageSize(newPageSize);
        setPage(0);
    };

    return (
        <section className="min-h-screen bg-white px-6 py-8 pb-24 md:px-10 md:pb-10 dark:bg-dark-background">
            <div className="mx-auto max-w-7xl">
                <header className="flex flex-col gap-5 border-b-2 border-zinc-900 pb-5 lg:flex-row lg:items-end lg:justify-between dark:border-zinc-300">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight text-zinc-950 dark:text-white">
                            Previous reviews
                        </h1>
                        <p className="mt-1.5 text-zinc-600 dark:text-zinc-400">
                            How steadily you applied, week by week.
                        </p>
                    </div>

                    <Button
                        variant="secondary"
                        leftIcon={<ArrowLeft className="size-4" aria-hidden="true" />}
                        onClick={goToCurrentReview}
                        className="min-h-11 self-start rounded-none! lg:self-auto"
                    >
                        This week's review
                    </Button>
                </header>

                {isLoading && <ReviewLoading label="Loading your reviews..." />}

                {isError && !reviewPage && <ReviewLoadError message="Couldn't load your reviews." onRetry={() => refetch()} />}

                {reviewPage && reviews.length === 0 && (
                    <div className="max-w-xl pt-8">
                        <h2 className="text-xl font-bold tracking-tight text-zinc-950 dark:text-white">No reviews yet</h2>
                        <p className="mt-2 leading-7 text-zinc-600 dark:text-zinc-400">
                            Your weekly reviews show up here once you've run the first one.
                        </p>
                        <Button onClick={goToCurrentReview} className="mt-5 min-h-11 rounded-none!">
                            Go to this week's review
                        </Button>
                    </div>
                )}

                {reviews.length > 0 && (
                    <>
                        <div className="divide-y divide-zinc-200 dark:divide-white/10">
                            {reviews.map((review) => (
                                <SummaryHistoryCard key={review.id} review={review} />
                            ))}
                        </div>

                        {totalPages > 1 && (
                            <Pagination
                                currentPage={currentPage}
                                currentPageSize={pageSize}
                                totalPages={totalPages}
                                canPrevious={canGoToPreviousPage}
                                canNext={canGoToNextPage}
                                onPrevious={() => setPage(currentPage - 1)}
                                onNext={() => setPage(currentPage + 1)}
                                onPageChange={setPage}
                                onPageSizeChange={handlePageSizeChange}
                                pageSizeOptions={[10, 20, 50]}
                            />
                        )}
                    </>
                )}
            </div>
        </section>
    );
}
