import { ApiResponse, JobDescription } from "@/types/interview-session";
import { apiClient } from "./api-client";

interface ExtractJobDescriptionData {
    jobDescription: JobDescription,
}

export async function extractJobDescription(content: string) {
    const response = await apiClient.post<ApiResponse<ExtractJobDescriptionData>>(
        "job-descriptions/extract",
        content,
        {
            headers: {
                "Content-Type": "text/plain",
            },
        },
    );
    return response.data.data.jobDescription;
}