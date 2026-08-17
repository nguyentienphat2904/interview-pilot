package com.interviewpilot.evaluation.dto;

import lombok.Builder;

@Builder
public record EvaluationResponse(
    Evaluation evaluation
) {}
