package com.fitness.aiservices.service;

import com.fitness.aiservices.model.Activity;
import com.fitness.aiservices.model.recommendation;
import com.fitness.aiservices.repository.recommendationrepsitory;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

@Service
@Slf4j
@RequiredArgsConstructor
public class ActivityMessageListener {
    private final ActivityAiservice Aiservice;
    private final recommendationrepsitory recommendationrepository;

    @RabbitListener(queues = "activity.queue")
    public void processActivity (Activity activity){
        log.info("received activity for processing"+ activity.getId());
//        log.info("Generated recommnedation"+ Aiservice.generateRecommendation(activity) );
        recommendation recommendation= Aiservice.generateRecommendation(activity);
        recommendationrepository.save(recommendation);
    }

}
