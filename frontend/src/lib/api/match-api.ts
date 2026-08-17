import { ApiResponse, CandidateProfile, JobDescription, MatchReport } from "@/types/interview-session";
import { apiClient } from "./api-client";

interface AnalyzeMatchRequest {
    candidateProfile: CandidateProfile,
    jobDescription: JobDescription,
}

interface AnalyzeMatchData {
    matchReport: MatchReport,
}

export async function analyzeMatch(candidateProfile: CandidateProfile, jobDescription: JobDescription) {
    const request: AnalyzeMatchRequest = {
        candidateProfile,
        jobDescription,
    };
    const response = await apiClient.post<ApiResponse<AnalyzeMatchData>>("/matches/analyze", request);
    return response.data.data.matchReport;
}