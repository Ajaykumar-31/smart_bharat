package com.smartbharat.service;

import com.smartbharat.dto.ChatResponse;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

import java.util.List;
import java.util.Map;

@Slf4j
@Service
public class ChatService {

    private final WebClient webClient;
    private final String apiKey;
    private final String model;

    private static final String SYSTEM_PROMPT = """
            You are Smart Bharat AI.
            Answer only Indian government related queries.
            Explain:
            - Eligibility
            - Documents
            - Fees
            - Procedure
            - Time Required
            Keep answers simple and in easy-to-understand language.
            If the question is not related to Indian government services, politely decline.
            """;

    public ChatService(
            @Value("${app.gemini.api-key}") String apiKey,
            @Value("${app.gemini.model}") String model) {
        this.apiKey = apiKey;
        this.model = model;
        this.webClient = WebClient.builder()
                .baseUrl("https://generativelanguage.googleapis.com")
                .build();
    }

    public ChatResponse askQuestion(String question) {
        log.info("Processing chat question: {}", question);

        String fullPrompt = SYSTEM_PROMPT + "\n\nUser Question: " + question;

        try {
            Map<String, Object> requestBody = Map.of(
                    "contents", List.of(
                            Map.of("parts", List.of(
                                    Map.of("text", fullPrompt)
                            ))
                    )
            );

            Map<?, ?> response = webClient.post()
                    .uri("/v1beta/models/{model}:generateContent?key={key}", model, apiKey)
                    .header("Content-Type", "application/json")
                    .bodyValue(requestBody)
                    .retrieve()
                    .bodyToMono(Map.class)
                    .block();

            String answer = extractTextFromResponse(response);
            log.info("Gemini response received successfully");

            return ChatResponse.builder()
                    .answer(answer)
                    .build();

        } catch (Exception e) {
    log.error("Gemini API Error", e);
    e.printStackTrace();

    return ChatResponse.builder()
            .answer("ERROR: " + e.getMessage())
            .build();
}
    }

    @SuppressWarnings("unchecked")
    private String extractTextFromResponse(Map<?, ?> response) {
        if (response == null) {
            return "No response received from AI service.";
        }

        try {
            List<?> candidates = (List<?>) response.get("candidates");
            if (candidates == null || candidates.isEmpty()) {
                return "No answer generated.";
            }

            Map<?, ?> firstCandidate = (Map<?, ?>) candidates.get(0);
            Map<?, ?> content = (Map<?, ?>) firstCandidate.get("content");
            List<?> parts = (List<?>) content.get("parts");
            Map<?, ?> firstPart = (Map<?, ?>) parts.get(0);

            return (String) firstPart.get("text");
        } catch (Exception e) {
            log.error("Error parsing Gemini response: {}", e.getMessage());
            return "Error parsing AI response.";
        }
    }
}
