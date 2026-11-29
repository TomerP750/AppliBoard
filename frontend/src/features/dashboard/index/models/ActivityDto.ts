import type { ActivityType } from "./ActivityType";

export interface ActivityDto {
    id: string;
    message: string;
    activityType: ActivityType;
    /** ISO timestamp (Java Instant). */
    createdAt: string;
}
