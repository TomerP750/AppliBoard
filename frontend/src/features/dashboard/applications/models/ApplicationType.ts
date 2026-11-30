/** How the application started. Mirrors the backend `ApplicationType` enum. */
export enum ApplicationType {
    REGULAR = "REGULAR",
    REFERRAL = "REFERRAL",
    HR_OUTREACH = "HR_OUTREACH"
}

export const applicationTypeLabels: Record<ApplicationType, string> = {
    [ApplicationType.REGULAR]: "Regular",
    [ApplicationType.REFERRAL]: "Referral",
    [ApplicationType.HR_OUTREACH]: "HR Outreach",
};
