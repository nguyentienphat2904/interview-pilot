package com.interviewpilot.match.dto;

import com.interviewpilot.document.dto.CandidateProfile;
import com.interviewpilot.jobdescription.dto.JobDescriptionResponse;
import jakarta.validation.constraints.NotNull;

public record MatchAnalysisRequest(
   @NotNull
   CandidateProfile candidateProfile,
   @NotNull
   JobDescriptionResponse jobDescription
) {}
