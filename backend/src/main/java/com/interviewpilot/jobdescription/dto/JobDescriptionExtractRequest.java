package com.interviewpilot.jobdescription.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record JobDescriptionExtractRequest(
    @NotBlank(message = "Job description content must not be blank")
    @Size(max = 20_000, message = "Job description content must not exceed 20000 characters")
    String content
) {}
