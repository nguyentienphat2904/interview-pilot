package com.interviewpilot.generatequestion.controller;

import com.interviewpilot.common.response.ApiResponse;
import com.interviewpilot.generatequestion.dto.InterviewQuestionRequest;
import com.interviewpilot.generatequestion.dto.InterviewQuestionResponse;
import com.interviewpilot.generatequestion.service.InterviewQuestionService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/interviews/questions")
@RequiredArgsConstructor
public class InterviewQuestionController {
    private final InterviewQuestionService interviewQuestionService;

    @PostMapping
    public ApiResponse<InterviewQuestionResponse> generateQuestion(
            @Valid
            @RequestBody
            InterviewQuestionRequest request
    ) {
        InterviewQuestionResponse response = interviewQuestionService.generateQuestion(request);
        return ApiResponse.success(
                "Question generated successfully",
                response
        );
    }
}
