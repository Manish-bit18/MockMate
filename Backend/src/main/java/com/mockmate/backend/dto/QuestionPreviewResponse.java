package com.mockmate.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class QuestionPreviewResponse {

    private String questionText;
    private String technology;
    private String difficulty;
}
