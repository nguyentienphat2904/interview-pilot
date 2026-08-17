package com.interviewpilot.document.service;

import com.interviewpilot.ai.client.GeminiClient;
import com.interviewpilot.ai.exception.AiServiceException;
import com.interviewpilot.ai.prompt.CandidateProfilePrompt;
import com.interviewpilot.common.exception.BadRequestException;
import com.interviewpilot.document.dto.CandidateProfile;
import com.interviewpilot.document.dto.CvExtractResponse;
import com.interviewpilot.document.parser.PdfTextExtractor;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import tools.jackson.core.JacksonException;
import tools.jackson.databind.json.JsonMapper;

import java.io.IOException;

@Service
@RequiredArgsConstructor
public class CvDocumentServiceImpl implements CvDocumentService {
    private static final long MAX_FILE_SIZE = 10 * 1024 * 1024;
    private final PdfTextExtractor pdfTextExtractor;
    private final GeminiClient geminiClient;
    private final JsonMapper jsonMapper;

    @Override
    public CvExtractResponse extract(MultipartFile file) {
        validate(file);
        String cvText = extractText(file);
        String prompt = CandidateProfilePrompt.build(cvText);
        String aiResponse = geminiClient.generateContent(prompt);
        try {
            CandidateProfile candidateProfile = jsonMapper.readValue(aiResponse, CandidateProfile.class);
            validateCandidateProfile(candidateProfile);
            return new CvExtractResponse(candidateProfile);
        } catch (JacksonException exception) {
            throw new AiServiceException("Gemini returned invalid candidate profile JSON", exception);
        }
    }

    private void validate(MultipartFile file) {
        if (file == null || file.isEmpty()) {
            throw new BadRequestException("CV file must not be empty");
        }
        if (file.getSize() > MAX_FILE_SIZE) {
            throw new BadRequestException("CV file must not be exceed 10MB");
        }
        String contentType = file.getContentType();
        if (!"application/pdf".equals(contentType)) {
            throw new BadRequestException("Only PDF files are supported");
        }
    }

    private String extractText(MultipartFile file) {
        try {
            return pdfTextExtractor.extract(file.getBytes());
        } catch (IOException exception) {
            throw new BadRequestException("Failed to read uploaded CV");
        }
    }

    private void validateCandidateProfile(CandidateProfile profile) {
        if (profile == null) {
            throw new AiServiceException("Gemini returned an empty candidate profile");
        }
        if (profile.summary() == null || profile.summary().isBlank()) {
            throw new AiServiceException( "Candidate profile summary is missing" );
        }
        if (profile.skills() == null) {
            throw new AiServiceException( "Candidate profile skills are missing" );
        }
        if (profile.experiences() == null) {
            throw new AiServiceException( "Candidate profile experiences are missing" );
        }
        if (profile.projects() == null) {
            throw new AiServiceException( "Candidate profile projects are missing" );
        }
    }
}
