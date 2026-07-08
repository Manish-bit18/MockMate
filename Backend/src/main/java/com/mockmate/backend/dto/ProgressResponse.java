package com.mockmate.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class ProgressResponse {

    private Long id;
    private Long userId;
    private Integer totalInterviews;
    private Double averageScore;
    private Double bestScore;
    private String weakTopics;
    private String strongTopics;
}
