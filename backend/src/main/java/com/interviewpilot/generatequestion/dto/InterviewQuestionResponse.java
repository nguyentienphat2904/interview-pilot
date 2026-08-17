package com.interviewpilot.generatequestion.dto;

import lombok.Builder;

@Builder
public record InterviewQuestionResponse(
        InterviewQuestion question
) {}
