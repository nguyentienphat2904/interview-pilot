import { CandidateProfile, JobDescription, AnswerEvaluation, InterviewQuestion, ApiResponse, FinalReport } from "@/types/interview-session";
import { apiClient } from "./api-client";

export interface InterviewResponse {
    questionId: string;
    question: InterviewQuestion;
    userAnswer: string;
    evaluation: AnswerEvaluation;
}

interface FinalReportRequest {
    candidateProfile: CandidateProfile;
    jobDescription: JobDescription;
    interviewResponse: InterviewResponse[];
}

interface FinalReportData {
    finalReport: FinalReport;
}

export async function generateFinalReport(request: FinalReportRequest): Promise<FinalReport> {
    const response = await apiClient.post<ApiResponse<FinalReportData>>(
        "/interviews/reports",
        request,
    );

    return response.data.data.finalReport;
}