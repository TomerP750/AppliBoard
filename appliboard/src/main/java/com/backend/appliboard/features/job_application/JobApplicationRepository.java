package com.backend.appliboard.features.job_application;

import com.backend.appliboard.features.job_application.dto.StaleApplication;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.Instant;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface JobApplicationRepository extends JpaRepository<JobApplication, UUID>, JpaSpecificationExecutor<JobApplication> {

    Long countByUserId(UUID userId);

    Optional<JobApplication> findByIdAndUserId(UUID id, UUID userId);

    /** Applications the user sent from {@code from} (inclusive) up to {@code until} (exclusive), e.g. this week or month. */
    Long countByUserIdAndAppliedAtGreaterThanEqualAndAppliedAtLessThan(
            UUID userId,
            Instant from,
            Instant until
    );

    /**
     * Applications not updated since {@code cutoff}, in one of {@code activeStatuses},
     * that have no notification created since their last update (prevents daily duplicates).
     * Selects only the fields the reminder needs (no entity loading, no join to users).
     */
    @Query("""
            SELECT new com.backend.appliboard.features.job_application.dto.StaleApplication(
                       j.user.id, j.id, j.name, j.updatedAt)
            FROM JobApplication j
            WHERE j.updatedAt < :cutoff
              AND j.status IN :activeStatuses
              AND NOT EXISTS (
                  SELECT n FROM Notification n
                  WHERE n.jobApplicationId = j.id
                    AND n.createdAt >= j.updatedAt
              )
            """)
    List<StaleApplication> findStaleWithoutNotification(
            @Param("cutoff") Instant cutoff,
            @Param("activeStatuses") List<Status> activeStatuses
    );

    @Query("""
            SELECT j.status AS status, COUNT(j) AS count
            FROM JobApplication j
            WHERE j.user.id = :userId
            GROUP BY j.status
            """)
    List<StatusCount> countByStatusForUser(@Param("userId") UUID userId);

    /**
     * Uses HQL's portable {@code extract(day of week ...)}, which Hibernate renders for each database
     * and always returns 1 for Sunday through 7 for Saturday (see {@code DayOfWeekCounts}).
     */
    @Query("""
            SELECT extract(day of week from j.appliedAt) AS dayOfWeek, COUNT(j) AS count
            FROM JobApplication j
            WHERE j.user.id = :userId
            AND j.appliedAt >= :startOfWeek
            AND j.appliedAt < :startOfNextWeek
            GROUP BY extract(day of week from j.appliedAt)
            """)
    List<DayCount> countByDayForCurrentWeek(
            @Param("userId") UUID userId,
            @Param("startOfWeek") Instant startOfWeek,
            @Param("startOfNextWeek") Instant startOfNextWeek
    );

    @Query("""
            SELECT extract(day from j.appliedAt) AS dayOfMonth, COUNT(j) AS count
            FROM JobApplication j
            WHERE j.user.id = :userId
            AND j.appliedAt >= :startOfMonth
            AND j.appliedAt < :startOfNextMonth
            AND j.status <> :pendingStatus
            GROUP BY extract(day from j.appliedAt)
            """)
    List<DayOfMonthCount> countResponsesByDayForCurrentMonth(
            @Param("userId") UUID userId,
            @Param("startOfMonth") Instant startOfMonth,
            @Param("startOfNextMonth") Instant startOfNextMonth,
            @Param("pendingStatus") Status pendingStatus
    );

    /** Only the two fields the activity chart needs; no entity loading. */
    @Query("""
            SELECT j.appliedAt AS appliedAt, j.status AS status
            FROM JobApplication j
            WHERE j.user.id = :userId
            AND j.appliedAt >= :from
            AND j.appliedAt < :until
            """)
    List<AppliedStatus> findAppliedStatusesBetween(
            @Param("userId") UUID userId,
            @Param("from") Instant from,
            @Param("until") Instant until
    );

    interface AppliedStatus {
        Instant getAppliedAt();

        Status getStatus();
    }

    interface StatusCount {
        Status getStatus();

        Long getCount();
    }

    interface DayCount {
        Integer getDayOfWeek();

        Long getCount();
    }

    interface DayOfMonthCount {
        Integer getDayOfMonth();

        Long getCount();
    }
}
