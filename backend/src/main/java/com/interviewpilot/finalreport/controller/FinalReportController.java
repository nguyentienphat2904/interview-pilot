package com.interviewpilot.interview.controller;

import com.interviewpilot.common.response.ApiResponse;
import com.interviewpilot.finalreport.dto.FinalReportRequest;
import com.interviewpilot.finalreport.dto.FinalReportResponse;
import com.interviewpilot.finalreport.service.FinalReportService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/interviews/reports")
@RequiredArgsConstructor
public class FinalReportController {

    private final FinalReportService finalReportService;

    @PostMapping
    public ApiResponse<FinalReportResponse> generateReport(
            @Valid @RequestBody FinalReportRequest request
    ) {
        FinalReportResponse response = finalReportService.generateReport(request);
        return ApiResponse.success(response);
    }
}