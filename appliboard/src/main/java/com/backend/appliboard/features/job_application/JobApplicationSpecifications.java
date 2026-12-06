package com.backend.appliboard.features.job_application;

import org.springframework.data.jpa.domain.Specification;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

public final class JobApplicationSpecifications {

    private static final char LIKE_ESCAPE = '!';

    private JobApplicationSpecifications() {
    }

    public static Specification<JobApplication> belongsToUser(UUID userId) {
        return (root, query, criteriaBuilder) -> criteriaBuilder.equal(root.get("user").get("id"), userId);
    }

    public static Specification<JobApplication> nameContains(String name) {
        return (root, query, criteriaBuilder) -> {
            if (name == null || name.isBlank()) {
                return criteriaBuilder.conjunction();
            }

            return criteriaBuilder.like(
                    criteriaBuilder.lower(root.get("name")),
                    "%" + escapeLikeWildcards(name.trim().toLowerCase()) + "%",
                    LIKE_ESCAPE
            );
        };
    }

    /**
     * Makes {@code %} and {@code _} in user input match literally instead of acting as LIKE wildcards.
     * '!' is the escape character, not a backslash, so it doesn't depend on how the database treats backslashes.
     */
    private static String escapeLikeWildcards(String value) {
        return value
                .replace(String.valueOf(LIKE_ESCAPE), LIKE_ESCAPE + String.valueOf(LIKE_ESCAPE))
                .replace("%", LIKE_ESCAPE + "%")
                .replace("_", LIKE_ESCAPE + "_");
    }

    public static Specification<JobApplication> hasStatuses(List<Status> statuses) {
        return (root, query, criteriaBuilder) -> {
            if (statuses == null || statuses.isEmpty()) {
                return criteriaBuilder.conjunction();
            }

            return root.get("status").in(statuses);
        };
    }

    public static Specification<JobApplication> hasPositions(List<Position> positions) {
        return (root, query, criteriaBuilder) -> {
            if (positions == null || positions.isEmpty()) {
                return criteriaBuilder.conjunction();
            }

            return root.get("position").in(positions);
        };
    }

    public static Specification<JobApplication> hasApplicationTypes(List<ApplicationType> applicationTypes) {
        return (root, query, criteriaBuilder) -> {
            if (applicationTypes == null || applicationTypes.isEmpty()) {
                return criteriaBuilder.conjunction();
            }

            return root.get("applicationType").in(applicationTypes);
        };
    }

    public static Specification<JobApplication> hasFavorite(Boolean isFavorite) {
        return (root, query, criteriaBuilder) -> {
            if (isFavorite == null) {
                return criteriaBuilder.conjunction();
            }

            return criteriaBuilder.equal(root.get("isFavorite"), isFavorite);
        };
    }

    /** {@code true}: only stale applications, {@code false}: only fresh ones, {@code null}: no filter. */
    public static Specification<JobApplication> hasStale(Boolean isStale, Instant now) {
        return (root, query, criteriaBuilder) -> {
            if (isStale == null) {
                return criteriaBuilder.conjunction();
            }

            Instant cutoff = StaleApplicationPolicy.staleCutoff(now);
            return isStale
                    ? criteriaBuilder.lessThan(root.<Instant>get("updatedAt"), cutoff)
                    : criteriaBuilder.greaterThanOrEqualTo(root.<Instant>get("updatedAt"), cutoff);
        };
    }
}
