package com.collegeclub.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;

import java.util.List;

@Configuration
@EnableMethodSecurity
public class SecurityConfig {

@Bean
public PasswordEncoder passwordEncoder() {
    return new BCryptPasswordEncoder();
}

@Bean
public AuthenticationManager authenticationManager(
        AuthenticationConfiguration configuration)
        throws Exception {
    return configuration.getAuthenticationManager();
}

@Bean
public SecurityFilterChain securityFilterChain(
        HttpSecurity http) throws Exception {

    http
        .csrf(csrf -> csrf.disable())

        .cors(cors -> cors.configurationSource(request -> {
            var config =
                    new org.springframework.web.cors.CorsConfiguration();

            config.setAllowedOrigins(List.of(
                    "http://127.0.0.1:5500",
                    "http://localhost:5500"
            ));

            config.setAllowedMethods(List.of(
                    "GET", "POST", "PUT",
                    "DELETE", "OPTIONS"
            ));

            config.setAllowedHeaders(List.of("*"));
            config.setAllowCredentials(true);

            return config;
        }))

        .authorizeHttpRequests(auth -> auth
            .requestMatchers(
                    "/api/auth/**",
                    "/api/clubs",
                    "/api/clubs/**",
                    "/api/events",
                    "/api/events/**"
            ).permitAll()
            .requestMatchers(org.springframework.http.HttpMethod.OPTIONS, "/**")
                .permitAll()
            .anyRequest().authenticated()
        )

        .formLogin(form -> form.disable())
        .httpBasic(basic -> basic.disable())

        .sessionManagement(session ->
            session.sessionCreationPolicy(
                    SessionCreationPolicy.IF_REQUIRED
            )
        );

    return http.build();
}

}
