package com.backend.appliboard;

import com.backend.appliboard.features.job_application.ApplicationType;
import com.backend.appliboard.features.job_application.JobApplication;
import com.backend.appliboard.features.job_application.JobApplicationSpecifications;
import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Expression;
import jakarta.persistence.criteria.Path;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;
import org.junit.jupiter.params.provider.NullAndEmptySource;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertSame;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
public class JobApplicationSpecificationsTest {

    @Mock
    private Root<JobApplication> root;

    @Mock
    private CriteriaQuery<?> query;

    @Mock
    private CriteriaBuilder criteriaBuilder;

    @Mock
    private Path<String> namePath;

    @Mock
    private Expression<String> lowerName;

    @Mock
    private Path<Object> applicationTypePath;

    @Mock
    private Predicate predicate;

    @ParameterizedTest(name = "\"{0}\" -> {1}")
    @CsvSource(delimiter = '|', value = {
            "Google    | %google%",
            "100%      | %100!%%",
            "a_b       | %a!_b%",
            "wow!      | %wow!!%"
    })
    public void nameContains_ShouldEscapeLikeWildcards_SoTheyMatchLiterally(String search, String expectedPattern) {
        when(root.<String>get("name")).thenReturn(namePath);
        when(criteriaBuilder.lower(namePath)).thenReturn(lowerName);

        JobApplicationSpecifications.nameContains(search).toPredicate(root, query, criteriaBuilder);

        verify(criteriaBuilder).like(lowerName, expectedPattern, '!');
    }

    @ParameterizedTest
    @NullAndEmptySource
    public void hasApplicationTypes_ShouldNotFilter_WhenNoTypesAreRequested(List<ApplicationType> applicationTypes) {
        when(criteriaBuilder.conjunction()).thenReturn(predicate);

        Predicate result = JobApplicationSpecifications.hasApplicationTypes(applicationTypes)
                .toPredicate(root, query, criteriaBuilder);

        assertSame(predicate, result);
        verify(root, never()).get(anyString());
    }

    @Test
    public void hasApplicationTypes_ShouldMatchRequestedTypes_WhenTypesAreRequested() {
        List<ApplicationType> applicationTypes = List.of(ApplicationType.REFERRAL, ApplicationType.HR_OUTREACH);
        when(root.get("applicationType")).thenReturn(applicationTypePath);
        when(applicationTypePath.in(applicationTypes)).thenReturn(predicate);

        Predicate result = JobApplicationSpecifications.hasApplicationTypes(applicationTypes)
                .toPredicate(root, query, criteriaBuilder);

        assertSame(predicate, result);
    }
}
