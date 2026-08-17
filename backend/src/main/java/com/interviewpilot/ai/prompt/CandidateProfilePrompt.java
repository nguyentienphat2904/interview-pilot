package com.interviewpilot.ai.prompt;

public final class CandidateProfilePrompt {
    private CandidateProfilePrompt() {}

    public static String build(String cvText) {
        return """ 
                You are an expert technical recruiter. 
                
                Extract a structured candidate profile from the CV below. 
                
                Return only valid JSON using exactly this schema: 
                { 
                    "summary": "string", 
                    "skills": [ 
                        "string" 
                    ], 
                    "experiences": [ 
                        { 
                            "company": "string", 
                            "role": "string", 
                            "description": "string" 
                        } 
                    ], 
                    "projects": 
                    [ 
                        { 
                            "name": "string", 
                            "description": "string", 
                            "technologies": [ 
                                "string" 
                            ] 
                        } 
                    ],
                    "education": {
                        "university": "",
                        "degree": "",
                        "major": "",
                        "gpa": ""
                      },
                      "certifications": [
                        "Certification name - Score",
                        "Certification name"
                      ]
                } 
                Rules: 
                
                1. Extract only information explicitly present in the CV. 
                2. Do not invent skills, experience, companies, projects, or technologies. 
                3. Normalize duplicate skills. 
                4. Keep technology names in English. 
                5. Write concise descriptions. 
                6. If no experience exists, return an empty array. 
                7. If no project exists, return an empty array. 
                8. Return JSON only. 
                9. Do not use Markdown code fences. 
                10. Extract education information into the "education" object.
                11. Extract language and professional certifications into the "certifications" array.
                12. If education or certifications are not present, return null for "education" and an empty array for "certifications".
                
                CV: 
                
                --- 
                %s 
                --- 
                """.formatted(cvText);
    }
}
