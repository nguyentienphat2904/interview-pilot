package com.interviewpilot.generatequestion.service;

import com.interviewpilot.ai.client.GeminiClient;
import com.interviewpilot.ai.exception.AiServiceException;
import com.interviewpilot.ai.prompt.InterviewQuestionPrompt;
import com.interviewpilot.common.exception.BadRequestException;
import com.interviewpilot.generatequestion.dto.InterviewQuestionRequest;
import com.interviewpilot.generatequestion.dto.InterviewQuestionResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import tools.jackson.core.JacksonException;
import tools.jackson.databind.json.JsonMapper;

@Service
@RequiredArgsConstructor
public class InterviewQuestionServiceImpl implements InterviewQuestionService {
    private final GeminiClient geminiClient;
    private final JsonMapper jsonMapper;

    @Override
    public InterviewQuestionResponse generateQuestion(InterviewQuestionRequest request) {
        validateRequest(request);
        String prompt = InterviewQuestionPrompt.build(request);
        String aiResponse = geminiClient.generateContent(prompt);
        InterviewQuestionResponse interviewQuestionResponse = parseResponse(aiResponse);
        validateResponse(interviewQuestionResponse);
        return interviewQuestionResponse;
    }

    private void validateRequest(InterviewQuestionRequest request) {
        if (request == null) {
            throw new BadRequestException("Interview question request must not be null");
        }
        if (request.candidateProfile() == null) {
            throw new BadRequestException("Candidate profile is required");
        }
        if (request.jobDescription() == null) {
            throw new BadRequestException("Job description is required");
        }
        if (request.interviewConfiguration() == null) {
            throw new BadRequestException("Interview configuration is required");
        }
        if (request.interviewPlan() == null) {
            throw new BadRequestException("Interview plan is required");
        }
    }

    private InterviewQuestionResponse parseResponse(String response) {
        try {
            return jsonMapper.readValue(response, InterviewQuestionResponse.class);
        } catch (JacksonException exception) {
            throw new AiServiceException("Failed to parse interview question response", exception);
        }
    }

    private void validateResponse(InterviewQuestionResponse response) {
        if (response == null || response.question() == null) {
            throw new AiServiceException("Gemini returned an empty interview question");
        }
        if (isBlank(response.question().content())) {
            throw new AiServiceException("Gemini returned an empty question content");
        }
        if (isBlank(response.question().category())) {
            throw new AiServiceException("Gemini returned an empty question category");
        }
        if (response.question().difficulty() == null) {
            throw new AiServiceException("Gemini returned an empty question difficulty");
        }
    }

    private boolean isBlank(String value) {
        return value == null || value.isBlank();
    }
}
