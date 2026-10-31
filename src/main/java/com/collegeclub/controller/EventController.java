
package com.collegeclub.controller;

import com.collegeclub.model.Club;
import com.collegeclub.model.Event;
import com.collegeclub.repository.ClubRepository;
import com.collegeclub.repository.EventRepository;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/events")
@CrossOrigin(
    origins = {"http://127.0.0.1:5500", "http://localhost:5500"},
    allowCredentials = "true"
)
public class EventController {

    private final EventRepository eventRepository;
    private final ClubRepository clubRepository;

    public EventController(EventRepository eventRepository,
                           ClubRepository clubRepository) {
        this.eventRepository = eventRepository;
        this.clubRepository = clubRepository;
    }

    @GetMapping
    public List<Event> getAllEvents() {
        return eventRepository.findAll();
    }

    @PostMapping
@PreAuthorize("hasRole('ADMIN')")  
  public Event addEvent(@RequestBody EventRequest request) {
        Club club = clubRepository.findById(request.clubId())
            .orElseThrow(() -> new RuntimeException("Club not found"));

        Event event = new Event();
        event.setTitle(request.title());
        event.setEventDate(request.eventDate());
        event.setLocation(request.location());
        event.setDescription(request.description());
        event.setClub(club);

        return eventRepository.save(event);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public String deleteEvent(@PathVariable Long id) {
        eventRepository.deleteById(id);
        return "Event deleted successfully";
    }

    public record EventRequest(
        Long clubId,
        String title,
        LocalDate eventDate,
        String location,
        String description
    ) {}
}