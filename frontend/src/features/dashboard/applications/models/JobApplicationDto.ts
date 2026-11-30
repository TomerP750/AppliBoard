import type { ApplicationType } from "./ApplicationType";
import type { Position } from "./Position";
import type { Status } from "./Status";


export interface JobApplicationDto {
    id: string;
    name: string;
    city: string;
    status: Status;
    position: Position;
    applicationType: ApplicationType;
    isFavorite: boolean;
    appliedAt: string;
    /** ISO timestamp of the last change. */
    updatedAt: string;
    note: string;
    isStale: boolean;
}