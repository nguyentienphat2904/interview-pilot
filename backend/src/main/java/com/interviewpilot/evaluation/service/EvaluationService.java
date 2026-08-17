package com.interviewpilot.evaluation.service;

import com.interviewpilot.evaluation.dto.EvaluationRequest;
import com.interviewpilot.evaluation.dto.EvaluationResponse;

public interface EvaluationService {
    EvaluationResponse evaluateAnswer(EvaluationRequest request);
}
