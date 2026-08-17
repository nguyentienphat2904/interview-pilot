package com.interviewpilot.ai.prompt;

import com.interviewpilot.generatequestion.dto.InterviewQuestionRequest;
import tools.jackson.core.JacksonException;
import tools.jackson.databind.json.JsonMapper;

public final class InterviewQuestionPrompt {
    private static final JsonMapper jsonMapper = new JsonMapper();
    private InterviewQuestionPrompt() {}
    public static String build(InterviewQuestionRequest request) throws JacksonException {
        return """
                You are an experienced technical interviewer.

                Your task is to generate EXACTLY ONE interview question.

                ## Candidate Profile
                %s

                ## Job Description
                %s
                
                ## Interview Configuration
                %s

                ## Interview Plan
                %s

                ## Current Question Index
                %d

                ## Required Difficulty
                %s

                ## Previous Evaluation
                %s

                ## Previous Questions
                %s

                ## Requirements

                1. Generate exactly ONE interview question.
                2. Follow the interview plan.
                3. Follow the required difficulty exactly.
                4. Do NOT repeat or closely rephrase any previous question.
                5. Cover the appropriate topic according to the interview plan.
                6. If the previous evaluation is weak, slightly reduce complexity while keeping the same planned difficulty.
                7. If the previous evaluation is strong, increase depth but do NOT exceed the required difficulty.
                8. The question should be practical, clear, and suitable for a real technical interview.
                9. Do not include hints, explanations, answers, or markdown.
                10. Return ONLY valid JSON.

                Return JSON in the following format:

                {
                  "question": {
                    "id": "q-%d",
                    "category": "<category>",
                    "difficulty": "EASY" | "MEDIUM" | "HARD",
                    "content": "<question>"
                  }
                }
                """
                .formatted(
                        jsonMapper.writerWithDefaultPrettyPrinter()
                                .writeValueAsString(request.candidateProfile()),

                        jsonMapper.writerWithDefaultPrettyPrinter()
                                .writeValueAsString(request.jobDescription()),

                        jsonMapper.writerWithDefaultPrettyPrinter()
                                .writeValueAsString(request.interviewConfiguration()),

                        jsonMapper.writerWithDefaultPrettyPrinter()
                                .writeValueAsString(request.interviewPlan()),

                        request.currentQuestionIndex(),

                        request.currentDifficulty(),

                        request.previousEvaluation() == null
                                ? "None"
                                : jsonMapper.writerWithDefaultPrettyPrinter()
                                .writeValueAsString(request.previousEvaluation()),

                        request.previousQuestions() == null
                                ? "[]"
                                : jsonMapper.writerWithDefaultPrettyPrinter()
                                .writeValueAsString(request.previousQuestions()),

                        request.currentQuestionIndex() + 1
                );
    }
}
