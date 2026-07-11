package com.fitness.aiservices.service;

import com.fitness.aiservices.model.recommendation;
import com.fitness.aiservices.repository.recommendationrepsitory;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class recommendationservice {
    private final recommendationrepsitory recommendationrepository;

    public List<recommendation> getUserRecommendation(String userid) {
        return recommendationrepository.findByuserId(userid);
    }
    

    public recommendation getActivityRecommendation(String activityId) {
        return recommendationrepository.findByActivityId(activityId)
                .orElseThrow(() ->
                        new RuntimeException("No recommendation found for this activity: " + activityId));
    }
}