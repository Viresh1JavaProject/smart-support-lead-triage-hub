package com.winnoviz.triage.dto;
import com.winnoviz.triage.entity.InquiryStatus;
import jakarta.validation.constraints.NotNull;
public record UpdateStatusRequest(@NotNull InquiryStatus status) {}