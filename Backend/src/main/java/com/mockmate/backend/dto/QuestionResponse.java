package com.mockmate.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class QuestionResponse {

    private Long id;
    private String questionText;
    private String technology;
    private String difficulty;
    private Integer sequenceNumber;
}
