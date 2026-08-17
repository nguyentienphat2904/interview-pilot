package com.interviewpilot.inteviewplan.dto;

import com.interviewpilot.inteviewplan.model.InterviewDifficulty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

public record QuestionDistribution(
        @NotNull
        InterviewDifficulty difficulty,
        @Positive
        Integer questionCount
) {}
