/** An application that has gone without an update long enough to need a follow-up. */
export interface FollowUpApplication {
    id: string;
    companyName: string;
    position: string;
    daysSinceUpdate: number;
}
