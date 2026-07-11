package com.fitness.activityservice.dto;

import com.fitness.activityservice.model.ActivityType;
import jakarta.persistence.Column;
import lombok.Data;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedDate;

import java.time.LocalDateTime;
import java.util.Map;
@Data
public class ActivityResponse {
    private String id;
    private  String userId;
    private ActivityType type;
    private Integer Duration;
    private Integer calorieBurned;
    private LocalDateTime startTime;

    private String additionalMetrics;

    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;
}
