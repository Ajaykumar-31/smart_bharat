package com.smartbharat.controller;

import com.smartbharat.dto.ApiResponse;
import com.smartbharat.dto.SchemeRequest;
import com.smartbharat.dto.SchemeResponse;
import com.smartbharat.service.SchemeService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@Slf4j
@RestController
@RequestMapping("/api/schemes")
@RequiredArgsConstructor
@Tag(name = "Government Schemes", description = "AI-powered government scheme recommendation based on citizen profile")
@SecurityRequirement(name = "bearerAuth")
public class SchemeController {

    private final SchemeService schemeService;

    @PostMapping
    @Operation(summary = "Get personalized government scheme recommendations")
    public ResponseEntity<ApiResponse<List<SchemeResponse>>> recommendSchemes(
            @Valid @RequestBody SchemeRequest request) {
        log.info("Scheme recommendation request: age={}, occupation={}, state={}",
                request.getAge(), request.getOccupation(), request.getState());
        List<SchemeResponse> schemes = schemeService.recommendSchemes(request);
        return ResponseEntity.ok(ApiResponse.success("Schemes retrieved successfully", schemes));
    }
}
