import type {
    AnswerEvaluation,
} from "@/types/interview-session";

export const MOCK_EVALUATIONS:
    AnswerEvaluation[] = [
        {
            questionId: "question-1",

            overallScore: 84,

            strengths: [
                "Clear introduction",
                "Relevant experience",
                "Good communication",
            ],

            improvements: [
                "Use more measurable results",
                "Make the answer more concise",
            ],
        },

        {
            questionId: "question-2",

            overallScore: 88,

            strengths: [
                "Explained project responsibilities clearly",
                "Demonstrated practical Spring Boot experience",
                "Used relevant technical terminology",
            ],

            improvements: [
                "Describe the architecture in more detail",
                "Mention the impact of your contribution",
            ],
        },

        {
            questionId: "question-3",

            overallScore: 80,

            strengths: [
                "Covered REST API fundamentals",
                "Mentioned scalability considerations",
            ],

            improvements: [
                "Explain API versioning",
                "Discuss error handling and observability",
            ],
        },

        {
            questionId: "question-4",

            overallScore: 82,

            strengths: [
                "Demonstrated structured problem-solving",
                "Explained the solution clearly",
            ],

            improvements: [
                "Use the STAR structure more explicitly",
                "Describe the final outcome with metrics",
            ],
        },

        {
            questionId: "question-5",

            overallScore: 90,

            strengths: [
                "Correctly distinguished authentication and authorization",
                "Provided relevant Spring Security concepts",
            ],

            improvements: [
                "Explain token refresh strategies",
            ],
        },

        {
            questionId: "question-6",

            overallScore: 78,

            strengths: [
                "Demonstrated collaboration",
                "Showed willingness to listen",
            ],

            improvements: [
                "Provide a more concrete example",
                "Explain the final team outcome",
            ],
        },

        {
            questionId: "question-7",

            overallScore: 76,

            strengths: [
                "Mentioned indexes",
                "Considered query optimization",
            ],

            improvements: [
                "Explain EXPLAIN ANALYZE",
                "Discuss index selectivity",
                "Describe how to identify query bottlenecks",
            ],
        },

        {
            questionId: "question-8",

            overallScore: 86,

            strengths: [
                "Showed clear motivation",
                "Connected career goals to the role",
            ],

            improvements: [
                "Be more specific about the company",
            ],
        },
    ];
