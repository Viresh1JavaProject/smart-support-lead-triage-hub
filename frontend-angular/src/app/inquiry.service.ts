
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { timeout } from 'rxjs/operators';

export type InquiryStatus = 'NEW' | 'REVIEWED' | 'RESOLVED';

export interface Inquiry {
  id: number;
  name: string;
  contact: string;
  message: string;
  category: string;
  urgency: string;
  summary: string;
  suggestedReply: string;
  status: InquiryStatus;
  fallbackUsed: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateInquiryRequest {
  name: string;
  contact: string;
  message: string;
}

@Injectable({
  providedIn: 'root'
})
export class InquiryService {

  private readonly apiUrl =
    'https://smart-support-lead-triage-hub.onrender.com/api/inquiries';

  constructor(private http: HttpClient) {}

  // Fetch all inquiries from Spring Boot
  getInquiries(): Observable<Inquiry[]> {
    return this.http.get<Inquiry[]>(this.apiUrl).pipe(
      timeout(15000)
    );
  }

  // Submit a new inquiry
  createInquiry(data: CreateInquiryRequest): Observable<Inquiry> {
    return this.http.post<Inquiry>(this.apiUrl, data).pipe(
      timeout(60000)
    );
  }

  // Update inquiry status
  updateStatus(
    id: number,
    status: InquiryStatus
  ): Observable<Inquiry> {
    return this.http.patch<Inquiry>(
      `${this.apiUrl}/${id}/status`,
      { status }
    ).pipe(
      timeout(15000)
    );
  }
}
