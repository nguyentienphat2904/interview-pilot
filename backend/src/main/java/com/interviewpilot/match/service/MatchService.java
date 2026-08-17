package com.interviewpilot.match.service;

import com.interviewpilot.match.dto.MatchAnalysisRequest;
import com.interviewpilot.match.dto.MatchAnalysisResponse;

public interface MatchService {
    MatchAnalysisResponse analyze(MatchAnalysisRequest request);
}
