package com.backend.appliboard;

import com.backend.appliboard.features.analytics.AnalyticsCache;
import com.backend.appliboard.features.analytics.AnalyticsService;
import com.backend.appliboard.features.analytics.dto.AnalyticsDto;
import com.backend.appliboard.features.job_application.JobApplicationRepository;
import com.backend.appliboard.features.job_application.Status;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.DayOfWeek;
import java.time.Duration;
import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneId;
import java.time.temporal.TemporalAdjusters;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.function.Supplier;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.verifyNoInteractions;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
public class AnalyticsServiceTest {

    private static final UUID USER_ID = UUID.fromString("11111111-1111-1111-1111-111111111111");
    private static final long WEEKLY_SENT = 3L;
    private static final long MONTHLY_SENT = 9L;

    @Mock
    private JobApplicationRepository jobApplicationRepository;

    @Mock
    private AnalyticsCache analyticsCache;

    @InjectMocks
    private AnalyticsService analyticsService;

    @Test
    public void getAnalytics_ShouldReturnCachedAnalytics_WithoutQueryingDatabase() {
        AnalyticsDto cachedAnalytics = new AnalyticsDto(1L, 1L, Map.of(), Map.of(), 1L, Map.of());
        when(analyticsCache.getOrLoad(eq(USER_ID), any(), any())).thenReturn(cachedAnalytics);

        AnalyticsDto result = analyticsService.getAnalytics(USER_ID);

        assertSame(cachedAnalytics, result);
        verifyNoInteractions(jobApplicationRepository);
    }

    @Test
    public void getAnalytics_ShouldExpireCacheWithinAWeek_SoWeeklyAndMonthlyFiguresNeverOutliveTheirPeriod() {
        Instant before = Instant.now();

        analyticsService.getAnalytics(USER_ID);

        ArgumentCaptor<Instant> boundaryCaptor = ArgumentCaptor.forClass(Instant.class);
        verify(analyticsCache).getOrLoad(eq(USER_ID), boundaryCaptor.capture(), any());
        Instant boundary = boundaryCaptor.getValue();
        assertTrue(boundary.isAfter(before), "The period boundary must be in the future: " + boundary);
        assertTrue(!boundary.isAfter(before.plus(Duration.ofDays(7))), "The next week starts within 7 days: " + boundary);
    }

    @Test
    public void getAnalytics_ShouldLoadZeroFilledAnalyticsFromDatabase_WhenCacheMissesAndUserHasNoApplications() {
        loadAnalyticsFromDatabaseOnCacheMiss();
        stubTotalsAndBreakdownsAsEmpty();
        when(jobApplicationRepository.countByUserIdAndAppliedAtGreaterThanEqualAndAppliedAtLessThan(eq(USER_ID), any(), any()))
                .thenReturn(0L);

        AnalyticsDto result = analyticsService.getAnalytics(USER_ID);

        assertEquals(0L, result.totalApplicationsSent());
        assertEquals(0L, result.weeklyApplicationsSent());
        assertEquals(0L, result.totalMonthlySent());
        assertEquals(Status.values().length, result.countByStatus().size());
        assertTrue(result.countByStatus().values().stream().allMatch(count -> count == 0L));
        assertEquals(DayOfWeek.values().length, result.weeklyApplicationsByDay().size());
        assertEquals(31, result.totalMonthlyResponses().size());
    }

    /**
     * The monthly count must use this month's bounds and the status-free count, so pending applications are
     * included. The week and month get different counts, so a mix-up between them fails the assertions, and a
     * status-filtered query would leave the month stub unused, which strict stubbing reports.
     */
    @Test
    public void getAnalytics_ShouldCountThisMonthsApplicationsSeparatelyFromThisWeek_WhenCacheMisses() {
        ZoneId zoneId = ZoneId.systemDefault();
        LocalDate today = LocalDate.now(zoneId);
        LocalDate firstDayOfWeek = today.with(TemporalAdjusters.previousOrSame(DayOfWeek.SUNDAY));
        LocalDate firstDayOfMonth = today.withDayOfMonth(1);
        loadAnalyticsFromDatabaseOnCacheMiss();
        stubTotalsAndBreakdownsAsEmpty();
        when(jobApplicationRepository.countByUserIdAndAppliedAtGreaterThanEqualAndAppliedAtLessThan(
                USER_ID, startOf(firstDayOfWeek, zoneId), startOf(firstDayOfWeek.plusWeeks(1), zoneId)))
                .thenReturn(WEEKLY_SENT);
        when(jobApplicationRepository.countByUserIdAndAppliedAtGreaterThanEqualAndAppliedAtLessThan(
                USER_ID, startOf(firstDayOfMonth, zoneId), startOf(firstDayOfMonth.plusMonths(1), zoneId)))
                .thenReturn(MONTHLY_SENT);

        AnalyticsDto result = analyticsService.getAnalytics(USER_ID);

        assertEquals(MONTHLY_SENT, result.totalMonthlySent());
        assertEquals(WEEKLY_SENT, result.weeklyApplicationsSent());
    }

    /** Stubs every query except the date-range count, which each test stubs for what it checks. */
    private void stubTotalsAndBreakdownsAsEmpty() {
        when(jobApplicationRepository.countByUserId(USER_ID)).thenReturn(0L);
        when(jobApplicationRepository.countByStatusForUser(USER_ID)).thenReturn(List.of());
        when(jobApplicationRepository.countByDayForCurrentWeek(eq(USER_ID), any(), any())).thenReturn(List.of());
        when(jobApplicationRepository.countResponsesByDayForCurrentMonth(eq(USER_ID), any(), any(), eq(Status.PENDING)))
                .thenReturn(List.of());
    }

    /** Simulates a cache miss: the analytics cache calls the loader (the database queries) it was given. */
    private void loadAnalyticsFromDatabaseOnCacheMiss() {
        when(analyticsCache.getOrLoad(eq(USER_ID), any(), any()))
                .thenAnswer(invocation -> invocation.<Supplier<AnalyticsDto>>getArgument(2).get());
    }

    private static Instant startOf(LocalDate day, ZoneId zoneId) {
        return day.atStartOfDay(zoneId).toInstant();
    }
}
