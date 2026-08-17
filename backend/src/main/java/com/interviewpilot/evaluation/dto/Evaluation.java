package com.interviewpilot.evaluation.dto;

import lombok.Builder;

@Builder
public record Evaluation(
        Double score,
        String level,
        String feedback,
        String strengths,
        String improvements
) {}
