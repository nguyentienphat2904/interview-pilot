import type {
    InterviewSession,
} from "@/types/interview-session";

export const DEFAULT_SESSION: InterviewSession = {
    version: 1,
    step: "HOME",
    candidateProfile: null,
    jobDescription: null,
    matchReport: null,
    config: null,
    interviewPlan: null,
    questions: [],
    answers: [],
    evaluations: [],
    currentQuestionIndex: 0,
    finalReport: null,
};
