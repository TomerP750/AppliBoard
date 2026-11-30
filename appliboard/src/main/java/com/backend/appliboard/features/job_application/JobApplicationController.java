package com.backend.appliboard.features.job_application;

import com.backend.appliboard.features.job_application.dto.CreateJobApplicationDto;
import com.backend.appliboard.features.job_application.dto.JobApplicationFilterDto;
import com.backend.appliboard.features.job_application.dto.JobApplicationDto;
import com.backend.appliboard.features.job_application.dto.UpdateJobApplicationDto;
import com.backend.appliboard.infrastructures.security.PrincipalUser;
import com.backend.appliboard.shared.dto.PageResponse;
import com.backend.appliboard.shared.exceptions.NotFoundException;
import com.backend.appliboard.shared.exceptions.UnauthorizedException;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/ja")
@RequiredArgsConstructor
public class JobApplicationController {

    private final JobApplicationService jobApplicationService;


    /** "newest"/"oldest" sort by applied date; "least-recently-updated" puts the longest-untouched first. */
    private Pageable createApplicationsPageable(int page, int size, String sort) {
        return PageRequest.of(Math.max(page, 0), Math.max(size, 1), toSort(sort));
    }

    private static Sort toSort(String sort) {
        if ("least-recently-updated".equalsIgnoreCase(sort)) {
            return Sort.by(Sort.Direction.ASC, "updatedAt");
        }
        if ("oldest".equalsIgnoreCase(sort)) {
            return Sort.by(Sort.Direction.ASC, "appliedAt");
        }
        return Sort.by(Sort.Direction.DESC, "appliedAt");
    }

    @GetMapping("/all")
    public PageResponse<JobApplicationDto> allJobApplications(@AuthenticationPrincipal PrincipalUser user,
                                                      @RequestParam(name = "name", required = false) String name,
                                                      @RequestParam(name = "statuses", required = false) List<Status> statuses,
                                                      @RequestParam(name = "positions", required = false) List<Position> positions,
                                                      @RequestParam(name = "applicationTypes", required = false) List<ApplicationType> applicationTypes,
                                                      @RequestParam(name = "favorites", required = false) Boolean favorites,
                                                      @RequestParam(name = "stale", required = false) Boolean stale,
                                                      @RequestParam(name = "sort", defaultValue = "newest") String sort,
                                                      @RequestParam(name = "page", defaultValue = "0") int page,
                                                      @RequestParam(name = "size", defaultValue = "10") int size) {

        Pageable pageable = createApplicationsPageable(page, size, sort);
        JobApplicationFilterDto filters = new JobApplicationFilterDto(name, statuses, positions, applicationTypes, favorites, stale);
        UUID userId = user.getUserId();
        return jobApplicationService.allJobApplications(userId, filters, pageable);
    }

    @GetMapping("/{jobApplicationId}")
    public JobApplicationDto oneJobApplication(@AuthenticationPrincipal PrincipalUser user, @PathVariable UUID jobApplicationId) throws NotFoundException, UnauthorizedException {
        UUID userId = user.getUserId();
        return jobApplicationService.oneJobApplication(userId, jobApplicationId);
    }

    @PostMapping("/create")
    public void createJobApplication(@AuthenticationPrincipal PrincipalUser user, @Valid @RequestBody CreateJobApplicationDto dto) throws NotFoundException {
        UUID userId = user.getUserId();
        jobApplicationService.createJobApplication(userId, dto);
    }

    @PutMapping("/update/{jobApplicationId}")
    public void updateJobApplication(@AuthenticationPrincipal PrincipalUser user,
                                     @PathVariable UUID jobApplicationId,
                                     @Valid @RequestBody UpdateJobApplicationDto dto) throws NotFoundException, UnauthorizedException {
        UUID userId = user.getUserId();
        jobApplicationService.updateJobApplication(userId, jobApplicationId, dto);
    }

    @DeleteMapping("/delete/{jobApplicationId}")
    public void deleteJobApplication(@AuthenticationPrincipal PrincipalUser user, @PathVariable UUID jobApplicationId) throws UnauthorizedException, NotFoundException {
        UUID userId = user.getUserId();
        jobApplicationService.deleteJobApplication(userId, jobApplicationId);
    }

    @PatchMapping("/toggle-favorite/{jobApplicationId}")
    public boolean toggleJobApplicationFavorite(@AuthenticationPrincipal PrincipalUser user, @PathVariable UUID jobApplicationId) throws NotFoundException, UnauthorizedException {
        UUID userId = user.getUserId();
        return jobApplicationService.toggleJobApplicationFavorite(userId, jobApplicationId);
    }


}
