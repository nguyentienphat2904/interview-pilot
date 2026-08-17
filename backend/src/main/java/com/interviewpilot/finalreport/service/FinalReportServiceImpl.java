package com.interviewpilot.finalreport.service;

import com.interviewpilot.ai.client.GeminiClient;
import com.interviewpilot.ai.exception.AiServiceException;
import com.interviewpilot.ai.prompt.FinalReportPrompt;
import com.interviewpilot.common.exception.BadRequestException;
import com.interviewpilot.finalreport.dto.FinalReport;
import com.interviewpilot.finalreport.dto.FinalReportRequest;
import com.interviewpilot.finalreport.dto.FinalReportResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import tools.jackson.core.JacksonException;
import tools.jackson.databind.json.JsonMapper;

@Service
@RequiredArgsConstructor
public class FinalReportServiceImpl implements FinalReportService {
    private final GeminiClient geminiClient;
    private final JsonMapper jsonMapper;

    @Override
    public FinalReportResponse generateReport(FinalReportRequest request) {
        validateRequest(request);
        String prompt = FinalReportPrompt.build(request);
        String aiResponse = geminiClient.generateContent(prompt);
        FinalReport finalReport = parseResponse(aiResponse);
        validateFinalReport(finalReport, request);
        return new FinalReportResponse(finalReport);
    }

    private void validateRequest(FinalReportRequest request) {
        if (request == null) {
            throw new BadRequestException("Final report request must not be null");
        }
        if (request.candidateProfile() == null) {
            throw new BadRequestException("Candidate profile is required");
        }
        if (request.jobDescription() == null) {
            throw new BadRequestException("Job description is required");
        }
        if (request.interviewResponse() == null || request.interviewResponse().isEmpty()) {
            throw new BadRequestException("Interview responses is required");
        }
    }

    private FinalReport parseResponse(String response) {
        try {
            return jsonMapper.readValue(response, FinalReport.class);
        } catch (JacksonException exception) {
            throw new IllegalStateException("Failed to parse final report response from AI", exception);
        }
    }

    private void validateFinalReport(FinalReport report, FinalReportRequest request) {
        if (report == null) {
            throw new AiServiceException("AI returned an empty final report");
        }

        if (report.overallScore() < 0 || report.overallScore() > 10) {
            throw new AiServiceException("Overall score must be between 0 and 10");
        }

        if (report.categoryScores() == null) {
            throw new AiServiceException("Category scores must not be null");
        }

        if (report.strengths() == null) {
            throw new AiServiceException("Strengths must not be null");
        }

        if (report.areasToImprove() == null) {
            throw new AiServiceException("Areas to improve must not be null");
        }

        if (report.recommendedNextSteps() == null) {
            throw new AiServiceException(
                    "Recommended next steps must not be null"
            );
        }

        if (report.questionReviews() == null) {
            throw new AiServiceException("Question reviews must not be null");
        }

        if (report.questionReviews().size() != request.interviewResponse().size()) {
            throw new AiServiceException("AI response must contain a review for every interview question");
        }

        for (var categoryScore : report.categoryScores()) {
            if (categoryScore.score() < 0 || categoryScore.score() > 10) {
                throw new AiServiceException("Category score must be between 0 and 10");
            }
        }

        for (var questionReview : report.questionReviews()) {
            if (questionReview.score() < 0 || questionReview.score() > 10) {
                throw new AiServiceException("Question score must be between 0 and 10");
            }

            if (questionReview.betterAnswer() == null || questionReview.betterAnswer().isBlank()) {
                throw new BadRequestException("Better answer must not be empty");
            }
        }
    }
}
