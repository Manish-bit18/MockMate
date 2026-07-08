package com.mockmate.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@AllArgsConstructor
public class HistoryResponse {

    private Long id;
    private String technology;
    private String difficulty;
    private Integer score;
    private LocalDateTime createdAt;
}
