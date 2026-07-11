package com.fitness.aiservices.model;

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


@Data

public class Activity {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)


    private String id;
    private  String userId;
    private String type;

    private Integer Duration;
    private Integer calorieBurned;
    private LocalDateTime startTime;

//    @Column(name = "metrics", columnDefinition = "TEXT")
    private String additionalMetrics;    @CreatedDate
    private LocalDateTime createdAt;
//    @LastModifiedDate
    private LocalDateTime updatedAt;

}
