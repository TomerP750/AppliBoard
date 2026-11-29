import type { DayOfWeek } from "../../analytics/models/AnalyticsDto";

/*
 * SAMPLE DATA — UI preview only.
 * Replace with real data from the analytics endpoint, then delete this file.
 */

export const previewDashboardStats = {
    totalApplications: 48,
    sentThisWeek: 4,
    inProgress: 7,
    responseRatePercent: 31,
};

export const previewWeeklySentByDay: Record<DayOfWeek, number> = {
    SUNDAY: 1,
    MONDAY: 2,
    TUESDAY: 0,
    WEDNESDAY: 1,
    THURSDAY: 0,
    FRIDAY: 0,
    SATURDAY: 0,
};
