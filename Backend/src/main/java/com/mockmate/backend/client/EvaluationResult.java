package com.mockmate.backend.client;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class EvaluationResult {

    private int score;
    private String feedback;
}
