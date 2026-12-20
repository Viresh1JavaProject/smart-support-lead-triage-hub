package com.winnoviz.triage.service;
public class InquiryNotFoundException extends RuntimeException {
 public InquiryNotFoundException(Long id){super("Inquiry not found: "+id);}
}