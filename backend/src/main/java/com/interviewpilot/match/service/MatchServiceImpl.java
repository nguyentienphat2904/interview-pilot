package com.interviewpilot.match.service;

import com.interviewpilot.ai.client.GeminiClient;
import com.interviewpilot.ai.exception.AiServiceException;
import com.interviewpilot.ai.prompt.MatchPrompt;
import com.interviewpilot.common.exception.BadRequestException;
import com.interviewpilot.match.dto.MatchAnalysisRequest;
import com.interviewpilot.match.dto.MatchAnalysisResponse;
import com.interviewpilot.match.dto.MatchReport;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import tools.jackson.core.JacksonException;
import tools.jackson.databind.json.JsonMapper;

@Service
@RequiredArgsConstructor
public class MatchServiceImpl implements MatchService {
    private final GeminiClient geminiClient;
    private final JsonMapper jsonMapper;

    @Override
    public MatchAnalysisResponse analyze(MatchAnalysisRequest request) {
        validate(request);
        String prompt = MatchPrompt.build(request.candidateProfile(), request.jobDescription());
        String aiResponse = geminiClient.generateContent(prompt);
        try {
            MatchReport matchReport = jsonMapper.readValue(aiResponse, MatchReport.class);
            validateMatchReport(matchReport);
            return new MatchAnalysisResponse(matchReport);
        } catch (JacksonException exception) {
            throw new AiServiceException("Gemini returned invalid match report JSON", exception);
        }
    }

    private void validate(MatchAnalysisRequest request) {
        if (request == null) {
            throw new BadRequestException("Request must not be null");
        }
        if (request.candidateProfile() == null) {
            throw new BadRequestException("Candidate profile is required");
        }
        if (request.jobDescription() == null) {
            throw new BadRequestException("Job Description is required");
        }
    }

    private void validateMatchReport(MatchReport report) {
        if (report == null) {
            throw new AiServiceException("Gemini returned an empty match report");
        }
        if (report.overallScore() == null || report.overallScore() < 0 || report.overallScore() > 100) {
            throw new AiServiceException("Match report overall score is invalid");
        }
        if (report.strongMatches() == null) {
            throw new AiServiceException("Match report strong matches are missing");
        }
        if (report.partialMatches() == null) {
            throw new AiServiceException("Match report partial matches are missing");
        }
        if (report.notDemonstrated() == null) {
            throw new AiServiceException("Match report not demonstrated skills are missing");
        }
        if (report.recommendations() == null) {
            throw new AiServiceException("Match report recommendations are missing");
        }
    }
}
