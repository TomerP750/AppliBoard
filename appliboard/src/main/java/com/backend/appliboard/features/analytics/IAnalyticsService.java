package com.backend.appliboard.features.analytics;

import com.backend.appliboard.features.analytics.dto.AnalyticsDto;
import com.backend.appliboard.features.analytics.dto.DailyActivityDto;

import java.time.ZoneId;
import java.util.List;
import java.util.UUID;

public interface IAnalyticsService {

    AnalyticsDto getAnalytics(UUID userId);

    /** One entry per day of the range, oldest first, including days with no activity. */
    List<DailyActivityDto> getDailyActivity(UUID userId, AnalyticsRange range, ZoneId zoneId);

}
