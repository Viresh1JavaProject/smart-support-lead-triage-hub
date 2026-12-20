
package com.winnoviz.triage.controller;

import com.winnoviz.triage.dto.*;
import com.winnoviz.triage.entity.*;
import com.winnoviz.triage.service.InquiryService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/inquiries")
public class InquiryController {

    private final InquiryService service;

    public InquiryController(InquiryService service) {
        this.service = service;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Inquiry create(@Valid @RequestBody CreateInquiryRequest request) {
        return service.create(request);
    }

    @GetMapping
    public List<Inquiry> findAll(
            @RequestParam(required = false) InquiryStatus status) {

        return service.findAll(status);
    }

    @PatchMapping("/{id}/status")
    public Inquiry update(
            @PathVariable Long id,
            @Valid @RequestBody UpdateStatusRequest request) {

        return service.updateStatus(id, request.status());
    }

    // Retry AI analysis for previously failed inquiries.
    @PostMapping("/retry-failed")
    public List<Inquiry> retryFailedAnalyses() {
        return service.retryFailedAnalyses();
    }
}
