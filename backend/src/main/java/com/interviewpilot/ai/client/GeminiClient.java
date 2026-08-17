package com.interviewpilot.ai.client;

import com.interviewpilot.ai.config.GeminiProperties;
import com.interviewpilot.ai.exception.AiServiceException;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;
import tools.jackson.databind.JsonNode;
import tools.jackson.databind.json.JsonMapper;

import java.util.Map;

@Slf4j
@Component
@RequiredArgsConstructor
public class GeminiClient {

    private final GeminiProperties properties;
    private final JsonMapper jsonMapper;

    public String generateContent(String prompt) {
        RestClient restClient = RestClient.builder()
                .baseUrl(properties.baseUrl())
                .defaultHeader(
                        "x-goog-api-key",
                        properties.key()
                )
                .build();

        Map<String, Object> requestBody = Map.of(
                "contents",
                new Object[]{
                        Map.of(
                                "parts",
                                new Object[]{
                                        Map.of(
                                                "text",
                                                prompt
                                        )
                                }
                        )
                },
                "generationConfig",
                Map.of(
                        "responseMimeType",
                        "application/json"
                )
        );

        try {
            String response = restClient.post()
                    .uri("/models/{model}:generateContent", properties.model())
                    .contentType(MediaType.APPLICATION_JSON)
                    .body(requestBody)
                    .retrieve()
                    .body(String.class);

            JsonNode root = jsonMapper.readTree(response);

            JsonNode textNode = root
                    .path("candidates")
                    .path(0)
                    .path("content")
                    .path("parts")
                    .path(0)
                    .path("text");

            if (textNode.isMissingNode() || textNode.asString().isBlank()) {
                throw new AiServiceException("Gemini returned an empty response");
            }
            return textNode.asString();
        } catch (AiServiceException exception) {
            throw exception;
        } catch (Exception exception) {
            log.error("Failed to call Gemini API", exception);
            throw new AiServiceException("Failed to call Gemini API", exception);
        }
    }
}

