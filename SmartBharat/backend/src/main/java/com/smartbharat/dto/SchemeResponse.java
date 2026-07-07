package com.smartbharat.dto;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SchemeResponse {

    private String schemeName;
    private String eligibility;
    private String benefits;
    private String howToApply;
}
