package com.mockmate.backend.controller;

import com.mockmate.backend.dto.*;
import com.mockmate.backend.service.QuestionService;
import jakarta.validation.Valid;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/questions")
public class QuestionController {

    private static final Logger logger = LoggerFactory.getLogger(QuestionController.class);

    private final QuestionService questionService;

    public QuestionController(QuestionService questionService) {
        this.questionService = questionService;
    }

    @PostMapping("/generate")
    public ResponseEntity<ApiResponse<List<QuestionPreviewResponse>>> generateQuestions(
            @Valid @RequestBody GenerateInterviewRequest request) {
        logger.info("POST /api/questions/generate");
        List<QuestionPreviewResponse> responses = questionService.generatePreviewQuestions(request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Questions generated successfully", responses));
    }

    @GetMapping("/{interviewId}")
    public ResponseEntity<ApiResponse<List<QuestionResponse>>> getQuestions(
            @PathVariable Long interviewId) {
        logger.info("GET /api/questions/{}", interviewId);
        List<QuestionResponse> responses = questionService.getQuestionsByInterview(interviewId);
        return ResponseEntity.ok(ApiResponse.success("Questions fetched successfully", responses));
    }
}
