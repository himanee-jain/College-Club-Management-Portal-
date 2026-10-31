# Java-Mini-Project
This project is about College Clubs named as "College Club Management Portal". This includes list of Clubs in College Campus, or upcoming Events. Students can view and register for the Events whereas a Admin can add Clubs or Events and have a control to delete any registeration of Student if found suspicious.

# College Club Management Portal - Spring Boot Version

## Technologies

Frontend:
- HTML
- CSS
- JavaScript

Backend:
- Java 17
- Spring Boot
- Spring Web
- Spring Data JPA

Database:
- MySQL

## Features

- Add and view college clubs
- Delete clubs
- Add and view events
- Delete events
- Register students for events
- View registrations
- REST APIs
- MySQL database

## Setup

### 1. Create MySQL database

Run `database/schema.sql` in MySQL Workbench.

### 2. Configure MySQL

Open:

`src/main/resources/application.properties`

Change:

`spring.datasource.username=root`

and:

`spring.datasource.password=your_password`

to your MySQL username/password.

### 3. Run the backend

From the project folder:

`mvn spring-boot:run`

Or run:

`CollegeClubApplication.java`

from IntelliJ IDEA / Eclipse / VS Code.

Spring Boot will start on:

`http://localhost:8080`

### 4. Open the frontend

Open:

`frontend/index.html`

For best results, use VS Code Live Server.

If Live Server uses a different port, the JavaScript sends requests to:

`http://localhost:8080/api/...`

## API endpoints

GET    /api/clubs
POST   /api/clubs
DELETE /api/clubs/{id}

GET    /api/events
POST   /api/events
DELETE /api/events/{id}

GET    /api/registrations
POST   /api/registrations


