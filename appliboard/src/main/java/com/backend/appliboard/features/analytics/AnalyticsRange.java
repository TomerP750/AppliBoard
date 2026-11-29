package com.backend.appliboard.features.analytics;

import com.backend.appliboard.shared.exceptions.InvalidInputException;
import lombok.Getter;
import lombok.RequiredArgsConstructor;

/**
 * A rolling window that ends today (in the user's time zone), e.g. the last 7 days including today.
 * Rolling instead of "this week" so the charts never start empty on a Sunday or the 1st of the month.
 */
@Getter
@RequiredArgsConstructor
public enum AnalyticsRange {
    LAST_7_DAYS("7d", 7),
    LAST_30_DAYS("30d", 30);

    /** The value clients send, e.g. {@code ?range=30d}. */
    private final String param;
    private final int days;

    public static AnalyticsRange fromParam(String param) throws InvalidInputException {
        for (AnalyticsRange range : values()) {
            if (range.param.equalsIgnoreCase(param)) {
                return range;
            }
        }
        throw new InvalidInputException("Unknown range: use 7d or 30d");
    }
}
