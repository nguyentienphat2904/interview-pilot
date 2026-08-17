import { ApiResponse, CandidateProfile } from "@/types/interview-session";
import { apiClient } from "./api-client";

interface ExtractCvData {
    candidateProfile: CandidateProfile,
}

export async function extractCv(file: File): Promise<CandidateProfile> {
    const formData = new FormData();
    formData.append("file", file);
    const response = await apiClient.post<ApiResponse<ExtractCvData>>("/documents/cv/extract", formData);
    return response.data.data.candidateProfile;
}