package com.collegeclub.service;

import com.collegeclub.model.User;
import com.collegeclub.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

private final UserRepository userRepository;
private final PasswordEncoder passwordEncoder;

public AuthService(
        UserRepository userRepository,
        PasswordEncoder passwordEncoder) {
    this.userRepository = userRepository;
    this.passwordEncoder = passwordEncoder;
}

public String register(User user) {

    if (userRepository.existsByEmail(user.getEmail())) {
        return "Email already registered";
    }

    if (userRepository.existsByStudentId(user.getStudentId())) {
        return "Student ID already registered";
    }

    user.setPassword(
            passwordEncoder.encode(user.getPassword())
    );

    user.setRole("STUDENT");
    user.setApproved(true);

    userRepository.save(user);

    return "Registration successful. You can log in now.";
}

}
