package com.interviewpilot.generatequestion.dto;

import com.interviewpilot.inteviewplan.model.InterviewDifficulty;
import lombok.Builder;

@Builder
public record InterviewQuestion(
    String id,
    String category,
    InterviewDifficulty difficulty,
    String content
) {}
