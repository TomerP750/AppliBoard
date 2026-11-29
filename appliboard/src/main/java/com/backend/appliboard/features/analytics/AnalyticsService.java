package com.backend.appliboard.features.analytics;

import com.backend.appliboard.features.analytics.dto.AnalyticsDto;
import com.backend.appliboard.features.analytics.dto.DailyActivityDto;
import com.backend.appliboard.features.job_application.JobApplicationRepository;
import com.backend.appliboard.features.job_application.Status;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.time.DayOfWeek;
import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneId;
import java.time.temporal.TemporalAdjusters;
import java.util.EnumMap;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.TreeMap;
import java.util.UUID;

@Service
@Slf4j
@RequiredArgsConstructor
public class AnalyticsService implements IAnalyticsService {

    private final JobApplicationRepository jobApplicationRepository;
    private final AnalyticsCache analyticsCache;

    /**
     * Cached in Redis per user until the current week or month ends, or for at most 10 minutes.
     * Creating, deleting or changing the status of an application clears the user's cached analytics.
     */
    @Override
    public AnalyticsDto getAnalytics(UUID userId) {
        return analyticsCache.getOrLoad(userId, getNextPeriodBoundary(), () -> loadAnalytics(userId));
    }

    /**
     * Not cached: at most a month of one user's applications, read as two fields each.
     * Days are counted in {@code zoneId}, so an application sent at 23:30 lands on the user's day.
     */
    @Override
    public List<DailyActivityDto> getDailyActivity(UUID userId, AnalyticsRange range, ZoneId zoneId) {
        LocalDate today = LocalDate.now(zoneId);
        LocalDate firstDay = today.minusDays(range.getDays() - 1L);
        LocalDate dayAfterToday = today.plusDays(1);

        List<JobApplicationRepository.AppliedStatus> applications = jobApplicationRepository.findAppliedStatusesBetween(
                userId,
                firstDay.atStartOfDay(zoneId).toInstant(),
                dayAfterToday.atStartOfDay(zoneId).toInstant()
        );

        Map<LocalDate, DayCounts> countsByDay = countByDay(applications, zoneId);

        return firstDay.datesUntil(dayAfterToday)
                .map(day -> countsByDay.getOrDefault(day, DayCounts.EMPTY).toDto(day))
                .toList();
    }

    /** One pass over the applications: each one adds to "sent" and, if it's no longer pending, to "responses". */
    private static Map<LocalDate, DayCounts> countByDay(List<JobApplicationRepository.AppliedStatus> applications, ZoneId zoneId) {
        Map<LocalDate, DayCounts> countsByDay = new HashMap<>();

        for (JobApplicationRepository.AppliedStatus application : applications) {
            LocalDate day = LocalDate.ofInstant(application.getAppliedAt(), zoneId);
            boolean hasResponse = application.getStatus() != Status.PENDING;
            countsByDay.merge(day, DayCounts.ofOne(hasResponse), DayCounts::plus);
        }

        return countsByDay;
    }

    /** Counts for one day of the activity chart. Immutable, so merge() can combine two of them. */
    private record DayCounts(long sent, long responses) {

        static final DayCounts EMPTY = new DayCounts(0, 0);

        static DayCounts ofOne(boolean hasResponse) {
            return new DayCounts(1, hasResponse ? 1 : 0);
        }

        DayCounts plus(DayCounts other) {
            return new DayCounts(sent + other.sent, responses + other.responses);
        }

        DailyActivityDto toDto(LocalDate day) {
            return new DailyActivityDto(day, sent, responses);
        }
    }

    private AnalyticsDto loadAnalytics(UUID userId) {
        return new AnalyticsDto(
                getTotalApplicationSent(userId),
                getWeeklyApplicationsSent(userId),
                getCountByStatus(userId),
                getWeeklyApplicationsByDay(userId),
                getTotalMonthlySent(userId),
                getTotalMonthlyResponses(userId)
        );
    }

    private Long getTotalApplicationSent(UUID userId) {
        return jobApplicationRepository.countByUserId(userId);
    }

    private Long getWeeklyApplicationsSent(UUID userId) {
        Instant startOfWeek = getStartOfCurrentWeek();
        Instant startOfNextWeek = getStartOfNextWeek(startOfWeek);

        return jobApplicationRepository.countByUserIdAndAppliedAtGreaterThanEqualAndAppliedAtLessThan(
                userId,
                startOfWeek,
                startOfNextWeek
        );
    }

    private Long getTotalMonthlySent(UUID userId) {
        Instant startOfMonth = getStartOfCurrentMonth();
        Instant startOfNextMonth = getStartOfNextMonth(startOfMonth);

        return jobApplicationRepository.countByUserIdAndAppliedAtGreaterThanEqualAndAppliedAtLessThanAndStatusNot(
                userId,
                startOfMonth,
                startOfNextMonth,
                Status.PENDING
        );
    }

    private Map<Integer, Long> getTotalMonthlyResponses(UUID userId) {
        Instant startOfMonth = getStartOfCurrentMonth();
        Instant startOfNextMonth = getStartOfNextMonth(startOfMonth);
        Map<Integer, Long> countByDay = createEmptyMonthCountMap();

        for (JobApplicationRepository.DayOfMonthCount dayCount : jobApplicationRepository.countResponsesByDayForCurrentMonth(
                userId,
                startOfMonth,
                startOfNextMonth,
                Status.PENDING
        )) {
            countByDay.put(dayCount.getDayOfMonth(), dayCount.getCount());
        }

        return countByDay;
    }

    private Map<Status, Long> getCountByStatus(UUID userId) {
        Map<Status, Long> countByStatus = createEmptyStatusCountMap();
        addSavedStatusCounts(userId, countByStatus);

        return countByStatus;
    }

    private Map<DayOfWeek, Long> getWeeklyApplicationsByDay(UUID userId) {
        Instant startOfWeek = getStartOfCurrentWeek();
        Instant startOfNextWeek = getStartOfNextWeek(startOfWeek);
        return DayOfWeekCounts.fromDayCounts(
                jobApplicationRepository.countByDayForCurrentWeek(userId, startOfWeek, startOfNextWeek)
        );
    }

    private Map<Status, Long> createEmptyStatusCountMap() {
        Map<Status, Long> countByStatus = new EnumMap<>(Status.class);
        for (Status status : Status.values()) {
            countByStatus.put(status, 0L);
        }

        return countByStatus;
    }

    private void addSavedStatusCounts(UUID userId, Map<Status, Long> countByStatus) {
        for (JobApplicationRepository.StatusCount statusCount : jobApplicationRepository.countByStatusForUser(userId)) {
            countByStatus.put(statusCount.getStatus(), statusCount.getCount());
        }
    }

    /**
     * The earlier of the next week start and the next month start: the moment the weekly or monthly figures reset.
     */
    private Instant getNextPeriodBoundary() {
        Instant startOfNextWeek = getStartOfNextWeek(getStartOfCurrentWeek());
        Instant startOfNextMonth = getStartOfNextMonth(getStartOfCurrentMonth());

        return startOfNextWeek.isBefore(startOfNextMonth) ? startOfNextWeek : startOfNextMonth;
    }

    private Instant getStartOfCurrentWeek() {
        ZoneId zoneId = ZoneId.systemDefault();
        LocalDate currentSunday = LocalDate.now(zoneId)
                .with(TemporalAdjusters.previousOrSame(DayOfWeek.SUNDAY));

        return currentSunday.atStartOfDay(zoneId).toInstant();
    }

    private Instant getStartOfNextWeek(Instant startOfWeek) {
        return startOfWeek.atZone(ZoneId.systemDefault())
                .plusWeeks(1)
                .toInstant();
    }

    private Instant getStartOfCurrentMonth() {
        ZoneId zoneId = ZoneId.systemDefault();
        LocalDate firstOfMonth = LocalDate.now(zoneId).withDayOfMonth(1);

        return firstOfMonth.atStartOfDay(zoneId).toInstant();
    }

    private Instant getStartOfNextMonth(Instant startOfMonth) {
        return startOfMonth.atZone(ZoneId.systemDefault())
                .plusMonths(1)
                .toInstant();
    }

    private Map<Integer, Long> createEmptyMonthCountMap() {
        Map<Integer, Long> countByDay = new TreeMap<>();
        for (int day = 1; day <= 31; day++) {
            countByDay.put(day, 0L);
        }

        return countByDay;
    }
}
