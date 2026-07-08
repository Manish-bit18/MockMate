package com.mockmate.backend.controller;

import com.mockmate.backend.dto.ApiResponse;
import com.mockmate.backend.dto.ReportResponse;
import com.mockmate.backend.service.ReportService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/reports")
public class ReportController {

    private static final Logger logger = LoggerFactory.getLogger(ReportController.class);

    private final ReportService reportService;

    public ReportController(ReportService reportService) {
        this.reportService = reportService;
    }

    @GetMapping("/{interviewId}")
    public ResponseEntity<ApiResponse<ReportResponse>> getReport(@PathVariable Long interviewId) {
        logger.info("GET /api/reports/{}", interviewId);
        ReportResponse response = reportService.getReportByInterview(interviewId);
        return ResponseEntity.ok(ApiResponse.success("Report fetched successfully", response));
    }
}
