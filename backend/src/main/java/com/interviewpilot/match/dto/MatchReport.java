package com.interviewpilot.match.dto;

import java.util.List;

public record MatchReport(
   Integer overallScore,
   List<String> strongMatches,
   List<String> partialMatches,
   List<String> notDemonstrated,
   List<String> recommendations,
   List<String> priorityTopics,
   String summary
) {}
