package com.interviewpilot.inteviewplan.service;

import com.interviewpilot.ai.client.GeminiClient;
import com.interviewpilot.ai.exception.AiServiceException;
import com.interviewpilot.ai.prompt.InterviewPlanPrompt;
import com.interviewpilot.common.exception.BadRequestException;
import com.interviewpilot.inteviewplan.dto.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import tools.jackson.core.JacksonException;
import tools.jackson.databind.json.JsonMapper;

@Service
@RequiredArgsConstructor
public class InterviewServiceImpl implements InterviewService{
    private final GeminiClient geminiClient;
    private final JsonMapper jsonMapper;

    @Override
    public InterviewPlanResponse plan(InterviewPlanRequest request) {
        validate(request);
        String prompt = InterviewPlanPrompt.build(
                request.candidateProfile(),
                request.jobDescription(),
                request.matchReport(),
                request.interviewConfiguration()
        );
        String aiResponse = geminiClient.generateContent(prompt);
        try {
            InterviewPlan interviewPlan = jsonMapper.readValue(aiResponse, InterviewPlan.class);
            validateInterviewPlan(interviewPlan);
            return new InterviewPlanResponse(interviewPlan);
        } catch (JacksonException exception) {
            throw new AiServiceException("Gemini returned invalid interview plan JSON", exception);
        }
    }

    private void validate(InterviewPlanRequest request) {
        if (request == null) {throw new BadRequestException("Request must not be null");
        }
        if (request.candidateProfile() == null) {
            throw new BadRequestException("Candidate profile is required");
        }
        if (request.jobDescription() == null) {
            throw new BadRequestException("Job description is required");
        }
        if (request.matchReport() == null) {
            throw new BadRequestException("Match report is required");
        }
        if (request.interviewConfiguration() == null) {
            throw new BadRequestException("Interview configuration is required");
        }

        validateConfiguration(request.interviewConfiguration());
    }

    private void validateConfiguration(InterviewConfiguration configuration) {
        if (configuration.type() == null) {
            throw new BadRequestException("Interview type is required");
        }
        if (configuration.language() == null) {
            throw new BadRequestException("Interview language is required");
        }
        if (configuration.distributions() == null || configuration.distributions().isEmpty()) {
            throw new BadRequestException("Question distributions are required");
        }
        for (QuestionDistribution distribution : configuration.distributions()) {
            if (distribution.difficulty() == null) {
                throw new BadRequestException("Interview difficulty is required");
            }
            if (distribution.questionCount() == null || distribution.questionCount() <= 0) {
                throw new BadRequestException("Question count must be greater than zero");
            }
        }
    }

    private void validateInterviewPlan(InterviewPlan interviewPlan) {
        if (interviewPlan == null) {
            throw new AiServiceException("Gemini returned an empty interview plan");
        }

        if (interviewPlan.totalQuestions() == null || interviewPlan.totalQuestions() <= 0) {
            throw new AiServiceException("Interview plan total questions are missing");
        }

        if (interviewPlan.estimatedDuration() == null || interviewPlan.estimatedDuration() <= 0) {
            throw new AiServiceException("Interview plan estimated duration is missing");
        }

        if (interviewPlan.sections() == null || interviewPlan.sections().isEmpty()) {
            throw new AiServiceException("Interview plan sections are missing");
        }

        final int totalQuestions = getTotalQuestions(interviewPlan);

        if (totalQuestions != interviewPlan.totalQuestions()) {
            throw new AiServiceException("Interview plan total questions do not match section totals");
        }

    }

    private static int getTotalQuestions(InterviewPlan interviewPlan) {
        int totalQuestions = 0;

        for (InterviewSection section : interviewPlan.sections()) {

            if (section.category() == null|| section.category().isBlank()) {
                throw new AiServiceException("Interview section category is missing");
            }

            if (section.difficulty() == null) {
                throw new AiServiceException("Interview section difficulty is missing");
            }

            if (section.questionCount() == null|| section.questionCount() <= 0) {
                throw new AiServiceException("Interview section question count is invalid");
            }

            totalQuestions += section.questionCount();

        }
        return totalQuestions;
    }
}
