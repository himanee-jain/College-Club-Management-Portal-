CREATE DATABASE IF NOT EXISTS college_club;
USE college_club;

-- Spring Boot / JPA will create the tables automatically.
-- These INSERT statements are optional sample data.

INSERT INTO clubs (name, description, coordinator)
VALUES
('Xpression Club', 'Debates, speeches, literature and creative expression.', 'Club Coordinator'),
('Coding Club', 'Programming, web development and coding activities.', 'Coding Coordinator'),
('Photography Club', 'Photography, editing and visual storytelling.', 'Photography Coordinator');
