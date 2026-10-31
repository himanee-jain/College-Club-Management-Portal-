package com.collegeclub.controller;

import com.collegeclub.model.User;
import com.collegeclub.repository.UserRepository;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(
    origins = {
        "http://127.0.0.1:5500",
        "http://localhost:5500"
    },
    allowCredentials = "true"
)public class AdminController {

    private final UserRepository userRepository;

    public AdminController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @GetMapping("/pending-users")
    @PreAuthorize("hasRole('ADMIN')")
    public List<User> getPendingUsers() {

        return userRepository.findAll()
                .stream()
                .filter(user -> !user.isApproved())
                .toList();
    }

    @PutMapping("/approve/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public String approveUser(@PathVariable Long id) {

        User user = userRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        user.setApproved(true);

        userRepository.save(user);

        return "User approved successfully";
    }
}