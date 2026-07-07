package com.smartbharat.dto;

import lombok.*;

import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ComplaintResponse {

    private Long id;
    private String category;
    private String title;
    private String description;
    private String location;
    private String status;
    private LocalDateTime createdAt;
}
