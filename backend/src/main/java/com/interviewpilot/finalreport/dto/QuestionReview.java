package com.interviewpilot.finalreport.dto;

import java.util.List;

public record QuestionReview(
   String questionId,
   String question,
   String userAnswer,
   double score,
   List<String> strengths,
   List<String> areasToImprove,
   String betterAnswer,
   List<String> improvementTips
) {}
