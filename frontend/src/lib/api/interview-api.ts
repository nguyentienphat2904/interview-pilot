import { InterviewPlan, CandidateProfile, JobDescription, MatchReport, InterviewConfig, ApiResponse, InterviewQuestion, InterviewDifficulty, AnswerEvaluation, PreviousEvaluation } from "@/types/interview-session";
import { apiClient } from "./api-client";

interface CreateInterviewPlanData {
    interviewPlan: InterviewPlan;
}

interface CreateInterviewPlanRequest {
    candidateProfile: CandidateProfile;
    jobDescription: JobDescription;
    matchReport: MatchReport;
    interviewConfiguration: InterviewConfig;
}

export async function createInterviewPlan(request: CreateInterviewPlanRequest): Promise<InterviewPlan> {
    const response = await apiClient.post<ApiResponse<CreateInterviewPlanData>>('/interviews/plan', request);
    return response.data.data.interviewPlan;
}

interface GenerateInterviewQuestionData {
    question: InterviewQuestion;
}

interface GenerateInterviewQuestionRequest {
    candidateProfile: CandidateProfile;
    jobDescription: JobDescription;
    interviewConfiguration: InterviewConfig;
    interviewPlan: InterviewPlan;
    currentQuestionIndex: number;
    currentDifficulty: InterviewDifficulty;
    previousEvaluation: PreviousEvaluation | null;
    previousQuestions: InterviewQuestion[];
}

export async function generateInterviewQuestion(request: GenerateInterviewQuestionRequest): Promise<InterviewQuestion> {
    const response = await apiClient.post<ApiResponse<GenerateInterviewQuestionData>>("/interviews/questions", request);
    return response.data.data.question;
}

interface EvaluationRequest {
    candidateProfile: CandidateProfile;
    jobDescription: JobDescription;
    interviewConfiguration: InterviewConfig;
    question: InterviewQuestion;
    answer: string;
}

interface EvaluationResponse {
    score: number;
    level: string;
    feedback: string;
    strengths: string;
    improvements: string;
}

interface EvaluateAnswerData {
    evaluation: EvaluationResponse;
}

export async function evaluateAnswer(request: EvaluationRequest): Promise<EvaluationResponse> {
    const response = await apiClient.post<ApiResponse<EvaluateAnswerData>>("/interviews/evaluations", request);
    return response.data.data.evaluation;
}