package com.interviewpilot.inteviewplan.dto;

import com.interviewpilot.inteviewplan.model.InterviewDifficulty;
import com.interviewpilot.inteviewplan.model.InterviewLanguage;
import com.interviewpilot.inteviewplan.model.InterviewType;

import java.util.List;

public record InterviewConfiguration(
   InterviewType type,
   InterviewLanguage language,
   List<QuestionDistribution> distributions
) {}
