package com.interviewpilot.jobdescription.controller;

import com.interviewpilot.common.response.ApiResponse;
import com.interviewpilot.jobdescription.dto.JobDescriptionExtractRequest;
import com.interviewpilot.jobdescription.dto.JobDescriptionExtractResponse;
import com.interviewpilot.jobdescription.service.JobDescriptionService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/job-descriptions")
@RequiredArgsConstructor
public class JobDescriptionController {
    private final JobDescriptionService jobDescriptionService;

    @PostMapping(
            value = "/extract",
            consumes = "text/plain",
            produces = "application/json"
    )
    public ApiResponse<JobDescriptionExtractResponse> extract(
            @RequestBody String content
    ) {
        JobDescriptionExtractRequest request = new JobDescriptionExtractRequest(content);

        JobDescriptionExtractResponse response = jobDescriptionService.extract(request);

        return ApiResponse.success(
                "Job description extracted successfully",
                response
        );
    }
}
