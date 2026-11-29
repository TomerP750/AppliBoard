import axios from "axios";
import { baseApiUrl } from "../../../../shared/util/baseApi";
import type { AnalyticsDto } from "../models/AnalyticsDto";
import type { AnalyticsRange } from "../models/AnalyticsRange";
import type { DailyActivityDto } from "../models/DailyActivityDto";

export type DailyActivityParams = {
    range: AnalyticsRange;
    /** IANA name such as "Asia/Jerusalem", so days are counted in the user's time zone. */
    timeZone: string;
};

class AnalyticsService {

    async getAnalytics(): Promise<AnalyticsDto> {
        return (await axios.get(`${baseApiUrl}/api/analytics/get`)).data;
    }

    /** One entry per day of the range, oldest first, including empty days. */
    async getDailyActivity(params: DailyActivityParams): Promise<DailyActivityDto[]> {
        return (await axios.get(`${baseApiUrl}/api/analytics/activity`, { params })).data;
    }

}

const analyticsService = new AnalyticsService();
export default analyticsService;
