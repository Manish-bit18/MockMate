package com.mockmate.backend.client;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.mockmate.backend.entity.Interview;
import com.mockmate.backend.entity.Question;
import com.mockmate.backend.exception.AIServiceException;
import com.mockmate.backend.service.AIService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

/*
 * AIQuestionGenerationService uses Ollama (via AIService) to dynamically generate interview questions.
 * It replaces the old static predefined question bank approach.
 * To use a different AI provider, only AIService needs to change.
 */
@Service
public class AIQuestionGenerationService implements QuestionGenerationService {

    private static final Logger logger = LoggerFactory.getLogger(AIQuestionGenerationService.class);

    private final AIService aiService;
    private final ObjectMapper objectMapper;

    public AIQuestionGenerationService(AIService aiService, ObjectMapper objectMapper) {
        this.aiService = aiService;
        this.objectMapper = objectMapper;
    }

    @Override
    public List<Question> generateQuestions(Interview interview, List<String> technologies, int numberOfQuestions) {
        logger.info("Generating {} questions via AI for role: {}, technologies: {}",
                numberOfQuestions, interview.getRole(), technologies);

        String prompt = buildPrompt(interview, technologies, numberOfQuestions);
        String aiResponse = aiService.generateText(prompt);

        String cleanedJson = cleanJsonResponse(aiResponse);
        List<AIGeneratedQuestion> aiQuestions = parseQuestions(cleanedJson);

        if (aiQuestions.isEmpty()) {
            throw new AIServiceException("AI returned no questions. Please try again.");
        }

        List<Question> questions = new ArrayList<>();
        for (int i = 0; i < aiQuestions.size() && i < numberOfQuestions; i++) {
            AIGeneratedQuestion aiQ = aiQuestions.get(i);
            Question question = new Question();
            question.setInterview(interview);
            question.setQuestionText(aiQ.getQuestion());
            question.setTechnology(aiQ.getTechnology() != null ? aiQ.getTechnology() : technologies.get(0));
            question.setDifficulty(aiQ.getDifficulty() != null ? aiQ.getDifficulty() : interview.getDifficulty());
            question.setSequenceNumber(i + 1);
            questions.add(question);
        }

        logger.info("Successfully generated {} questions from AI", questions.size());
        return questions;
    }

    /*
     * Builds a professional prompt for the AI model.
     * The prompt instructs the AI to return only valid JSON with no extra text.
     */
    private String buildPrompt(Interview interview, List<String> technologies, int numberOfQuestions) {
        return """
                You are an experienced technical interviewer.
                Generate exactly %d interview questions.

                Role:
                %s

                Experience:
                %s

                Difficulty:
                %s

                Interview Type:
                %s

                Technologies:
                %s

                Requirements:
                - Mix conceptual and practical questions.
                - Include scenario-based questions.
                - Avoid duplicate questions.
                - Return ONLY valid JSON.
                - Do not include markdown.
                - Do not include explanations.

                Expected JSON format:
                {
                  "questions": [
                    {
                      "question": "What is Dependency Injection?",
                      "technology": "Spring Boot",
                      "difficulty": "Medium"
                    }
                  ]
                }
                """
                .formatted(
                        numberOfQuestions,
                        interview.getRole(),
                        interview.getExperience(),
                        interview.getDifficulty(),
                        interview.getInterviewType(),
                        String.join(", ", technologies)
                );
    }

    /*
     * Removes markdown code block wrapping if the AI returns it.
     * Handles both ```json and ``` formats.
     */
    private String cleanJsonResponse(String response) {
        String cleaned = response.trim();

        if (cleaned.startsWith("```")) {
            int startIndex = cleaned.indexOf('\n');
            if (startIndex != -1) {
                cleaned = cleaned.substring(startIndex + 1);
            }
            if (cleaned.endsWith("```")) {
                cleaned = cleaned.substring(0, cleaned.lastIndexOf("```"));
            }
            cleaned = cleaned.trim();
        }

        return cleaned;
    }

    /*
     * Parses the AI response JSON into a list of AIGeneratedQuestion objects.
     * Throws AIServiceException if parsing fails.
     */
    private List<AIGeneratedQuestion> parseQuestions(String json) {
        try {
            JsonNode rootNode = objectMapper.readTree(json);
            JsonNode questionsNode = rootNode.get("questions");

            if (questionsNode == null || !questionsNode.isArray()) {
                logger.error("AI response JSON missing 'questions' array: {}", json);
                throw new AIServiceException("AI returned invalid format. Expected a 'questions' array.");
            }

            List<AIGeneratedQuestion> questions = new ArrayList<>();
            for (JsonNode questionNode : questionsNode) {
                String question = questionNode.has("question") ? questionNode.get("question").asText() : "";
                String technology = questionNode.has("technology") ? questionNode.get("technology").asText() : null;
                String difficulty = questionNode.has("difficulty") ? questionNode.get("difficulty").asText() : null;

                if (question.isBlank()) {
                    logger.warn("Skipping empty question from AI response");
                    continue;
                }

                questions.add(new AIGeneratedQuestion(question, technology, difficulty));
            }

            return questions;

        } catch (JsonProcessingException e) {
            logger.error("Failed to parse AI response as JSON: {}", json, e);
            throw new AIServiceException("AI returned invalid JSON. Please try again.", e);
        }
    }

    /*
     * Internal DTO for mapping AI response JSON to Java objects.
     */
    private static class AIGeneratedQuestion {
        private final String question;
        private final String technology;
        private final String difficulty;

        public AIGeneratedQuestion(String question, String technology, String difficulty) {
            this.question = question;
            this.technology = technology;
            this.difficulty = difficulty;
        }

        public String getQuestion() { return question; }
        public String getTechnology() { return technology; }
        public String getDifficulty() { return difficulty; }
    }
}
