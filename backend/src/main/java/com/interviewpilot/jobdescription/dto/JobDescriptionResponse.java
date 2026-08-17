package com.interviewpilot.jobdescription.dto;

import com.interviewpilot.jobdescription.model.Seniority;

import java.util.List;

public record JobDescriptionResponse(
        String position,
        Seniority seniority,
        Integer minimumYearsOfExperience,
        List<String> requiredSkills,
        List<String> preferredSkills
) {}
