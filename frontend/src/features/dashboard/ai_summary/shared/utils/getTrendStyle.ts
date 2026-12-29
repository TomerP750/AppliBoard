import { TrendingDown, TrendingUp, Minus, type LucideIcon } from "lucide-react";
import { ReviewTrend } from "../../current/models/ReviewTrend";

export type TrendStyle = {
    label: string;
    icon: LucideIcon;
    iconStyle: string;
};

export function getTrendStyle(trend: ReviewTrend): TrendStyle {
    switch (trend) {
        case ReviewTrend.UP:
            return {
                label: "More than the week before",
                icon: TrendingUp,
                iconStyle: "text-emerald-700 dark:text-emerald-300",
            };
        // Not red: a slower week isn't an error.
        case ReviewTrend.DOWN:
            return {
                label: "Fewer than the week before",
                icon: TrendingDown,
                iconStyle: "text-zinc-500 dark:text-zinc-400",
            };
        default:
            return {
                label: "Same as the week before",
                icon: Minus,
                iconStyle: "text-zinc-500 dark:text-zinc-400",
            };
    }
}
