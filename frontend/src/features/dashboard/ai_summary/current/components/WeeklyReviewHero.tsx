import { Sparkles } from "lucide-react";
import { Button } from "../../../../../shared/ui/Button";
import { formatNextAvailableAt, formatWeekRange } from "../../shared/utils/formatReviewDates";

type WeeklyReviewHeroProps = {
    weekStart: string;
    weekEnd: string;
    canGenerate: boolean;
    nextAvailableAt: string;
    isGenerating: boolean;
    onGenerate: () => void;
    onViewHistory: () => void;
};

export function WeeklyReviewHero({
    weekStart,
    weekEnd,
    canGenerate,
    nextAvailableAt,
    isGenerating,
    onGenerate,
    onViewHistory,
}: WeeklyReviewHeroProps) {
    return (
        <header className="flex flex-col gap-5 border-b-2 border-zinc-900 pb-5 lg:flex-row lg:items-end lg:justify-between dark:border-zinc-300">
            <div>
                <h1 className="text-3xl font-bold tracking-tight text-zinc-950 dark:text-white">Weekly review</h1>
                <p className="mt-1.5 text-zinc-600 dark:text-zinc-400">{formatWeekRange(weekStart, weekEnd)}</p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
                {!canGenerate && (
                    <p className="mr-2 text-sm text-zinc-600 dark:text-zinc-400">
                        Next review: {formatNextAvailableAt(nextAvailableAt)}
                    </p>
                )}
                <Button variant="secondary" onClick={onViewHistory} className="min-h-11 rounded-none!">
                    Previous reviews
                </Button>
                {canGenerate && (
                    <Button
                        loading={isGenerating}
                        onClick={onGenerate}
                        leftIcon={<Sparkles size={16} aria-hidden="true" />}
                        className="min-h-11 min-w-44 rounded-none!"
                    >
                        Analyze last week
                    </Button>
                )}
            </div>
        </header>
    );
}
