package com.interviewpilot.inteviewplan.service;

import com.interviewpilot.inteviewplan.dto.InterviewPlanRequest;
import com.interviewpilot.inteviewplan.dto.InterviewPlanResponse;

public interface InterviewService {
    InterviewPlanResponse plan(InterviewPlanRequest request);
}
