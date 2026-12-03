package com.backend.appliboard.features.job_application;

/**
 * How the application started: the user applied on their own, someone referred them,
 * or HR/a recruiter reached out first.
 */
public enum ApplicationType {
    REGULAR, REFERRAL, HR_OUTREACH;

    /**
     * Used when a client doesn't send a type, and for rows created before the type existed.
     * The {@code @ColumnDefault} on {@code JobApplication.applicationType} repeats it as a literal: change both together.
     */
    public static final ApplicationType DEFAULT = REGULAR;
}
