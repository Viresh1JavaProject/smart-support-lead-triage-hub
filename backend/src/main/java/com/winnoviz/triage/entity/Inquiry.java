package com.winnoviz.triage.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "inquiries")
public class Inquiry {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;
	@Column(nullable = false, length = 120)
	private String name;
	@Column(nullable = false, length = 180)
	private String contact;
	@Column(nullable = false, columnDefinition = "TEXT")
	private String message;
	@Column(nullable = false, length = 40)
	private String category;
	@Column(nullable = false, length = 20)
	private String urgency;
	@Column(nullable = false, length = 500)
	private String summary;
	@Column(nullable = false, columnDefinition = "TEXT")
	private String suggestedReply;
	@Enumerated(EnumType.STRING)
	@Column(nullable = false, length = 20)
	private InquiryStatus status = InquiryStatus.NEW;
	@Column(nullable = false)
	private boolean fallbackUsed;
	@Column(nullable = false, updatable = false)
	private LocalDateTime createdAt;
	@Column(nullable = false)
	private LocalDateTime updatedAt;

	@PrePersist
	void create() {
		createdAt = LocalDateTime.now();
		updatedAt = createdAt;
	}

	@PreUpdate
	void update() {
		updatedAt = LocalDateTime.now();
	}

	public Long getId() {
		return id;
	}

	public String getName() {
		return name;
	}

	public void setName(String v) {
		name = v;
	}

	public String getContact() {
		return contact;
	}

	public void setContact(String v) {
		contact = v;
	}

	public String getMessage() {
		return message;
	}

	public void setMessage(String v) {
		message = v;
	}

	public String getCategory() {
		return category;
	}

	public void setCategory(String v) {
		category = v;
	}

	public String getUrgency() {
		return urgency;
	}

	public void setUrgency(String v) {
		urgency = v;
	}

	public String getSummary() {
		return summary;
	}

	public void setSummary(String v) {
		summary = v;
	}

	public String getSuggestedReply() {
		return suggestedReply;
	}

	public void setSuggestedReply(String v) {
		suggestedReply = v;
	}

	public InquiryStatus getStatus() {
		return status;
	}

	public void setStatus(InquiryStatus v) {
		status = v;
	}

	public boolean isFallbackUsed() {
		return fallbackUsed;
	}

	public void setFallbackUsed(boolean v) {
		fallbackUsed = v;
	}

	public LocalDateTime getCreatedAt() {
		return createdAt;
	}

	public LocalDateTime getUpdatedAt() {
		return updatedAt;
	}
}