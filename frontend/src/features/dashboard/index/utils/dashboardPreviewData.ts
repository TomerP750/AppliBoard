import type { DayOfWeek } from "../../analytics/models/AnalyticsDto";
import type { FollowUpApplication } from "../models/FollowUpApplication";

/*
 * SAMPLE DATA — UI preview only.
 * Replace with real data from the analytics and applications endpoints, then delete this file.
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

export const previewFollowUpApplications: FollowUpApplication[] = [
    { id: "preview-1", companyName: "Northwind Labs", position: "Frontend Developer", daysSinceUpdate: 18 },
    { id: "preview-2", companyName: "Brightpath", position: "Fullstack Developer", daysSinceUpdate: 15 },
    { id: "preview-3", companyName: "Cobalt Systems", position: "Backend Developer", daysSinceUpdate: 14 },
];
