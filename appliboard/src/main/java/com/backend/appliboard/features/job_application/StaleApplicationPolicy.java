package com.backend.appliboard.features.job_application;

import java.time.Duration;
import java.time.Instant;

/**
 * Single definition of a stale application: one that hasn't been updated for {@link #STALE_AFTER}.
 * Used by the DTO flag, the list filter and the daily reminder job, so they always agree.
 */
public final class StaleApplicationPolicy {

    /** How long an application can go without updates before it counts as stale. */
    public static final Duration STALE_AFTER = Duration.ofDays(14);

    private StaleApplicationPolicy() {
    }

    /** Applications last updated before this instant are stale. */
    public static Instant staleCutoff(Instant now) {
        return now.minus(STALE_AFTER);
    }

    public static boolean isStale(Instant updatedAt, Instant now) {
        return updatedAt.isBefore(staleCutoff(now));
    }
}
