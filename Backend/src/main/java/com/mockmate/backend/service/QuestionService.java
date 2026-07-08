package com.mockmate.backend.service;

import com.mockmate.backend.client.QuestionGenerationService;
import com.mockmate.backend.dto.GenerateInterviewRequest;
import com.mockmate.backend.dto.QuestionPreviewResponse;
import com.mockmate.backend.dto.QuestionResponse;
import com.mockmate.backend.entity.Interview;
import com.mockmate.backend.entity.Question;
import com.mockmate.backend.exception.ResourceNotFoundException;
import com.mockmate.backend.repository.InterviewRepository;
import com.mockmate.backend.repository.QuestionRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class QuestionService {

    private static final Logger logger = LoggerFactory.getLogger(QuestionService.class);

    private final QuestionRepository questionRepository;
    private final InterviewRepository interviewRepository;
    private final QuestionGenerationService questionGenerationService;

    public QuestionService(QuestionRepository questionRepository,
                           InterviewRepository interviewRepository,
                           QuestionGenerationService questionGenerationService) {
        this.questionRepository = questionRepository;
        this.interviewRepository = interviewRepository;
        this.questionGenerationService = questionGenerationService;
    }

    public List<QuestionResponse> getQuestionsByInterview(Long interviewId) {
        Interview interview = interviewRepository.findById(interviewId)
                .orElseThrow(() -> new ResourceNotFoundException("Interview", "id", interviewId));

        List<Question> questions = questionRepository.findByInterviewIdOrderBySequenceNumberAsc(interviewId);

        return questions.stream()
                .map(q -> new QuestionResponse(
                        q.getId(),
                        q.getQuestionText(),
                        q.getTechnology(),
                        q.getDifficulty(),
                        q.getSequenceNumber()
                ))
                .collect(Collectors.toList());
    }

    public List<QuestionPreviewResponse> generatePreviewQuestions(GenerateInterviewRequest request) {
        logger.info("Generating preview questions for technologies: {}", request.getTechnologies());

        List<Question> questions = questionGenerationService.generateQuestions(
                null, request.getTechnologies(), request.getNumberOfQuestions()
        );

        return questions.stream()
                .map(q -> new QuestionPreviewResponse(
                        q.getQuestionText(),
                        q.getTechnology(),
                        q.getDifficulty()
                ))
                .collect(Collectors.toList());
    }
}
