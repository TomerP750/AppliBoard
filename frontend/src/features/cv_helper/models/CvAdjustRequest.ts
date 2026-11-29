import type { CvColumnLayout } from "./CvColumnLayout";

/** Mirrors the backend CvAdjustRequest (sent as multipart/form-data). */
export interface CvAdjustRequest {
    jobListingDescription: string;
    cvLayout: CvColumnLayout;
    /** Null until the user picks a file. */
    cvPdf: File | null;
}
