package com.interviewpilot.evaluation.service;

import com.interviewpilot.ai.client.GeminiClient;
import com.interviewpilot.ai.exception.AiServiceException;
import com.interviewpilot.ai.prompt.EvaluationPrompt;
import com.interviewpilot.common.exception.BadRequestException;
import com.interviewpilot.evaluation.dto.Evaluation;
import com.interviewpilot.evaluation.dto.EvaluationRequest;
import com.interviewpilot.evaluation.dto.EvaluationResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import tools.jackson.core.JacksonException;
import tools.jackson.databind.json.JsonMapper;

@Service
@RequiredArgsConstructor
public class EvaluationServiceImpl implements EvaluationService {
    private final GeminiClient geminiClient;
    private final JsonMapper jsonMapper;

    @Override
    public EvaluationResponse evaluateAnswer(EvaluationRequest request) {
        validateRequest(request);
        String prompt = EvaluationPrompt.build(request);
        String aiResponse = geminiClient.generateContent(prompt);
        return parseResponse(aiResponse);
    }

    private void validateRequest(EvaluationRequest request) {
        if (request == null) {
            throw new BadRequestException("Evaluation request must not be null");
        }
        if (request.question() == null || (request.answer() == null || request.answer().isBlank())) {
            throw new BadRequestException("Question and answer are required");
        }
    }

    private EvaluationResponse parseResponse(String response) {
        try {
            return jsonMapper.readValue(response, EvaluationResponse.class);
        } catch (JacksonException exception) {
            throw new AiServiceException("Failed to parse evaluation response", exception);
        }
    }

    private void validateResponse(EvaluationResponse response) {
        if (response == null || response.evaluation() == null) {
            throw new AiServiceException("AI returned an empty evaluation");
        }
        Evaluation evaluation = response.evaluation();
        if (evaluation.score() == null) {
            throw new AiServiceException("AI returned an empty score");
        }
        if (evaluation.feedback() == null || evaluation.feedback().isBlank()) {
            throw new AiServiceException("AI returned an empty feedback");
        }
    }
}
