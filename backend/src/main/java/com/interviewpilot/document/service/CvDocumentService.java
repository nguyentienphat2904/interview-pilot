package com.interviewpilot.document.service;

import com.interviewpilot.document.dto.CvExtractResponse;
import org.springframework.web.multipart.MultipartFile;

public interface CvDocumentService {
    CvExtractResponse extract(MultipartFile file);
}
