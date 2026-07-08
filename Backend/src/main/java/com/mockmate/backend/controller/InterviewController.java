package com.mockmate.backend.controller;

import com.mockmate.backend.dto.*;
import com.mockmate.backend.service.InterviewService;
import jakarta.validation.Valid;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/interviews")
public class InterviewController {

    private static final Logger logger = LoggerFactory.getLogger(InterviewController.class);

    private final InterviewService interviewService;

    public InterviewController(InterviewService interviewService) {
        this.interviewService = interviewService;
    }

    @PostMapping("/generate")
    public ResponseEntity<ApiResponse<InterviewResponse>> generateInterview(
            @RequestHeader("X-User-Id") Long userId,
            @Valid @RequestBody GenerateInterviewRequest request) {
        logger.info("POST /api/interviews/generate - userId: {}", userId);
        InterviewResponse response = interviewService.generateInterview(userId, request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Interview generated successfully", response));
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<InterviewResponse>>> getInterviews(
            @RequestHeader("X-User-Id") Long userId) {
        logger.info("GET /api/interviews - userId: {}", userId);
        List<InterviewResponse> responses = interviewService.getInterviews(userId);
        return ResponseEntity.ok(ApiResponse.success("Interviews fetched successfully", responses));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<InterviewResponse>> getInterview(@PathVariable Long id) {
        logger.info("GET /api/interviews/{}", id);
        InterviewResponse response = interviewService.getInterview(id);
        return ResponseEntity.ok(ApiResponse.success("Interview fetched successfully", response));
    }

    @PostMapping("/{id}/answer")
    public ResponseEntity<ApiResponse<InterviewResponse>> submitAnswer(
            @PathVariable Long id,
            @Valid @RequestBody SubmitAnswerRequest request) {
        logger.info("POST /api/interviews/{}/answer - questionId: {}", id, request.getQuestionId());
        InterviewResponse response = interviewService.submitAnswer(id, request);
        return ResponseEntity.ok(ApiResponse.success("Answer submitted successfully", response));
    }

    @PostMapping("/{id}/submit")
    public ResponseEntity<ApiResponse<ReportResponse>> submitInterview(@PathVariable Long id) {
        logger.info("POST /api/interviews/{}/submit", id);
        ReportResponse response = interviewService.submitInterview(id);
        return ResponseEntity.ok(ApiResponse.success("Interview submitted successfully", response));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteInterview(@PathVariable Long id) {
        logger.info("DELETE /api/interviews/{}", id);
        interviewService.deleteInterview(id);
        return ResponseEntity.ok(ApiResponse.success("Interview deleted successfully", null));
    }
}
