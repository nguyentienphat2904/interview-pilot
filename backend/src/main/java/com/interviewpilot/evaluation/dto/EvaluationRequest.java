package com.interviewpilot.evaluation.dto;

import com.interviewpilot.document.dto.CandidateProfile;
import com.interviewpilot.generatequestion.dto.InterviewQuestion;
import com.interviewpilot.inteviewplan.dto.InterviewConfiguration;
import com.interviewpilot.jobdescription.dto.JobDescriptionResponse;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;
import lombok.Builder;

@Builder
public record EvaluationRequest(
   @NotNull
   @Valid
   CandidateProfile candidateProfile,

   @NotNull
   @Valid
   JobDescriptionResponse jobDescription,

   @NotNull
   @Valid
   InterviewConfiguration interviewConfiguration,

   @NotNull
   @Valid
   InterviewQuestion question,

   @NotNull
   String answer
) {}
