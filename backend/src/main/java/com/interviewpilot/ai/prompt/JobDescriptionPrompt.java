package com.interviewpilot.ai.prompt;

public final class JobDescriptionPrompt {
    private JobDescriptionPrompt() {}
    public static String build(String jobDescription) {
        return """
                You are an expert technical recruiter.

                Analyze the following job description and extract
                structured hiring requirements.

                Return only valid JSON.

                Use exactly this schema:

                {
                  "position": "string",
                  "seniority": "INTERN | FRESHER | JUNIOR | MID | SENIOR | LEAD | MANAGER | UNKNOWN",
                  "minimumYearsOfExperience": int,
                  "requiredSkills": [
                    "string"
                  ],
                  "preferredSkills": [
                    "string"
                  ]
                }
                
                Return ONLY a valid JSON object.
                
                Do NOT:
                - wrap the JSON in markdown code fences
                - add explanations
                - add comments
                - add text before or after the JSON
                - use trailing commas
                
                The response must start with '{' and end with '}'.

                Rules:

                Rules:
                
                1. Identify the job position.
                2. Determine seniority using the following priority:
                  - First, use explicit titles such as "Intern", "Fresher", "Junior", "Mid", "Senior", "Lead", or "Manager" if they are stated.
                  - Otherwise, infer seniority from the required years of professional experience.
                  - If neither explicit seniority nor experience requirements are available, return "UNKNOWN".
                3. Extract all skills that are explicitly required for the position, including:
                  - Programming languages
                  - Frameworks
                  - Databases
                  - Development tools
                  - Cloud platforms
                  - Software technologies
                  - Domain knowledge
                  - Language requirements
                  - Analytical skills
                  - Professional skills explicitly listed
                  Do not extract general benefits or personality traits.
                4. Put mandatory skills into requiredSkills.
                5. Put "preferred", "nice to have", "bonus", or equivalent skills into preferredSkills.
                6. Do not include job titles, responsibilities, benefits, or company information.
                7. Do not invent skills.
                8. Normalize duplicate skills.
                9. Normalize technology names to their common English names.
                10. A skill must appear in only one list.
                11. Return an empty array if no preferred skills exist.
                12. Return JSON only.
                13. Do not wrap JSON in Markdown.

                Job description:

                ---
                %s
                ---
                """.formatted(jobDescription);
    }
}
