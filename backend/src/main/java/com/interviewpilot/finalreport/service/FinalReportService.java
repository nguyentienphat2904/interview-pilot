package com.interviewpilot.finalreport.service;

import com.interviewpilot.finalreport.dto.FinalReportRequest;
import com.interviewpilot.finalreport.dto.FinalReportResponse;

public interface FinalReportService {
    FinalReportResponse generateReport(FinalReportRequest request);
}
