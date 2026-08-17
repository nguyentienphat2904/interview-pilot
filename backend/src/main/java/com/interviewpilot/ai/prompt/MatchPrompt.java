package com.interviewpilot.ai.prompt;

import com.interviewpilot.document.dto.CandidateProfile;
import com.interviewpilot.jobdescription.dto.JobDescriptionResponse;
import tools.jackson.core.JacksonException;
import tools.jackson.databind.json.JsonMapper;

public final class MatchPrompt {
    private static final JsonMapper jsonMapper = new JsonMapper();
    private MatchPrompt() {}
    public static String build(CandidateProfile candidateProfile, JobDescriptionResponse jobDescription) {
        try {
            return """
                    You are an experienced technical recruiter.
                    
                    Compare the following candidate profile with the job description.
                    
                    Evaluate:
                    
                    - overallScore (0-100)
                    - strongMatches
                    - partialMatches
                    - notDemonstrated
                    - recommendations
                    
                    Rules:
                    
                    - Compare skills, technologies, frameworks, experience, education and responsibilities.
                    - Do not assume skills that are not explicitly mentioned.
                    - Recommendations should focus on the most important missing skills.
                    - Return only valid JSON.
                    - Do not include markdown or explanations.
                    
                    Expected JSON:
                    
                    {
                      "overallScore": Integer (0-100),
                      "strongMatches": ["string"],
                      "partialMatches": ["string"],
                      "notDemonstrated": ["string"],
                      "recommendations": ["string"],
                      "priorityTopics": ["string"],
                      "summary": "string"
                    }
                    
                    Candidate Profile:
                    
                    %s
                    
                    Job Description:
                    
                    %s
                    """.formatted(
                            jsonMapper.writerWithDefaultPrettyPrinter()
                                    .writeValueAsString(candidateProfile),
                            jsonMapper.writerWithDefaultPrettyPrinter()
                                    .writeValueAsString(jobDescription)
                    );

        } catch (JacksonException exception) {
            throw new IllegalStateException(
                    "Failed to build match analysis prompt",
                    exception
            );
        }
    }
}
