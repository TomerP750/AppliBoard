package com.backend.appliboard.features.job_application;

import com.backend.appliboard.features.activity.ActivityService;
import com.backend.appliboard.features.activity.ActivityType;
import com.backend.appliboard.features.job_application.dto.CreateJobApplicationDto;
import com.backend.appliboard.features.job_application.dto.JobApplicationFilterDto;
import com.backend.appliboard.features.job_application.dto.JobApplicationDto;
import com.backend.appliboard.features.job_application.dto.UpdateJobApplicationDto;
import com.backend.appliboard.features.user.User;
import com.backend.appliboard.features.user.UserService;
import com.backend.appliboard.shared.dto.PageResponse;
import com.backend.appliboard.shared.exceptions.NotFoundException;
import com.backend.appliboard.shared.exceptions.UnauthorizedException;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.Objects;
import java.util.UUID;

@Service
@Slf4j
@RequiredArgsConstructor
public class JobApplicationService implements IJobApplicationService {

    private final JobApplicationRepository jobApplicationRepository;
    private final UserService userService;
    private final ActivityService activityService;
    private final ApplicationEventPublisher eventPublisher;


    /**
     * MySQL filters, sorts and pages the user's applications with Specifications.
     */
    @Override
    public PageResponse<JobApplicationDto> allJobApplications(UUID userId, JobApplicationFilterDto filters, Pageable pageable) {
        log.info("Fetching Job Applications");

        Page<JobApplication> applications = jobApplicationRepository.findAll(userApplicationsMatching(userId, filters), pageable);

        return PageResponse.from(applications.map(JobApplicationMapper::toDto));
    }

    @Override
    public JobApplicationDto oneJobApplication(UUID userId, UUID jobApplicationId) throws NotFoundException, UnauthorizedException {
        JobApplication jobApplication = fetchJobApplicationEntity(jobApplicationId);
        if (!userId.equals(jobApplication.getUser().getId())) {
            throw new UnauthorizedException("Cannot access this job application");
        }

        return JobApplicationMapper.toDto(jobApplication);
    }

    @Override
    @Transactional
    public void createJobApplication(UUID userId, CreateJobApplicationDto dto) throws NotFoundException {

        log.info("Creating Job Application");

        User user = userService.fetchUserEntity(userId);

        JobApplication jobApplication = JobApplication.builder()
                .name(dto.name())
                .status(dto.status())
                .city(dto.city())
                .isFavorite(false)
                .position(dto.position())
                .applicationType(Objects.requireNonNullElse(dto.applicationType(), ApplicationType.DEFAULT))
                .note(dto.note())
                .user(user)
                .build();

        jobApplicationRepository.save(jobApplication);

        log.info("Created Job Application");

        activityService.createActivity(user, jobApplication.getName(), ActivityType.CREATED);
        publishApplicationsChanged(userId);
    }

    @Override
    @Transactional
    public void updateJobApplication(UUID userId, UUID jobApplicationId, UpdateJobApplicationDto dto) throws NotFoundException, UnauthorizedException {

        log.info("Updating Job Application");

        JobApplication jobApplication = fetchJobApplicationEntity(jobApplicationId);
        if (!userId.equals(jobApplication.getUser().getId())) {
            throw new UnauthorizedException("Cannot update this job application");
        }

        if (dto.name() != null) {
            jobApplication.setName(dto.name());
        }
        if (dto.city() != null) {
            jobApplication.setCity(dto.city());
        }
        if (dto.status() != null) {
            jobApplication.setStatus(dto.status());
        }
        if (dto.position() != null) {
            jobApplication.setPosition(dto.position());
        }
        if (dto.applicationType() != null) {
            jobApplication.setApplicationType(dto.applicationType());
        }
        if (dto.isFavorite() != null) {
            jobApplication.setIsFavorite(dto.isFavorite());
        }
        if (dto.note() != null) {
            jobApplication.setNote(dto.note());
        }

        jobApplicationRepository.save(jobApplication);

        log.info("Job application updated");

        activityService.createActivity(jobApplication.getUser(), jobApplication.getName(), ActivityType.UPDATED);
        if (dto.status() != null) {
            publishApplicationsChanged(userId);
        }
    }

    @Override
    @Transactional
    public void deleteJobApplication(UUID userId, UUID jobApplicationId) throws NotFoundException, UnauthorizedException {

        log.info("Deleting Job Application");

        JobApplication jobApplication = fetchJobApplicationEntity(jobApplicationId);

        if (!userId.equals(jobApplication.getUser().getId())) {
            throw new UnauthorizedException("Cannot delete this job application");
        }

        jobApplicationRepository.deleteById(jobApplicationId);

        log.info("Deleted Job Application");

        activityService.createActivity(jobApplication.getUser(), jobApplication.getName(), ActivityType.DELETED);
        publishApplicationsChanged(userId);
    }

    @Override
    @Transactional
    public boolean toggleJobApplicationFavorite(UUID userId, UUID jobApplicationId) throws NotFoundException, UnauthorizedException {

        log.info("Toggling Favorite");

        JobApplication jobApplication = fetchJobApplicationEntity(jobApplicationId);
        if (!userId.equals(jobApplication.getUser().getId())) {
            throw new UnauthorizedException("Cannot toggle favorite for this job application");
        }
        jobApplication.setIsFavorite(!jobApplication.getIsFavorite());
        jobApplicationRepository.save(jobApplication);

        log.info("Toggled");
        return jobApplication.getIsFavorite();
    }

    /**
     * Tells listeners (such as the analytics cache) that the user's aggregated figures may have changed.
     */
    private void publishApplicationsChanged(UUID userId) {
        eventPublisher.publishEvent(new JobApplicationsChangedEvent(userId));
    }

    private JobApplication fetchJobApplicationEntity(UUID jobApplicationId) throws NotFoundException {
        return jobApplicationRepository.findById(jobApplicationId)
                .orElseThrow(() -> new NotFoundException("Not found"));
    }

    private static Specification<JobApplication> userApplicationsMatching(UUID userId, JobApplicationFilterDto filters) {
        Specification<JobApplication> specification = JobApplicationSpecifications.belongsToUser(userId);
        if (filters == null) {
            return specification;
        }

        return specification
                .and(JobApplicationSpecifications.nameContains(filters.name()))
                .and(JobApplicationSpecifications.hasStatuses(filters.statuses()))
                .and(JobApplicationSpecifications.hasPositions(filters.positions()))
                .and(JobApplicationSpecifications.hasApplicationTypes(filters.applicationTypes()))
                .and(JobApplicationSpecifications.hasFavorite(filters.isFavorite()))
                .and(JobApplicationSpecifications.hasStale(filters.isStale(), Instant.now()));
    }

}
