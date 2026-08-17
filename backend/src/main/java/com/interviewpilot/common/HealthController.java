package com.interviewpilot.common;

import com.interviewpilot.common.response.ApiResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/health")
public class HealthController {

    @GetMapping
    public ApiResponse<Map<String, String>> health() {
        return ApiResponse.success(
                "Service is healthy",
                Map.of(
                        "status", "UP",
                        "service", "interview-pilot-api"
                )
        );
    }
}