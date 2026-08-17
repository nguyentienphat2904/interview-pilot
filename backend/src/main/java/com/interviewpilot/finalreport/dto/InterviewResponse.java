package com.interviewpilot.finalreport.dto;

import com.interviewpilot.evaluation.dto.Evaluation;
import com.interviewpilot.generatequestion.dto.InterviewQuestion;

public record InterviewResponse(
        String questionId,
        InterviewQuestion question,
        String userAnswer,
        Evaluation evaluation
) {}
