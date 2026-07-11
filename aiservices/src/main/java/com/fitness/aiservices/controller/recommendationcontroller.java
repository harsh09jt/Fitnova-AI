package com.fitness.aiservices.controller;

import com.fitness.aiservices.model.recommendation;
import com.fitness.aiservices.service.recommendationservice;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/recommendation")
public class recommendationcontroller {

    private final recommendationservice recommendationservice;

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<recommendation>> getUserRecommendation(@PathVariable String userId ) {
        return ResponseEntity.ok(recommendationservice.getUserRecommendation(userId));

    }

    @GetMapping("/activity/{activityId}")
    public ResponseEntity<recommendation> getActivityRecommendation(@PathVariable String activityId) {
        return ResponseEntity.ok(recommendationservice.getActivityRecommendation(activityId));

    }
}
