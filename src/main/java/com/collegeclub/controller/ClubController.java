package com.collegeclub.controller;

import org.springframework.security.access.prepost.PreAuthorize;
import com.collegeclub.model.Club;
import com.collegeclub.repository.ClubRepository;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/clubs")
@CrossOrigin(
origins = {
"http://127.0.0.1:5500",
"http://localhost:5500"
},
allowCredentials = "true"
)
public class ClubController {

private final ClubRepository clubRepository;

public ClubController(ClubRepository clubRepository) {
    this.clubRepository = clubRepository;
}

// Everyone can view clubs
@GetMapping
public List<Club> getAllClubs() {
    return clubRepository.findAll();
}

// Only admins can add clubs
@PostMapping
@PreAuthorize("hasRole('ADMIN')")
public Club addClub(@RequestBody Club club) {
    return clubRepository.save(club);
}

// Only admins can delete clubs
@DeleteMapping("/{id}")
@PreAuthorize("hasRole('ADMIN')")
public String deleteClub(@PathVariable Long id) {
    clubRepository.deleteById(id);
    return "Club deleted successfully";
}

}
