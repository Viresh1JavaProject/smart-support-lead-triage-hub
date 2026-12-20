
package com.winnoviz.triage.repository;

import com.winnoviz.triage.entity.*;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface InquiryRepository extends JpaRepository<Inquiry, Long> {

    List<Inquiry> findAllByOrderByCreatedAtDesc();

    List<Inquiry> findByStatusOrderByCreatedAtDesc(InquiryStatus status);

    // Find only inquiries whose AI analysis previously failed.
    List<Inquiry> findByFallbackUsedTrueOrderByCreatedAtDesc();
}
