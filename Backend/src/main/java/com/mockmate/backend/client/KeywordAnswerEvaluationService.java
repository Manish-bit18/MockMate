package com.mockmate.backend.client;

import com.mockmate.backend.entity.Question;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.util.Arrays;
import java.util.List;

@Service
public class KeywordAnswerEvaluationService implements AnswerEvaluationService {

    private static final Logger logger = LoggerFactory.getLogger(KeywordAnswerEvaluationService.class);

    private static final List<String> KEYWORDS = Arrays.asList(
            "because", "example", "means", "uses", "allows",
            "defines", "implements", "extends", "overrides",
            "inherits", "polymorphism", "encapsulation", "abstraction",
            "interface", "abstract", "static", "final", "synchronized",
            "volatile", "transient", "thread", "exception", "collection",
            "algorithm", "complexity", "performance", "optimization",
            "memory", "database", "transaction", "query", "index",
            "normalization", "join", "key", "constraint", "trigger",
            "function", "method", "variable", "class", "object"
    );

    @Override
    public EvaluationResult evaluate(Question question, String answerText) {
        logger.debug("Evaluating answer for question {} using keyword matching", question.getId());

        if (answerText == null || answerText.trim().isEmpty()) {
            return new EvaluationResult(0, "No answer provided");
        }

        String lowerAnswer = answerText.toLowerCase();
        int wordCount = lowerAnswer.split("\\s+").length;
        int keywordCount = 0;

        for (String keyword : KEYWORDS) {
            if (lowerAnswer.contains(keyword)) {
                keywordCount++;
            }
        }

        double keywordScore = Math.min(100, (keywordCount * 100.0 / 10));
        double lengthScore = Math.min(100, (wordCount * 100.0 / 50));
        int finalScore = (int) Math.round((keywordScore * 0.6) + (lengthScore * 0.4));
        finalScore = Math.min(100, Math.max(0, finalScore));

        String feedback;
        if (finalScore >= 80) {
            feedback = "Excellent answer! Good use of technical terms and detailed explanation.";
        } else if (finalScore >= 60) {
            feedback = "Good answer. Consider adding more technical details and examples.";
        } else if (finalScore >= 40) {
            feedback = "Average answer. Try to include more relevant technical keywords and expand your explanation.";
        } else {
            feedback = "Need improvement. Study this topic more and provide a comprehensive answer.";
        }

        logger.info("Answer evaluated: score={}, keywordsFound={}, wordCount={}", finalScore, keywordCount, wordCount);
        return new EvaluationResult(finalScore, feedback);
    }
}
