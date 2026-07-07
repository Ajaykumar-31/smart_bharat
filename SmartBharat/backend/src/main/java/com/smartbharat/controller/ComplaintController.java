package com.smartbharat.controller;

import com.smartbharat.dto.ApiResponse;
import com.smartbharat.dto.ComplaintRequest;
import com.smartbharat.dto.ComplaintResponse;
import com.smartbharat.service.ComplaintService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@Slf4j
@RestController
@RequestMapping("/api/complaints")
@RequiredArgsConstructor
@Tag(name = "Complaints", description = "Civic complaint management endpoints")
@SecurityRequirement(name = "bearerAuth")
public class ComplaintController {

    private final ComplaintService complaintService;

    @PostMapping
    @Operation(summary = "Lodge a new civic complaint")
    public ResponseEntity<ApiResponse<ComplaintResponse>> createComplaint(
            @Valid @RequestBody ComplaintRequest request) {
        log.info("Creating complaint for category: {}", request.getCategory());
        ComplaintResponse response = complaintService.createComplaint(request);
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.success("Complaint submitted successfully", response));
    }

    @GetMapping
    @Operation(summary = "Get all complaints")
    public ResponseEntity<ApiResponse<List<ComplaintResponse>>> getAllComplaints() {
        log.info("Fetching all complaints");
        List<ComplaintResponse> complaints = complaintService.getAllComplaints();
        return ResponseEntity.ok(ApiResponse.success("Complaints retrieved successfully", complaints));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get a specific complaint by ID")
    public ResponseEntity<ApiResponse<ComplaintResponse>> getComplaintById(@PathVariable Long id) {
        log.info("Fetching complaint with id: {}", id);
        ComplaintResponse response = complaintService.getComplaintById(id);
        return ResponseEntity.ok(ApiResponse.success("Complaint retrieved successfully", response));
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update an existing complaint")
    public ResponseEntity<ApiResponse<ComplaintResponse>> updateComplaint(
            @PathVariable Long id,
            @Valid @RequestBody ComplaintRequest request) {
        log.info("Updating complaint with id: {}", id);
        ComplaintResponse response = complaintService.updateComplaint(id, request);
        return ResponseEntity.ok(ApiResponse.success("Complaint updated successfully", response));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Delete a complaint by ID")
    public ResponseEntity<ApiResponse<Void>> deleteComplaint(@PathVariable Long id) {
        log.info("Deleting complaint with id: {}", id);
        complaintService.deleteComplaint(id);
        return ResponseEntity.ok(ApiResponse.success("Complaint deleted successfully", null));
    }
}
