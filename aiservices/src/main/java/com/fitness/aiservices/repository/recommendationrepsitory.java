package com.fitness.aiservices.repository;

import com.fitness.aiservices.model.recommendation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface recommendationrepsitory extends JpaRepository<recommendation, String> {

    List<recommendation> findByuserId(String userId);

    Optional<recommendation> findByActivityId(String activityId);
}
