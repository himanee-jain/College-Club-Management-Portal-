
package com.collegeclub.controller;

import com.collegeclub.model.Event;
import com.collegeclub.model.Registration;
import com.collegeclub.repository.EventRepository;
import com.collegeclub.repository.RegistrationRepository;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/api/registrations")
@CrossOrigin(
    origins = {
        "http://127.0.0.1:5500",
        "http://localhost:5500"
    },
    allowCredentials = "true"
)
public class RegistrationController {

    private final RegistrationRepository registrationRepository;
    private final EventRepository eventRepository;

    public RegistrationController(
            RegistrationRepository registrationRepository,
            EventRepository eventRepository) {
        this.registrationRepository = registrationRepository;
        this.eventRepository = eventRepository;
    }

    // Admin can view all registrations
    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public List<Registration> getAllRegistrations() {
        return registrationRepository.findAll();
    }

    // Student can view their own registrations
    @GetMapping("/my")
    @PreAuthorize("hasRole('STUDENT')")
    public List<Registration> getMyRegistrations(
            @org.springframework.security.core.annotation.AuthenticationPrincipal
            org.springframework.security.core.userdetails.UserDetails user) {
        return registrationRepository.findByEmailIgnoreCase(
            user.getUsername()
        );
    }

    // Student registers for an event
    @PostMapping
    @PreAuthorize("hasRole('STUDENT')")
    public Registration register(
            @RequestBody RegistrationRequest request) {

        Event event = eventRepository.findById(request.eventId())
            .orElseThrow(() ->
                new RuntimeException("Event not found"));

        Registration registration = new Registration();
        registration.setStudentName(request.studentName());
        registration.setEmail(request.email());
        registration.setCourse(request.course());
        registration.setEvent(event);

        return registrationRepository.save(registration);
    }

    // Admin can delete a registration
    
@DeleteMapping("/{id}")
@PreAuthorize("hasAnyRole('ADMIN', 'STUDENT')")
public String deleteRegistration(@PathVariable Long id) {

    Registration registration = registrationRepository.findById(id)
        .orElseThrow(() -> new ResponseStatusException(
            HttpStatus.NOT_FOUND,
            "Registration not found"
        ));

    // Students can cancel only their own registrations
    if (!org.springframework.security.core.context.SecurityContextHolder
            .getContext().getAuthentication()
            .getAuthorities().stream()
            .anyMatch(authority -> authority.getAuthority().equals("ROLE_ADMIN"))) {

        String loggedInEmail =
            org.springframework.security.core.context.SecurityContextHolder
                .getContext().getAuthentication().getName();

        if (!registration.getEmail().equalsIgnoreCase(loggedInEmail)) {
            throw new ResponseStatusException(
                HttpStatus.FORBIDDEN,
                "You can cancel only your own registration"
            );
        }
    }

    registrationRepository.delete(registration);
    return "Registration cancelled successfully";
}

    public record RegistrationRequest(
        Long eventId,
        String studentName,
        String email,
        String course
    ) {}
}