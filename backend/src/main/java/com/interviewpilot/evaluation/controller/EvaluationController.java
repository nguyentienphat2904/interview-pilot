package com.interviewpilot.evaluation.controller;

import com.interviewpilot.common.response.ApiResponse;
import com.interviewpilot.evaluation.dto.EvaluationRequest;
import com.interviewpilot.evaluation.dto.EvaluationResponse;
import com.interviewpilot.evaluation.service.EvaluationService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/interviews")
@RequiredArgsConstructor
public class EvaluationController {
    private final EvaluationService evaluationService;
    @PostMapping("/evaluations")
    public ApiResponse<EvaluationResponse> evaluateAnswer(
            @Valid
            @RequestBody
            EvaluationRequest request
    ) {
        EvaluationResponse response = evaluationService.evaluateAnswer(request);
        return ApiResponse.success(
                "Evaluate answer successfully",
                response
        );
    }
}
