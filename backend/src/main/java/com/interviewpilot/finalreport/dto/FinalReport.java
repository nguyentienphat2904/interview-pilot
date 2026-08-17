package com.interviewpilot.finalreport.dto;

import java.util.List;

public record FinalReport(
   double overallScore,
   List<CategoryScore> categoryScores,
   List<String> strengths,
   List<String> areasToImprove,
   List<String> recommendedNextSteps,
   List<QuestionReview> questionReviews
) {}
