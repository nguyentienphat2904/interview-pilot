package com.interviewpilot.generatequestion.service;

import com.interviewpilot.generatequestion.dto.InterviewQuestionRequest;
import com.interviewpilot.generatequestion.dto.InterviewQuestionResponse;

public interface InterviewQuestionService {
    InterviewQuestionResponse generateQuestion(InterviewQuestionRequest request);
}
