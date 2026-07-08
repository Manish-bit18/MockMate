package com.mockmate.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class ReportResponse {

    private Long id;
    private Long interviewId;
    private Double overallScore;
    private String strengths;
    private String weaknesses;
    private String recommendations;
}
