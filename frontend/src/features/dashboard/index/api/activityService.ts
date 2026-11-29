import axios from "axios";
import { baseApiUrl } from "../../../../shared/util/baseApi";
import type { PageResponse } from "../../../../shared/models/PageResponse";
import type { ActivityDto } from "../models/ActivityDto";

export type AllActivitiesParams = {
    page?: number;
    size?: number;
};

class ActivityService {

    /** Newest first; the backend sorts by createdAt descending. */
    async allActivities(params: AllActivitiesParams = {}): Promise<PageResponse<ActivityDto>> {
        return (await axios.get(`${baseApiUrl}/api/activity`, { params })).data;
    }

}

const activityService = new ActivityService();
export default activityService;
