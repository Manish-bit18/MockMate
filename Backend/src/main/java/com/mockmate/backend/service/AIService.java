package com.mockmate.backend.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.web.client.ClientHttpRequestFactories;
import org.springframework.boot.web.client.ClientHttpRequestFactorySettings;
import org.springframework.stereotype.Service;
import org.springframework.web.client.ResourceAccessException;
import org.springframework.web.client.RestClient;

import com.mockmate.backend.exception.AIServiceException;
import java.time.Duration;
import java.util.Map;

/*
 * AIService communicates with a locally running Ollama instance.
 * It builds prompts, sends them to the Ollama REST API, and returns the raw text response.
 * All AI-specific logic stays inside this class.
 */
@Service
public class AIService {

    private static final Logger logger = LoggerFactory.getLogger(AIService.class);

    private final RestClient restClient;
    private final String model;
    private final ObjectMapper objectMapper;

    public AIService(
            @Value("${mockmate.ai.ollama.url}") String ollamaUrl,
            @Value("${mockmate.ai.model}") String model,
            @Value("${mockmate.ai.connection-timeout}") int connectionTimeout,
            @Value("${mockmate.ai.read-timeout}") int readTimeout,
            ObjectMapper objectMapper) {

        this.model = model;
        this.objectMapper = objectMapper;

        // RestClient with configurable timeouts for Ollama API calls
        this.restClient = RestClient.builder()
                .baseUrl(ollamaUrl)
                .requestFactory(ClientHttpRequestFactories.get(
                        ClientHttpRequestFactorySettings.DEFAULTS
                                .withConnectTimeout(Duration.ofMillis(connectionTimeout))
                                .withReadTimeout(Duration.ofMillis(readTimeout))
                ))
                .build();

        logger.info("AIService initialized with model: {} at URL: {}", model, ollamaUrl);
    }

    /*
     * Sends a prompt to Ollama and returns the generated text response.
     * Throws AIServiceException if Ollama is unavailable or returns invalid data.
     */
    public String generateText(String prompt) {
        logger.debug("Sending prompt to Ollama (model: {})", model);

        try {
            Map<String, Object> requestBody = Map.of(
                    "model", model,
                    "prompt", prompt,
                    "stream", false
            );

            String responseBody = restClient.post()
                    .uri("/api/generate")
                    .body(requestBody)
                    .retrieve()
                    .body(String.class);

            if (responseBody == null || responseBody.isBlank()) {
                throw new AIServiceException("AI service returned empty response");
            }

            JsonNode rootNode = objectMapper.readTree(responseBody);
            JsonNode responseNode = rootNode.get("response");

            if (responseNode == null || responseNode.isNull()) {
                throw new AIServiceException("AI response missing 'response' field");
            }

            String generatedText = responseNode.asText().trim();
            logger.debug("Received response from Ollama ({} chars)", generatedText.length());

            return generatedText;

        } catch (ResourceAccessException e) {
            logger.error("Cannot connect to Ollama at {}", restClient.toString(), e);
            throw new AIServiceException(
                    "Unable to generate interview questions. AI service is currently unavailable.", e);
        } catch (AIServiceException e) {
            throw e;
        } catch (Exception e) {
            logger.error("Unexpected error during AI communication", e);
            throw new AIServiceException("Failed to communicate with AI service: " + e.getMessage(), e);
        }
    }
}
