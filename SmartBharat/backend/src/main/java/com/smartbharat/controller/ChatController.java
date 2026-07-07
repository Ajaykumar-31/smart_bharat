package com.smartbharat.controller;

import com.smartbharat.dto.ApiResponse;
import com.smartbharat.dto.ChatRequest;
import com.smartbharat.dto.ChatResponse;
import com.smartbharat.service.ChatService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@Slf4j
@RestController
@RequestMapping("/api/chat")
@RequiredArgsConstructor
@Tag(name = "AI Chat", description = "Smart Bharat AI civic assistant powered by Google Gemini")
@SecurityRequirement(name = "bearerAuth")
public class ChatController {

    private final ChatService chatService;

    @PostMapping
    @Operation(summary = "Ask the AI Civic Assistant a government-related question")
    public ResponseEntity<ApiResponse<ChatResponse>> askQuestion(
            @Valid @RequestBody ChatRequest request) {
        log.info("AI Chat request: {}", request.getQuestion());
        ChatResponse response = chatService.askQuestion(request.getQuestion());
        return ResponseEntity.ok(ApiResponse.success("AI response generated", response));
    }
}
