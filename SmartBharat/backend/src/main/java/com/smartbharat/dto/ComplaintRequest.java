package com.smartbharat.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class ComplaintRequest {

    @NotBlank(message = "Category is required")
    private String category;

    private String title;

    @NotBlank(message = "Description is required")
    private String description;

    private String location;
}
