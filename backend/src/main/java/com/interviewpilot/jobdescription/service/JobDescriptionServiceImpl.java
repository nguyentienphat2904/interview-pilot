package com.interviewpilot.jobdescription.service;

import com.interviewpilot.ai.client.GeminiClient;
import com.interviewpilot.ai.exception.AiServiceException;
import com.interviewpilot.ai.prompt.JobDescriptionPrompt;
import com.interviewpilot.jobdescription.dto.JobDescriptionExtractRequest;
import com.interviewpilot.jobdescription.dto.JobDescriptionExtractResponse;
import com.interviewpilot.jobdescription.dto.JobDescriptionResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import tools.jackson.core.JacksonException;
import tools.jackson.databind.json.JsonMapper;

@Service
@RequiredArgsConstructor
public class JobDescriptionServiceImpl implements JobDescriptionService {
    private final GeminiClient geminiClient;
    private final JsonMapper jsonMapper;

    @Override
    public JobDescriptionExtractResponse extract(JobDescriptionExtractRequest request) {
        String prompt = JobDescriptionPrompt.build(request.content());

        String aiResponse = geminiClient.generateContent(prompt);

        try {
            JobDescriptionResponse jobDescription = jsonMapper.readValue(aiResponse, JobDescriptionResponse.class);
            validateResponse(jobDescription);

            return new JobDescriptionExtractResponse(jobDescription);
        } catch (JacksonException exception) {
            throw new AiServiceException("Gemini returned invalid JSON", exception);
        }
    }

    private void validateResponse(
            JobDescriptionResponse response
    ) {
        if (response.position() == null
                || response.position().isBlank()) {

            throw new AiServiceException(
                    "Gemini response does not contain a position"
            );
        }

        if (response.seniority() == null) {
            throw new AiServiceException(
                    "Gemini response does not contain seniority"
            );
        }

        if (response.requiredSkills() == null) {
            throw new AiServiceException(
                    "Gemini response does not contain required skills"
            );
        }

        if (response.preferredSkills() == null) {
            throw new AiServiceException(
                    "Gemini response does not contain preferred skills"
            );
        }
    }
}