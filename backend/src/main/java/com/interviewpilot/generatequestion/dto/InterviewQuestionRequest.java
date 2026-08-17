package com.interviewpilot.generatequestion.dto;

import com.interviewpilot.document.dto.CandidateProfile;
import com.interviewpilot.evaluation.dto.Evaluation;
import com.interviewpilot.inteviewplan.dto.InterviewConfiguration;
import com.interviewpilot.inteviewplan.dto.InterviewPlan;
import com.interviewpilot.inteviewplan.model.InterviewDifficulty;
import com.interviewpilot.jobdescription.dto.JobDescriptionResponse;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.Builder;

import java.util.List;

@Builder
public record InterviewQuestionRequest(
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
   InterviewPlan interviewPlan,

   @Min(0)
   int currentQuestionIndex,

   @NotNull
   InterviewDifficulty currentDifficulty,

   Evaluation previousEvaluation,

   List<PreviousQuestion> previousQuestions
) {}
