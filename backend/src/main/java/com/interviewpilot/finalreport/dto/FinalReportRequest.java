package com.interviewpilot.finalreport.dto;

import com.interviewpilot.document.dto.CandidateProfile;
import com.interviewpilot.jobdescription.dto.JobDescriptionResponse;

import java.util.List;

public record FinalReportRequest(
   CandidateProfile candidateProfile,
   JobDescriptionResponse jobDescription,
   List<InterviewResponse> interviewResponse
) {}
