package com.backend.appliboard.features.job_application;

import com.backend.appliboard.features.job_application.dto.CreateJobApplicationDto;
import com.backend.appliboard.features.job_application.dto.JobApplicationFilterDto;
import com.backend.appliboard.features.job_application.dto.JobApplicationDto;
import com.backend.appliboard.features.job_application.dto.UpdateJobApplicationDto;
import com.backend.appliboard.shared.dto.PageResponse;
import com.backend.appliboard.shared.exceptions.NotFoundException;
import org.springframework.data.domain.Pageable;

import java.util.UUID;

/**
 * Another user's application is reported as {@link NotFoundException}, the same as a missing one,
 * so callers can't tell which IDs exist.
 */
public interface IJobApplicationService {

    /** {@code filterDto} may be null; null, empty or blank filter fields don't filter. */
    PageResponse<JobApplicationDto> allJobApplications(UUID userId, JobApplicationFilterDto filterDto, Pageable pageable);

    JobApplicationDto oneJobApplication(UUID userId, UUID jobApplicationId) throws NotFoundException;

    void createJobApplication(UUID userId, CreateJobApplicationDto dto) throws NotFoundException;

    /** Null fields in {@code dto} keep their current values. */
    void updateJobApplication(UUID userId, UUID jobApplicationId, UpdateJobApplicationDto dto) throws NotFoundException;

    void deleteJobApplication(UUID userId, UUID jobApplicationId) throws NotFoundException;

    /** @return the new favorite state */
    boolean toggleJobApplicationFavorite(UUID userId, UUID jobApplicationId) throws NotFoundException;
}
