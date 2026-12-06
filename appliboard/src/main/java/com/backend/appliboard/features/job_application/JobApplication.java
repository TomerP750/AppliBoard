package com.backend.appliboard.features.job_application;

import com.backend.appliboard.features.user.User;
import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.ColumnDefault;
import org.hibernate.annotations.OnDelete;
import org.hibernate.annotations.OnDeleteAction;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "job_applications",
        indexes = {
                @Index(name = "idx_jobapp_status_updated", columnList = "status, updatedAt"),
                // One user's applications in a date range: the analytics activity chart and the weekly/monthly counts.
                @Index(name = "idx_jobapp_user_applied", columnList = "user_id, appliedAt")
        })
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@EntityListeners(AuditingEntityListener.class)
public class JobApplication {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    @Setter(AccessLevel.NONE)
    private UUID id;

    @Column(nullable = false, length = 50)
    private String name;

    @Column(length = 30)
    private String city;

    @Enumerated(EnumType.STRING)
    private Status status;

    @Enumerated(EnumType.STRING)
    private Position position;

    // ddl-auto=update applies NOT NULL and the default only when it first creates the column; an existing
    // nullable column needs a manual backfill and ALTER. Keep the literal in sync with ApplicationType.DEFAULT.
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    @ColumnDefault("'REGULAR'")
    @Builder.Default
    private ApplicationType applicationType = ApplicationType.DEFAULT;

    private Boolean isFavorite;

    @Column(length = 500)
    private String note;

    /** Deleting the user deletes their applications in the database (ON DELETE CASCADE). */
    @ManyToOne
    @OnDelete(action = OnDeleteAction.CASCADE)
    private User user;

    @CreatedDate
    private Instant appliedAt;

    @LastModifiedDate
    private Instant updatedAt;

}
