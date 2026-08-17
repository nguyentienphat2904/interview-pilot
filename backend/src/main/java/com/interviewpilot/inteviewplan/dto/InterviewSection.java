package com.interviewpilot.inteviewplan.dto;

import com.interviewpilot.inteviewplan.model.InterviewDifficulty;

public record InterviewSection(
   String category,
   Integer questionCount,
   InterviewDifficulty difficulty
) {}
