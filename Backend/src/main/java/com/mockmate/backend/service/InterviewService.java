package com.mockmate.backend.service;

import com.mockmate.backend.client.AnswerEvaluationService;
import com.mockmate.backend.client.EvaluationResult;
import com.mockmate.backend.client.QuestionGenerationService;
import com.mockmate.backend.dto.*;
import com.mockmate.backend.entity.*;
import com.mockmate.backend.exception.ResourceNotFoundException;
import com.mockmate.backend.exception.ValidationException;
import com.mockmate.backend.repository.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class InterviewService {

    private static final Logger logger = LoggerFactory.getLogger(InterviewService.class);

    private final InterviewRepository interviewRepository;
    private final QuestionRepository questionRepository;
    private final AnswerRepository answerRepository;
    private final InterviewReportRepository interviewReportRepository;
    private final UserRepository userRepository;
    private final PracticeHistoryRepository practiceHistoryRepository;
    private final UserProgressRepository userProgressRepository;
    private final QuestionGenerationService questionGenerationService;
    private final AnswerEvaluationService answerEvaluationService;

    public InterviewService(InterviewRepository interviewRepository,
                            QuestionRepository questionRepository,
                            AnswerRepository answerRepository,
                            InterviewReportRepository interviewReportRepository,
                            UserRepository userRepository,
                            PracticeHistoryRepository practiceHistoryRepository,
                            UserProgressRepository userProgressRepository,
                            QuestionGenerationService questionGenerationService,
                            AnswerEvaluationService answerEvaluationService) {
        this.interviewRepository = interviewRepository;
        this.questionRepository = questionRepository;
        this.answerRepository = answerRepository;
        this.interviewReportRepository = interviewReportRepository;
        this.userRepository = userRepository;
        this.practiceHistoryRepository = practiceHistoryRepository;
        this.userProgressRepository = userProgressRepository;
        this.questionGenerationService = questionGenerationService;
        this.answerEvaluationService = answerEvaluationService;
    }

    @Transactional
    public InterviewResponse generateInterview(Long userId, GenerateInterviewRequest request) {
        logger.info("Generating interview for user: {}", userId);

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));

        Interview interview = new Interview();
        interview.setUser(user);
        interview.setRole(request.getRole());
        interview.setExperience(request.getExperience());
        interview.setDifficulty(request.getDifficulty());
        interview.setInterviewType(request.getInterviewType());
        interview.setStatus("PENDING");
        interview = interviewRepository.save(interview);

        List<Question> questions = questionGenerationService.generateQuestions(
                interview, request.getTechnologies(), request.getNumberOfQuestions()
        );

        if (questions.isEmpty()) {
            throw new ValidationException("No questions could be generated for the selected technologies");
        }

        for (Question question : questions) {
            question.setInterview(interview);
        }
        questionRepository.saveAll(questions);

        interview.setQuestions(questions);
        interview.setStatus("IN_PROGRESS");
        interview = interviewRepository.save(interview);

        logger.info("Interview generated with {} questions", questions.size());
        return toInterviewResponse(interview);
    }

    public List<InterviewResponse> getInterviews(Long userId) {
        List<Interview> interviews = interviewRepository.findByUserIdOrderByCreatedAtDesc(userId);
        return interviews.stream()
                .map(this::toInterviewResponse)
                .collect(Collectors.toList());
    }

    public InterviewResponse getInterview(Long interviewId) {
        Interview interview = interviewRepository.findById(interviewId)
                .orElseThrow(() -> new ResourceNotFoundException("Interview", "id", interviewId));
        return toInterviewResponse(interview);
    }

    @Transactional
    public InterviewResponse submitAnswer(Long interviewId, SubmitAnswerRequest request) {
        Interview interview = interviewRepository.findById(interviewId)
                .orElseThrow(() -> new ResourceNotFoundException("Interview", "id", interviewId));

        Question question = questionRepository.findById(request.getQuestionId())
                .orElseThrow(() -> new ResourceNotFoundException("Question", "id", request.getQuestionId()));

        if (!question.getInterview().getId().equals(interviewId)) {
            throw new ValidationException("Question does not belong to this interview");
        }

        EvaluationResult evaluation = answerEvaluationService.evaluate(question, request.getAnswerText());

        Answer answer = new Answer();
        answer.setQuestion(question);
        answer.setAnswerText(request.getAnswerText());
        answer.setScore(evaluation.getScore());
        answer.setFeedback(evaluation.getFeedback());
        answerRepository.save(answer);

        question.setAnswer(answer);
        questionRepository.save(question);

        logger.info("Answer submitted for question {}: score={}", question.getId(), evaluation.getScore());
        return toInterviewResponse(interview);
    }

    @Transactional
    public ReportResponse submitInterview(Long interviewId) {
        Interview interview = interviewRepository.findById(interviewId)
                .orElseThrow(() -> new ResourceNotFoundException("Interview", "id", interviewId));

        List<Question> questions = questionRepository.findByInterviewIdOrderBySequenceNumberAsc(interviewId);

        boolean allAnswered = questions.stream().allMatch(q -> q.getAnswer() != null);
        if (!allAnswered) {
            throw new ValidationException("All questions must be answered before submitting the interview");
        }

        double totalScore = questions.stream()
                .filter(q -> q.getAnswer() != null)
                .mapToInt(q -> q.getAnswer().getScore())
                .average()
                .orElse(0.0);

        List<String> strengths = new ArrayList<>();
        List<String> weaknesses = new ArrayList<>();
        List<String> recommendations = new ArrayList<>();

        for (Question question : questions) {
            if (question.getAnswer() != null) {
                if (question.getAnswer().getScore() >= 70) {
                    strengths.add(question.getTechnology() + ": " + question.getQuestionText());
                } else {
                    weaknesses.add(question.getTechnology() + ": " + question.getQuestionText());
                    recommendations.add("Review " + question.getTechnology() + " - " + question.getQuestionText());
                }
            }
        }

        InterviewReport report = new InterviewReport();
        report.setInterview(interview);
        report.setOverallScore(totalScore);
        report.setStrengths(String.join("\n", strengths));
        report.setWeaknesses(String.join("\n", weaknesses));
        report.setRecommendations(String.join("\n", recommendations));
        interviewReportRepository.save(report);

        interview.setStatus("COMPLETED");
        interview.setReport(report);
        interviewRepository.save(interview);

        List<PracticeHistory> historyEntries = questions.stream()
                .map(question -> {
                    PracticeHistory history = new PracticeHistory();
                    history.setUser(interview.getUser());
                    history.setTechnology(question.getTechnology());
                    history.setDifficulty(question.getDifficulty());
                    history.setScore(question.getAnswer() != null ? question.getAnswer().getScore() : 0);
                    return history;
                })
                .collect(Collectors.toList());
        practiceHistoryRepository.saveAll(historyEntries);

        updateUserProgress(interview.getUser(), totalScore);

        logger.info("Interview submitted: id={}, score={}", interviewId, totalScore);
        return toReportResponse(report);
    }

    @Transactional
    public void deleteInterview(Long interviewId) {
        Interview interview = interviewRepository.findById(interviewId)
                .orElseThrow(() -> new ResourceNotFoundException("Interview", "id", interviewId));
        interviewRepository.delete(interview);
        logger.info("Interview deleted: {}", interviewId);
    }

    private void updateUserProgress(User user, double newScore) {
        UserProgress progress = userProgressRepository.findByUserId(user.getId())
                .orElseGet(() -> {
                    UserProgress newProgress = new UserProgress();
                    newProgress.setUser(user);
                    return newProgress;
                });

        progress.setTotalInterviews(progress.getTotalInterviews() + 1);
        double totalScore = (progress.getAverageScore() * (progress.getTotalInterviews() - 1) + newScore);
        progress.setAverageScore(totalScore / progress.getTotalInterviews());
        if (newScore > progress.getBestScore()) {
            progress.setBestScore(newScore);
        }
        userProgressRepository.save(progress);
    }

    private InterviewResponse toInterviewResponse(Interview interview) {
        List<QuestionResponse> questionResponses = new ArrayList<>();
        if (interview.getQuestions() != null) {
            questionResponses = interview.getQuestions().stream()
                    .map(q -> new QuestionResponse(
                            q.getId(),
                            q.getQuestionText(),
                            q.getTechnology(),
                            q.getDifficulty(),
                            q.getSequenceNumber()
                    ))
                    .collect(Collectors.toList());
        }

        return new InterviewResponse(
                interview.getId(),
                interview.getUser().getId(),
                interview.getRole(),
                interview.getExperience(),
                interview.getDifficulty(),
                interview.getInterviewType(),
                interview.getStatus(),
                interview.getCreatedAt(),
                questionResponses
        );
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
