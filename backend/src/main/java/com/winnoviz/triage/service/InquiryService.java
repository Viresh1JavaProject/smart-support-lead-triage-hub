
package com.winnoviz.triage.service;

import com.winnoviz.triage.dto.*;
import com.winnoviz.triage.entity.*;
import com.winnoviz.triage.repository.InquiryRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class InquiryService {

    private final InquiryRepository repository;
    private final AiTriageService ai;

    public InquiryService(InquiryRepository repository, AiTriageService ai) {
        this.repository = repository;
        this.ai = ai;
    }

    @Transactional
    public Inquiry create(CreateInquiryRequest request) {

        TriageResult result = ai.triage(
                request.name(),
                request.contact(),
                request.message()
        );

        Inquiry item = new Inquiry();

        item.setName(request.name().trim());
        item.setContact(request.contact().trim());
        item.setMessage(request.message().trim());

        item.setCategory(result.category());
        item.setUrgency(result.urgency());
        item.setSummary(result.summary());
        item.setSuggestedReply(result.suggestedReply());

        item.setFallbackUsed(
                "Needs Manual Review".equals(result.category())
        );

        return repository.save(item);
    }

    @Transactional(readOnly = true)
    public List<Inquiry> findAll(InquiryStatus status) {

        return status == null
                ? repository.findAllByOrderByCreatedAtDesc()
                : repository.findByStatusOrderByCreatedAtDesc(status);
    }

    @Transactional
    public Inquiry updateStatus(Long id, InquiryStatus status) {

        Inquiry item = repository.findById(id)
                .orElseThrow(() -> new InquiryNotFoundException(id));

        item.setStatus(status);

        return repository.save(item);
    }

    // Retry AI analysis for previously failed inquiries.
    @Transactional
    public List<Inquiry> retryFailedAnalyses() {

        List<Inquiry> failedInquiries =
                repository.findByFallbackUsedTrueOrderByCreatedAtDesc();

        for (Inquiry item : failedInquiries) {

            TriageResult result = ai.triage(
                    item.getName(),
                    item.getContact(),
                    item.getMessage()
            );

            // Update only when Gemini successfully returns a valid result.
            if (!"Needs Manual Review".equals(result.category())) {

                item.setCategory(result.category());
                item.setUrgency(result.urgency());
                item.setSummary(result.summary());
                item.setSuggestedReply(result.suggestedReply());

                item.setFallbackUsed(false);

                repository.save(item);
            }
        }

        // Return all inquiries with their latest saved information.
        return repository.findAllByOrderByCreatedAtDesc();
    }
}
