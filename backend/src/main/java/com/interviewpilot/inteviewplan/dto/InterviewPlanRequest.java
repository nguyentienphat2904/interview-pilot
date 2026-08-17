package com.interviewpilot.inteviewplan.dto;

import com.interviewpilot.document.dto.CandidateProfile;
import com.interviewpilot.jobdescription.dto.JobDescriptionResponse;
import com.interviewpilot.match.dto.MatchReport;
import jakarta.validation.constraints.NotNull;

public record InterviewPlanRequest(
   @NotNull
   CandidateProfile candidateProfile,
   @NotNull
   JobDescriptionResponse jobDescription,
   @NotNull
   MatchReport matchReport,
   @NotNull
   InterviewConfiguration interviewConfiguration
) {}
