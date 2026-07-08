package com.mockmate.backend.controller;

import com.mockmate.backend.dto.ApiResponse;
import com.mockmate.backend.dto.ProgressResponse;
import com.mockmate.backend.service.ProgressService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/progress")
public class ProgressController {

    private static final Logger logger = LoggerFactory.getLogger(ProgressController.class);

    private final ProgressService progressService;

    public ProgressController(ProgressService progressService) {
        this.progressService = progressService;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<ProgressResponse>> getProgress(
            @RequestHeader("X-User-Id") Long userId) {
        logger.info("GET /api/progress - userId: {}", userId);
        ProgressResponse response = progressService.getProgress(userId);
        return ResponseEntity.ok(ApiResponse.success("Progress fetched successfully", response));
    }
}
