package com.smartbharat.service;

import com.smartbharat.dto.ComplaintRequest;
import com.smartbharat.dto.ComplaintResponse;
import com.smartbharat.entity.Complaint;
import com.smartbharat.exception.ResourceNotFoundException;
import com.smartbharat.repository.ComplaintRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.List;

@Slf4j
@Service
@RequiredArgsConstructor
public class ComplaintService {

    private final ComplaintRepository complaintRepository;

    public ComplaintResponse createComplaint(ComplaintRequest request) {
        Complaint complaint = Complaint.builder()
                .category(request.getCategory())
                .title(request.getTitle())
                .description(request.getDescription())
                .location(request.getLocation())
                .status("Pending")
                .build();

        Complaint saved = complaintRepository.save(complaint);
        log.info("Complaint created with id: {}", saved.getId());
        return mapToResponse(saved);
    }

    public List<ComplaintResponse> getAllComplaints() {
        return complaintRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    public ComplaintResponse getComplaintById(Long id) {
        Complaint complaint = complaintRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Complaint", id));
        return mapToResponse(complaint);
    }

    public ComplaintResponse updateComplaint(Long id, ComplaintRequest request) {
        Complaint complaint = complaintRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Complaint", id));

        complaint.setCategory(request.getCategory());
        complaint.setTitle(request.getTitle());
        complaint.setDescription(request.getDescription());
        complaint.setLocation(request.getLocation());

        Complaint updated = complaintRepository.save(complaint);
        log.info("Complaint updated with id: {}", updated.getId());
        return mapToResponse(updated);
    }

    public void deleteComplaint(Long id) {
        if (!complaintRepository.existsById(id)) {
            throw new ResourceNotFoundException("Complaint", id);
        }
        complaintRepository.deleteById(id);
        log.info("Complaint deleted with id: {}", id);
    }

    private ComplaintResponse mapToResponse(Complaint complaint) {
        return ComplaintResponse.builder()
                .id(complaint.getId())
                .category(complaint.getCategory())
                .title(complaint.getTitle())
                .description(complaint.getDescription())
                .location(complaint.getLocation())
                .status(complaint.getStatus())
                .createdAt(complaint.getCreatedAt())
                .build();
    }
}
