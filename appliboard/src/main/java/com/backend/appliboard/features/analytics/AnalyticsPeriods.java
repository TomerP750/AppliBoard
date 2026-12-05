package com.backend.appliboard.features.analytics;

import java.time.DayOfWeek;
import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneId;
import java.time.temporal.TemporalAdjusters;

/**
 * The current week and month for one analytics request, all computed from a single date, so every figure in the
 * request counts the same week and month. Weeks start on Sunday. Each period runs from its start up to, but not
 * including, the start of the next one.
 */
record AnalyticsPeriods(Instant startOfWeek, Instant startOfNextWeek, Instant startOfMonth, Instant startOfNextMonth) {

    static AnalyticsPeriods containing(LocalDate today, ZoneId zoneId) {
        LocalDate firstDayOfWeek = today.with(TemporalAdjusters.previousOrSame(DayOfWeek.SUNDAY));
        LocalDate firstDayOfMonth = today.withDayOfMonth(1);

        return new AnalyticsPeriods(
                firstDayOfWeek.atStartOfDay(zoneId).toInstant(),
                firstDayOfWeek.plusWeeks(1).atStartOfDay(zoneId).toInstant(),
                firstDayOfMonth.atStartOfDay(zoneId).toInstant(),
                firstDayOfMonth.plusMonths(1).atStartOfDay(zoneId).toInstant()
        );
    }

    /**
     * The moment the weekly or monthly figures reset, whichever comes first.
     */
    Instant nextReset() {
        return startOfNextWeek.isBefore(startOfNextMonth) ? startOfNextWeek : startOfNextMonth;
    }
}
