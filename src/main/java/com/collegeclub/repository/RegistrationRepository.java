
package com.collegeclub.repository;

import com.collegeclub.model.Registration;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface RegistrationRepository
        extends JpaRepository<Registration, Long> {

    List<Registration> findByEmailIgnoreCase(String email);
}