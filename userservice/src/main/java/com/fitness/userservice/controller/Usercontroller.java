package com.fitness.userservice.controller;

import com.fitness.userservice.UserService.userService;
import com.fitness.userservice.dto.RegisterRequest;
import com.fitness.userservice.dto.UserResponse;
import jakarta.validation.Valid;
import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
@AllArgsConstructor
public class Usercontroller {

    private userService userService;

    @GetMapping("/{userid}")
    public ResponseEntity<UserResponse> getUserProfile(@PathVariable  String userid){
        return ResponseEntity.ok(userService.getUserProfile(userid));
    }
    @PostMapping ("/register")
    public ResponseEntity<UserResponse> register(@Valid @RequestBody RegisterRequest request){
        return ResponseEntity.ok(userService.register(request));

    }
    @GetMapping("/{userid}/validate")
    public ResponseEntity<Boolean> validateUser(@PathVariable  String userid){
        return ResponseEntity.ok(userService.existByuserid(userid));
    }



}
