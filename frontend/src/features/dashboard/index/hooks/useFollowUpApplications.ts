import { useQuery } from "@tanstack/react-query";
import type { PageResponse } from "../../../../shared/models/PageResponse";
import { toTitleCase } from "../../../../shared/util/toTitleCase";
import jobApplicationService, { type AllJobApplicationsParams } from "../../applications/api/jobApplicationService";
import type { JobApplicationDto } from "../../applications/models/JobApplicationDto";
import type { FollowUpApplication } from "../models/FollowUpApplication";

const FOLLOW_UP_LIST_SIZE = 5;
const DAY_MS = 1000 * 60 * 60 * 24;

// Under the "applications" key, so every create/update/delete already refreshes it.
const followUpParams: AllJobApplicationsParams = {
    stale: true,
    sort: "least-recently-updated",
    page: 0,
    size: FOLLOW_UP_LIST_SIZE,
};

type FollowUpApplications = {
    applications: FollowUpApplication[];
    /** All stale applications, not just the ones in the list. */
    totalCount: number;
};

/** Null when the timestamp is missing or unreadable, so the UI never shows "NaN days". */
function countDaysSince(isoTimestamp: string | undefined): number | null {
    const timestampMs = isoTimestamp ? Date.parse(isoTimestamp) : Number.NaN;
    if (Number.isNaN(timestampMs)) {
        return null;
    }
    return Math.floor((Date.now() - timestampMs) / DAY_MS);
}

function toFollowUpApplication(application: JobApplicationDto): FollowUpApplication {
    return {
        id: application.id,
        companyName: application.name,
        position: toTitleCase(application.position),
        daysSinceUpdate: countDaysSince(application.updatedAt),
    };
}

// Module-level so React Query can keep the selected result between renders.
function toFollowUpApplications(page: PageResponse<JobApplicationDto>): FollowUpApplications {
    return {
        applications: page.content.map(toFollowUpApplication),
        totalCount: page.page.totalElements,
    };
}

/** The applications that went longest without an update, plus how many are stale in total. */
export function useFollowUpApplications() {
    return useQuery({
        queryKey: ["applications", followUpParams],
        queryFn: () => jobApplicationService.allJobApplications(followUpParams),
        select: toFollowUpApplications,
        staleTime: 1000 * 60 * 5,
    });
}
