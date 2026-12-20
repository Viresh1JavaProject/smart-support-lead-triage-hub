package com.winnoviz.triage.dto;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
public record CreateInquiryRequest(@NotBlank @Size(max=120) String name,@NotBlank @Size(max=180) String contact,@NotBlank @Size(max=5000) String message) {}