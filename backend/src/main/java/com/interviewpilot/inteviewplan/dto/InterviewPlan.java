package com.interviewpilot.inteviewplan.dto;

import java.util.List;

public record InterviewPlan(
   Integer totalQuestions,
   Integer estimatedDuration,
   List<InterviewSection> sections
) {}
