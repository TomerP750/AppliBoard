package com.backend.appliboard.features.analytics.dto;

import java.time.LocalDate;

/**
 * One day of the activity chart.
 *
 * @param date      the day in the user's time zone
 * @param sent      applications applied on that day
 * @param responses of those, how many are no longer pending (same rule as the monthly responses)
 */
public record DailyActivityDto(
        LocalDate date,
        long sent,
        long responses
) {
}
