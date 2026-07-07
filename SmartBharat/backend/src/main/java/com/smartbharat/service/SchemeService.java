package com.smartbharat.service;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.smartbharat.dto.SchemeRequest;
import com.smartbharat.dto.SchemeResponse;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@Slf4j
@Service
public class SchemeService {

    private final WebClient webClient;
    private final String apiKey;
    private final String model;
    private final ObjectMapper objectMapper;

    private static final String SCHEME_PROMPT_TEMPLATE = """
            You are Smart Bharat AI - a government scheme recommendation engine for India.
            
            Based on the following citizen profile, recommend suitable Indian government schemes:
            - Age: %d
            - Occupation: %s
            - Annual Income: ₹%d
            - State: %s
            
            Return ONLY a valid JSON array (no markdown, no explanation, no extra text) with the following structure:
            [
              {
                "schemeName": "Scheme Name",
                "eligibility": "Who is eligible",
                "benefits": "What benefits are provided",
                "howToApply": "Step by step application process"
              }
            ]
            
            Recommend 3-5 relevant schemes. Include both central and state government schemes if applicable.
            """;

    public SchemeService(
            @Value("${app.gemini.api-key}") String apiKey,
            @Value("${app.gemini.model}") String model,
            ObjectMapper objectMapper) {
        this.apiKey = apiKey;
        this.model = model;
        this.objectMapper = objectMapper;
        this.webClient = WebClient.builder()
                .baseUrl("https://generativelanguage.googleapis.com")
                .build();
    }

    public List<SchemeResponse> recommendSchemes(SchemeRequest request) {
        log.info("Recommending schemes for: age={}, occupation={}, income={}, state={}",
                request.getAge(), request.getOccupation(), request.getIncome(), request.getState());

        String prompt = String.format(SCHEME_PROMPT_TEMPLATE,
                request.getAge(), request.getOccupation(), request.getIncome(), request.getState());

        try {
            Map<String, Object> requestBody = Map.of(
                    "contents", List.of(
                            Map.of("parts", List.of(
                                    Map.of("text", prompt)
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

            String textContent = extractTextFromResponse(response);
            return parseSchemes(textContent);

        } catch (Exception e) {
            log.error("Error calling Gemini API for schemes: {}", e.getMessage());
            return getFallbackSchemes();
        }
    }

    @SuppressWarnings("unchecked")
    private String extractTextFromResponse(Map<?, ?> response) {
        if (response == null) return "[]";

        try {
            List<?> candidates = (List<?>) response.get("candidates");
            if (candidates == null || candidates.isEmpty()) return "[]";

            Map<?, ?> firstCandidate = (Map<?, ?>) candidates.get(0);
            Map<?, ?> content = (Map<?, ?>) firstCandidate.get("content");
            List<?> parts = (List<?>) content.get("parts");
            Map<?, ?> firstPart = (Map<?, ?>) parts.get(0);

            return (String) firstPart.get("text");
        } catch (Exception e) {
            log.error("Error parsing Gemini scheme response: {}", e.getMessage());
            return "[]";
        }
    }

    private List<SchemeResponse> parseSchemes(String text) {
        try {
            // Strip any markdown code fences if present
            String jsonText = text.trim();
            if (jsonText.startsWith("```")) {
                jsonText = jsonText.replaceAll("```json\\s*", "").replaceAll("```\\s*", "");
            }

            return objectMapper.readValue(jsonText, new TypeReference<List<SchemeResponse>>() {});
        } catch (Exception e) {
            log.error("Error parsing scheme JSON: {}", e.getMessage());
            return getFallbackSchemes();
        }
    }

    private List<SchemeResponse> getFallbackSchemes() {
        List<SchemeResponse> fallback = new ArrayList<>();

        fallback.add(SchemeResponse.builder()
                .schemeName("PM Kisan Samman Nidhi")
                .eligibility("Small and marginal farmer families with cultivable land")
                .benefits("₹6,000 per year in three equal installments via direct bank transfer")
                .howToApply("Visit pmkisan.gov.in, register with Aadhaar, land records, and bank details")
                .build());

        fallback.add(SchemeResponse.builder()
                .schemeName("Ayushman Bharat (PM-JAY)")
                .eligibility("Low income families identified by SECC database")
                .benefits("₹5 Lakh per family per year for secondary and tertiary care hospitalization")
                .howToApply("Visit any Ayushman Bharat empanelled hospital with Aadhaar and ration card")
                .build());

        fallback.add(SchemeResponse.builder()
                .schemeName("PM SVANidhi")
                .eligibility("Street vendors in urban/semi-urban areas with vending certificate")
                .benefits("₹10,000 to ₹50,000 collateral-free working capital loan")
                .howToApply("Apply through pmsvanidhi.mohua.gov.in with Aadhaar and vending license")
                .build());

        return fallback;
    }
}
