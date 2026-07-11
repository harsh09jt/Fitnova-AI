package com.fitness.activityservice.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.antlr.v4.runtime.misc.NotNull;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.time.LocalDateTime;
import java.util.Map;
@Entity
@Table(name = "activities")
@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
@EntityListeners(AuditingEntityListener.class)

public class Activity {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)


    private String id;
    private  String userId;
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    @NotNull

    private ActivityType type;
    private Integer Duration;
    private Integer calorieBurned;
    private LocalDateTime startTime;

    @Column(name = "metrics", columnDefinition = "TEXT")
    private String additionalMetrics;    @CreatedDate
    private LocalDateTime createdAt;
    @LastModifiedDate
    private LocalDateTime updatedAt;

}
