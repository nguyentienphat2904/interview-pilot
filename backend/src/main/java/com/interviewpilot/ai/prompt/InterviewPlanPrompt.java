package com.interviewpilot.ai.prompt;

import com.interviewpilot.document.dto.CandidateProfile;
import com.interviewpilot.inteviewplan.dto.InterviewConfiguration;
import com.interviewpilot.jobdescription.dto.JobDescriptionResponse;
import com.interviewpilot.match.dto.MatchReport;
import tools.jackson.core.JacksonException;
import tools.jackson.databind.json.JsonMapper;

public final class InterviewPlanPrompt {
    private static final JsonMapper jsonMapper = new JsonMapper();
    private InterviewPlanPrompt() {}
    public static String build(
            CandidateProfile candidateProfile,
            JobDescriptionResponse jobDescription,
            MatchReport matchReport,
            InterviewConfiguration configuration
    ) {
        try {

            return """
                You are an experienced technical interviewer.

                Your task is to create an interview plan based on:

                - Candidate profile
                - Job description
                - Match analysis
                - Interview configuration

                Return only valid JSON using exactly this schema:

                {
                  "totalQuestions": 0,
                  "estimatedDuration": 0,
                  "sections": [
                    {
                      "category": "string",
                      "difficulty": "EASY | MEDIUM | HARD",
                      "questionCount": 0
                    }
                  ]
                }

                Rules:

                1. The sum of all section questionCount values must equal totalQuestions.
                2. totalQuestions must equal the total number of questions requested in the configuration.
                3. estimatedDuration is measured in minutes.
                4. Follow the requested difficulty distribution exactly.
                5. Create sections using technologies or topics from the candidate profile, job description, and match report.
                6. Prioritize topics in this order:
                   - Missing skills
                   - Partial matches
                   - Strong matches
                7. If interview type is TECHNICAL, create only technical sections.
                8. If interview type is BEHAVIORAL, create only behavioral sections.
                9. If interview type is MIXED, include both technical and behavioral sections.
                10. Do not create sections with zero questions.
                11. Do not invent technologies that are not present in the candidate profile or job description.
                12. Return JSON only.
                13. Do not wrap JSON in Markdown.

                Candidate Profile:

                ---
                %s
                ---

                Job Description:

                ---
                %s
                ---

                Match Report:

                ---
                %s
                ---

                Interview Configuration:

                ---
                %s
                ---
                """.formatted(
                        jsonMapper.writerWithDefaultPrettyPrinter()
                                .writeValueAsString(candidateProfile),
                        jsonMapper.writerWithDefaultPrettyPrinter()
                                .writeValueAsString(jobDescription),
                        jsonMapper.writerWithDefaultPrettyPrinter()
                                .writeValueAsString(matchReport),
                        jsonMapper.writerWithDefaultPrettyPrinter()
                                .writeValueAsString(configuration)
                );

        } catch (JacksonException exception) {
            throw new IllegalStateException(
                    "Failed to build interview plan prompt",
                    exception
            );
        }
    }
}
