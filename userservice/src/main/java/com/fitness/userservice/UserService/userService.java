package com.fitness.userservice.UserService;

import com.fitness.userservice.Model.User;
import com.fitness.userservice.dto.RegisterRequest;

import com.fitness.userservice.dto.UserResponse;
import jakarta.validation.Valid;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.fitness.userservice.repository.UserRepository;

@Service
@Slf4j
public class userService {
    @Autowired
    private UserRepository Repository;
    public UserResponse register(@Valid RegisterRequest request) {
        System.out.println("========== REGISTER CALLED ==========");
        System.out.println(request);
        log.info("Register Request = {}", request);
        if (Repository.existsByemail(request.getEmail())) {
            User existinguser = Repository.findByEmail(request.getEmail());
            UserResponse userResponse = new UserResponse();
            userResponse.setId(existinguser.getId());
            userResponse.setKeycloackId(existinguser.getKeycloakId());
            userResponse.setPassword(existinguser.getPassword());
            userResponse.setEmail(existinguser.getEmail());
            userResponse.setFirstname(existinguser.getFirstname());
            userResponse.setLastname(existinguser.getLastname());
            userResponse.setCreatedAt(existinguser.getCreatedAt());
            userResponse.setUpdateAt(existinguser.getUpdateAt());
            return userResponse;

        }

        User user = new User();
        user.setEmail(request.getEmail());
        user.setPassword(request.getPassword());
        user.setFirstname(request.getFirstname());
        user.setLastname((request.getLastname()));
        user.setKeycloakId(request.getKeycloackId());
        User savedUser = Repository.save(user);
        UserResponse userResponse = new UserResponse();
        userResponse.setKeycloackId(savedUser.getKeycloakId());

        userResponse.setId(savedUser.getId());
        userResponse.setPassword(savedUser.getPassword());
        userResponse.setEmail(savedUser.getEmail());
        userResponse.setFirstname(savedUser.getFirstname());
        userResponse.setLastname(savedUser.getLastname());
        userResponse.setCreatedAt(savedUser.getCreatedAt());
        userResponse.setUpdateAt(savedUser.getUpdateAt());

        return userResponse;




    }
    public UserResponse getUserProfile(String userid){
        User user = Repository.findById(userid)
                .orElseThrow(() -> new RuntimeException("user not found"));

        UserResponse userResponse = new UserResponse();
        userResponse.setId(user.getId());
        userResponse.setPassword(user.getPassword());
        userResponse.setEmail(user.getEmail());
        userResponse.setFirstname(user.getFirstname());
        userResponse.setLastname(user.getLastname());
        userResponse.setCreatedAt(user.getCreatedAt());
        userResponse.setUpdateAt(user.getUpdateAt());

        return userResponse;




    }

    public Boolean existByuserid(String userid) {
        log.info("Calling user Validatipn APi for userid");


        return Repository.existsByKeycloakId(userid);


    }
}
