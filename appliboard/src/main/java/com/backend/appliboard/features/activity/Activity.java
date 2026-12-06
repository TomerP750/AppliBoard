package com.backend.appliboard.features.activity;

import com.backend.appliboard.features.user.User;
import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.OnDelete;
import org.hibernate.annotations.OnDeleteAction;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "activities")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@EntityListeners(AuditingEntityListener.class)
public class Activity {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    private String message;

    @Enumerated(EnumType.STRING)
    private ActivityType activityType;

    /** Deleting the user deletes their activities in the database (ON DELETE CASCADE). */
    @ManyToOne
    @OnDelete(action = OnDeleteAction.CASCADE)
    private User user;

    @CreatedDate
    private Instant createdAt;

}
