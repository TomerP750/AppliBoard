package com.backend.appliboard.features.weekly_review;

import com.backend.appliboard.features.weekly_review.dto.WeeklyReviewDto;
import com.backend.appliboard.features.weekly_review.dto.WeeklyReviewStatusDto;
import com.backend.appliboard.shared.exceptions.FoundException;
import com.backend.appliboard.shared.exceptions.NotFoundException;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.UUID;

public interface IWeeklyReviewService {

    /**
     * Returns the review for the current window (Sunday 08:00 to the next Sunday 08:00), or {@code null} in
     * the review field, plus the week a new review would analyze and when the next window opens.
     */
    WeeklyReviewStatusDto getCurrentReview(UUID userId);

    /**
     * Computes last week's consistency stats, asks the AI to review them and saves the result.
     *
     * @throws FoundException if the user already generated a review in the current window
     */
    WeeklyReviewDto generateReview(UUID userId) throws FoundException, NotFoundException;

    /** Newest week first. */
    Page<WeeklyReviewDto> getHistory(UUID userId, Pageable pageable);
}
