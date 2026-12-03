/** How the application started. Mirrors the backend `ApplicationType` enum. */
export enum ApplicationType {
    REGULAR = "REGULAR",
    REFERRAL = "REFERRAL",
    HR_OUTREACH = "HR_OUTREACH"
}

/** Mirrors the backend `ApplicationType.DEFAULT`. */
export const DEFAULT_APPLICATION_TYPE = ApplicationType.REGULAR;

/** Returns the value if this build knows it, otherwise the default type. */
export function toKnownApplicationType(value: string | null | undefined): ApplicationType {
    return Object.values(ApplicationType).find((applicationType) => applicationType === value)
        ?? DEFAULT_APPLICATION_TYPE;
}

export const applicationTypeLabels: Record<ApplicationType, string> = {
    [ApplicationType.REGULAR]: "Regular",
    [ApplicationType.REFERRAL]: "Referral",
    [ApplicationType.HR_OUTREACH]: "HR Outreach",
};
