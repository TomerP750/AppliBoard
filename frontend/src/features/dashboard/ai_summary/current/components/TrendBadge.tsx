import type { ReviewTrend } from "../models/ReviewTrend";
import { getTrendStyle } from "../../shared/utils/getTrendStyle";

type TrendBadgeProps = {
    trend: ReviewTrend;
};

export function TrendBadge({ trend }: TrendBadgeProps) {
    const { label, icon: Icon, iconStyle } = getTrendStyle(trend);

    return (
        <span className="inline-flex items-center gap-2">
            <Icon className={`size-4 ${iconStyle}`} aria-hidden="true" />
            {label}
        </span>
    );
}
