package com.interviewpilot.document.controller;

import com.interviewpilot.common.response.ApiResponse;
import com.interviewpilot.document.dto.CvExtractResponse;
import com.interviewpilot.document.service.CvDocumentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/documents/cv")
@RequiredArgsConstructor
public class CvDocumentController {
    private final CvDocumentService cvDocumentService;

    @PostMapping(
            value = "/extract",
            consumes = MediaType.MULTIPART_FORM_DATA_VALUE,
            produces = MediaType.APPLICATION_JSON_VALUE
    )
    public ApiResponse<CvExtractResponse> extract(
            @RequestPart("file")
            MultipartFile file
    ) {
        CvExtractResponse response = cvDocumentService.extract(file);
        return ApiResponse.success(
                "CV extracted successfully",
                response
        );
    }
}
