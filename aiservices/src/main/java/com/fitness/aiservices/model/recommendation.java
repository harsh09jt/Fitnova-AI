package com.fitness.aiservices.model;

import jakarta.persistence.*;
import lombok.*;
import org.springframework.data.annotation.CreatedDate;

import java.time.LocalDateTime;
import java.util.List;

@Data
@Entity
@Table(name = "recommendation")
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class recommendation {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    private String activityId;

    private String userId;

    private String activityType;

    @Lob
    @Column(columnDefinition = "LONGTEXT")
    private String recommendation;

    @ElementCollection
    private List<String> improvements;

    @ElementCollection
    private List<String> suggestion;

    @ElementCollection
    private List<String> safety;

    @CreatedDate
    private LocalDateTime createdAt;
}