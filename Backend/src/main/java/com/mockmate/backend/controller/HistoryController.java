package com.mockmate.backend.controller;

import com.mockmate.backend.dto.ApiResponse;
import com.mockmate.backend.dto.HistoryResponse;
import com.mockmate.backend.service.HistoryService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/history")
public class HistoryController {

    private static final Logger logger = LoggerFactory.getLogger(HistoryController.class);

    private final HistoryService historyService;

    public HistoryController(HistoryService historyService) {
        this.historyService = historyService;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<HistoryResponse>>> getHistory(
            @RequestHeader("X-User-Id") Long userId) {
        logger.info("GET /api/history - userId: {}", userId);
        List<HistoryResponse> responses = historyService.getHistory(userId);
        return ResponseEntity.ok(ApiResponse.success("History fetched successfully", responses));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteHistory(@PathVariable Long id) {
        logger.info("DELETE /api/history/{}", id);
        historyService.deleteHistory(id);
        return ResponseEntity.ok(ApiResponse.success("History entry deleted successfully", null));
    }
}
