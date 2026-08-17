package com.interviewpilot.jobdescription.service;

import com.interviewpilot.jobdescription.dto.JobDescriptionExtractRequest;
import com.interviewpilot.jobdescription.dto.JobDescriptionExtractResponse;

public interface JobDescriptionService {
    JobDescriptionExtractResponse extract(
            JobDescriptionExtractRequest request
    );
}
