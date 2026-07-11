package com.fitness.userservice.repository;

import com.fitness.userservice.Model.User;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface UserRepository extends JpaRepository<User,String> {
    boolean existsByemail(@NotBlank(message =  "Email is required") @Email( message =" invalid email fromat") String email);

    Boolean existsByKeycloakId(String userid);

    User findByEmail(@NotBlank(message =  "Email is required") @Email( message =" invalid email fromat") String email);
}
