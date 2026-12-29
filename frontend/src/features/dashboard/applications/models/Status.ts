export enum Status {
    PENDING = "PENDING",
    REJECTED = "REJECTED",
    ACCEPTED = "ACCEPTED",
    INTERVIEW_SCHEDULED = "INTERVIEW_SCHEDULED",
    IN_PROGRESS = "IN_PROGRESS",
}

/** Every status in the order an application moves forward. */
export const STATUS_ORDER = [
    Status.PENDING,
    Status.IN_PROGRESS,
    Status.INTERVIEW_SCHEDULED,
    Status.ACCEPTED,
    Status.REJECTED,
];
