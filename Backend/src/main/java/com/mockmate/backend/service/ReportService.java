package com.mockmate.backend.service;

import com.mockmate.backend.dto.ReportResponse;
import com.mockmate.backend.entity.InterviewReport;
import com.mockmate.backend.exception.ResourceNotFoundException;
import com.mockmate.backend.repository.InterviewReportRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

@Service
public class ReportService {

    private static final Logger logger = LoggerFactory.getLogger(ReportService.class);

    private final InterviewReportRepository interviewReportRepository;

    public ReportService(InterviewReportRepository interviewReportRepository) {
        this.interviewReportRepository = interviewReportRepository;
    }

    public ReportResponse getReportByInterview(Long interviewId) {
        InterviewReport report = interviewReportRepository.findByInterviewId(interviewId)
                .orElseThrow(() -> new ResourceNotFoundException("Report", "interviewId", interviewId));

        logger.info("Fetched report for interview: {}", interviewId);
        return toReportResponse(report);
    }

    private ReportResponse toReportResponse(InterviewReport report) {
        return new ReportResponse(
                report.getId(),
                report.getInterview().getId(),
                report.getOverallScore(),
                report.getStrengths(),
                report.getWeaknesses(),
                report.getRecommendations()
        );
    }
}
