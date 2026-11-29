package com.backend.appliboard.features.analytics;

import com.backend.appliboard.features.analytics.dto.AnalyticsDto;
import com.backend.appliboard.features.analytics.dto.DailyActivityDto;
import com.backend.appliboard.infrastructures.security.PrincipalUser;
import com.backend.appliboard.shared.exceptions.InvalidInputException;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.time.DateTimeException;
import java.time.ZoneId;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/analytics")
@RequiredArgsConstructor
public class AnalyticsController {

    private final AnalyticsService analyticsService;

    @GetMapping("/get")
    public AnalyticsDto getAnalytics(@AuthenticationPrincipal PrincipalUser principalUser) {
        UUID userId = principalUser.getUserId();
        return analyticsService.getAnalytics(userId);
    }

    /**
     * Applications sent and responses per day for a rolling range ending today.
     * {@code timeZone} is an IANA name such as "Asia/Jerusalem"; the server's zone is used when it's missing.
     */
    @GetMapping("/activity")
    public List<DailyActivityDto> getDailyActivity(@AuthenticationPrincipal PrincipalUser principalUser,
                                                   @RequestParam(name = "range", defaultValue = "7d") String range,
                                                   @RequestParam(name = "timeZone", required = false) String timeZone) throws InvalidInputException {
        UUID userId = principalUser.getUserId();
        return analyticsService.getDailyActivity(userId, AnalyticsRange.fromParam(range), toZoneId(timeZone));
    }

    private static ZoneId toZoneId(String timeZone) throws InvalidInputException {
        if (timeZone == null || timeZone.isBlank()) {
            return ZoneId.systemDefault();
        }
        try {
            return ZoneId.of(timeZone);
        } catch (DateTimeException e) {
            throw new InvalidInputException("Unknown time zone: " + timeZone);
        }
    }

}
