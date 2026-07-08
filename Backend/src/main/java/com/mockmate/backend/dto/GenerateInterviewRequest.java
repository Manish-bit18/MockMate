package com.mockmate.backend.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.util.List;

@Data
public class GenerateInterviewRequest {

    @NotBlank(message = "Role is required")
    private String role;

    @NotBlank(message = "Experience level is required")
    private String experience;

    @NotBlank(message = "Difficulty is required")
    private String difficulty;

    @NotEmpty(message = "At least one technology must be selected")
    private List<String> technologies;

    @Min(value = 1, message = "Number of questions must be at least 1")
    private int numberOfQuestions;

    @NotBlank(message = "Interview type is required")
    private String interviewType;
}
