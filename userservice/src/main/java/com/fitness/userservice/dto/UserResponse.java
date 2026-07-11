package com.fitness.userservice.dto;

import lombok.Data;

import java.time.LocalDateTime;
// A UserResponse sends only the required data, making the response smaller and more secure.

@Data
public class UserResponse {
    private String id;
    private String keycloackId;
    private String email;

    private String password;
    private String firstname;
    private String lastname;
    private LocalDateTime createdAt;

    private LocalDateTime updateAt;
}
