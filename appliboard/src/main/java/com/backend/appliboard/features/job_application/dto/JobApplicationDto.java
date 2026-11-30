package com.backend.appliboard.features.job_application.dto;

import com.backend.appliboard.features.job_application.ApplicationType;
import com.backend.appliboard.features.job_application.Position;
import com.backend.appliboard.features.job_application.Status;

import java.time.Instant;
import java.util.UUID;

public record JobApplicationDto(
        UUID id,
        String name,
        String city,
        Status status,
        Position position,
        ApplicationType applicationType,
        Boolean isFavorite,
        String note,
        Instant appliedAt,
        Instant updatedAt,
        Boolean isStale
) {
}
