/** An application that has gone without an update long enough to need a follow-up. */
export interface FollowUpApplication {
    id: string;
    companyName: string;
    position: string;
    /** Null when the last update time is unknown. */
    daysSinceUpdate: number | null;
}
