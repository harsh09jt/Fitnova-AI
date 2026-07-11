package com.fitness.activityservice.dto;

import com.fitness.activityservice.model.ActivityType;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class ActivityRequest {

    private String userId;
    private ActivityType type;
    private Integer duration;

    // Frontend ke according
    private Integer calorieBurned;

    private LocalDateTime startTime;
    private String additionalMetrics;
}