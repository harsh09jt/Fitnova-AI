package com.fitness.activityservice.service;

import com.fitness.activityservice.ActivityRepository;
import com.fitness.activityservice.dto.ActivityRequest;
import com.fitness.activityservice.dto.ActivityResponse;
import com.fitness.activityservice.model.Activity;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
// required args geneter const for required fields
// all args constructor generate for all fields in the constructor
@RequiredArgsConstructor
@Slf4j
public class ActivityService {
    private  final ActivityRepository activityRepository;
    private final uservalidationService uservalidationService;
//    RabbitTemplate is a Spring AMQP class used to send messages to RabbitMQ.
    private final RabbitTemplate rabbitTemplate;
    // value is used to inject configuration from application.yml into the variables

    @Value("${rabbitmq.exchange.name}")
    private String exchange ;
    @Value("${rabbitmq.routing.key}")
    private String routingKey;

    public ActivityResponse trackActivity(ActivityRequest request) {

// this is builder pattern
// without this also you can create a object activity and made indiviual
//        Activity activity = new Activity();
//
//activity.setUserId(request.getUserId());
//activity.setType(request.getType()); like these
        boolean isValidUser = uservalidationService.validateUser(request.getUserId());
        if(!isValidUser){
            throw new RuntimeException("Invalid User  :"+ request.getUserId());
        }
        Activity activity = Activity.builder()
                .userId(request.getUserId())
                .type(request.getType())
                .Duration(request.getDuration())
                .calorieBurned(request.getCalorieBurned())
                .startTime(request.getStartTime())
                . additionalMetrics(request.getAdditionalMetrics().toString())
                .build();

        Activity savedActivity = activityRepository.save(activity);
        // publish to rabbitmq

        try{
            rabbitTemplate.convertAndSend(exchange,routingKey,savedActivity);

        } catch(Exception e ){
            log.error("failed to publish activity to rabbitmq");

        }
        return mapToResponse(savedActivity);



    }
    private ActivityResponse mapToResponse(Activity activity){

        ActivityResponse response = new ActivityResponse();
        response.setId(activity.getId());
        response.setId(activity.getId());
        response.setType(activity.getType());
        response.setUserId(activity.getUserId());
        response.setDuration(activity.getDuration());
        response.setCalorieBurned(activity.getCalorieBurned());
        response.setStartTime(activity.getStartTime());
        response.setAdditionalMetrics(activity.getAdditionalMetrics());
        response.setCreatedAt(activity.getCreatedAt());
        response.setUpdatedAt(activity.getUpdatedAt());
        return  response;





    }

    public List<ActivityResponse> getUserActivity(String userId) {
     List <Activity> activities =    activityRepository.findByUserId(userId);

     return  activities.stream()
             .map(this::mapToResponse)
             .collect(Collectors.toList());


    }



    public ActivityResponse getActivityByID(String activityId) {

        return activityRepository.findById(activityId)
                .map(this::mapToResponse)
                .orElseThrow(() ->
                        new RuntimeException("Activity not found: " + activityId));
    }
}
