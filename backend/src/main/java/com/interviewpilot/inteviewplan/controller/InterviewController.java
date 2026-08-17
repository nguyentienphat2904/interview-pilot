package com.interviewpilot.inteviewplan.controller;

import com.interviewpilot.common.response.ApiResponse;
import com.interviewpilot.inteviewplan.dto.InterviewPlanRequest;
import com.interviewpilot.inteviewplan.dto.InterviewPlanResponse;
import com.interviewpilot.inteviewplan.service.InterviewService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/interviews")
@RequiredArgsConstructor
public class InterviewController {
    private final InterviewService interviewService;

    @PostMapping("/plan")
    public ApiResponse<InterviewPlanResponse> plan(
            @Valid
            @RequestBody
            InterviewPlanRequest request
    ) {
        InterviewPlanResponse response = interviewService.plan(request);
        return ApiResponse.success(
                "Interview plan generated successfully",
                response
        );
    }
}
