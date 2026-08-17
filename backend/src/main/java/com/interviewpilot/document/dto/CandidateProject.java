package com.interviewpilot.document.dto;

import java.util.List;

public record CandidateProject(
    String name,
    String description,
    List<String> technologies
) {}
