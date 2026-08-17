package com.interviewpilot.document.dto;

import java.util.List;

public record CandidateProfile(
        String summary,
        List<String> skills,
        List<CandidateExperience> experiences,
        List<CandidateProject> projects,
        CandidateEducation education,
        List<String> certifications
) {}
