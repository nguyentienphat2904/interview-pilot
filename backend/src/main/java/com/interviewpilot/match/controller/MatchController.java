package com.interviewpilot.match.controller;

import com.interviewpilot.common.response.ApiResponse;
import com.interviewpilot.match.dto.MatchAnalysisRequest;
import com.interviewpilot.match.dto.MatchAnalysisResponse;
import com.interviewpilot.match.service.MatchService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/matches")
@RequiredArgsConstructor
public class MatchController {
    private final MatchService matchService;

    @PostMapping("/analyze")
    public ApiResponse<MatchAnalysisResponse> analyze(
            @Valid
            @RequestBody
            MatchAnalysisRequest request
    ) {
        MatchAnalysisResponse response = matchService.analyze(request);
        return ApiResponse.success(
                "",
                response
        );
    }
}
