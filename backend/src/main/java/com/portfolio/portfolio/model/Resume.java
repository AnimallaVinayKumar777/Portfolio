package com.portfolio.portfolio.model;

import java.util.List;

public record Resume(
    String name,
    String email,
    String phone,
    String linkedin,
    String github,
    String objective,
    List<String> programmingLanguages,
    List<String> frontendTechnologies,
    List<String> database,
    List<String> fullStackTechnologies,
    List<String> versionControl,
    List<String> coreConcepts,
    List<String> softSkills,
    String educationInstitute,
    String degree,
    String educationPercentage,
    List<String> experience,
    List<String> certifications,
    List<String> projects,
    List<String> positions,
    List<String> hobbies
) {}
