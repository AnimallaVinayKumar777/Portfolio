package com.portfolio.portfolio.controller;

import java.util.Arrays;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.portfolio.portfolio.model.Resume;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:3000")
public class ResumeController {

    @GetMapping("/resume")
    public Resume getResume() {
        return new Resume(
                "ANIMALLA VINAY KUMAR",
                "avinayk8790@gmail.com",
                "+91-8790136245",
                "https://linkedin.com/in/animalla-vinay-kumar-892a1b338",
                "https://github.com/AnimallaVinayKumar",
                "Computer Science and Engineering undergraduate with hands-on experience in Java, MERN stack, Tableau and web development, focused on building real-time applications, dashboards, and data-driven systems. Seeking an opportunity to apply technical and analytical skills in a professional software development environment.",
                Arrays.asList("C", "C++", "Java", "Python"),
                Arrays.asList("HTML", "CSS", "JavaScript"),
                Arrays.asList("SQL"),
                Arrays.asList("MERN Stack (MongoDB, Express.js, React.js, Node.js)"),
                Arrays.asList("Git", "GitHub"),
                Arrays.asList("Object-Oriented Programming", "Exception Handling", "Collections", "Debugging", "Problem Solving"),
                Arrays.asList("Team collaboration", "Analytical thinking", "Task management", "Communication"),
                "Nalla Malla Reddy Engineering College",
                "Bachelors of Engineering in Computer Science and Engineering",
                "91%",
                Arrays.asList(
                        "Nov 2022 – Jun 2026: MERN Stack Intern | Edunet - Built full-stack web applications using MongoDB, Express.js, React.js, and Node.js; implemented authentication, data handling, and UIs for real-time apps.",
                        "Java Full Stack Development Trainee | Eduskills - Developed responsive web pages, backend services, and used Git for version control."
                ),
                Arrays.asList(
                        "Java Full Stack Development – Eduskills (Feb 2025-Mar 2025)",
                        "Java Foundation Certificate – Infosys (Jan 2025 - Apr 2025)",
                        "Design Thinking – IUCEE",
                        "Data Analyst using R Programming – Coursera",
                        "Oracle AI Foundations-Oracle"
                ),
                Arrays.asList(
                        "Project Management Tool (MERN Stack): web-based task and project tracking system with authentication and Kanban board interface.",
                        "Budget Tracker (Java & Android Application): budget and expense tracking system with authentication, dashboards, and CRUD operations."
                ),
                Arrays.asList(
                        "Participant – HackSpring 2025",
                        "Participant – National Level Quiz & College Programs"
                ),
                Arrays.asList("Real-time project development", "Learning new programming technologies", "Problem-solving through coding")
        );
    }
}
