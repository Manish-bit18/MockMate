package com.mockmate.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.List;

@Data
@AllArgsConstructor
public class InterviewResponse {

    private Long id;
    private Long userId;
    private String role;
    private String experience;
    private String difficulty;
    private String interviewType;
    private String status;
    private LocalDateTime createdAt;
    private List<QuestionResponse> questions;
}
