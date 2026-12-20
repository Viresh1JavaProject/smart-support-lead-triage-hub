
import {
  Component,
  OnInit,
  OnDestroy,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  InquiryService,
  Inquiry,
  InquiryStatus
} from './inquiry.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit, OnDestroy {

  inquiries: Inquiry[] = [];

  loading = false;
  submitting = false;

  errorMessage = '';
  successMessage = '';

  // Individual form validation messages
  validationErrors = {
    name: '',
    contact: '',
    message: ''
  };

  searchText = '';
  selectedFilter = 'ALL';

  selectedInquiry: Inquiry | null = null;

  showForm = false;

  activeView: 'INBOX' | 'INSIGHTS' = 'INBOX';

  copiedSuggestedReply = false;

  private copyFeedbackTimeout?: ReturnType<typeof setTimeout>;
  private successMessageTimeout?: ReturnType<typeof setTimeout>;

  newInquiry = {
    name: '',
    contact: '',
    message: ''
  };

  constructor(
    private inquiryService: InquiryService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadInquiries();
  }

  ngOnDestroy(): void {
    if (this.copyFeedbackTimeout) {
      clearTimeout(this.copyFeedbackTimeout);
    }

    if (this.successMessageTimeout) {
      clearTimeout(this.successMessageTimeout);
    }
  }

  // Clear individual validation message
  clearFieldError(field: 'name' | 'contact' | 'message'): void {
    this.validationErrors[field] = '';
  }

  // Reset form validation
  resetValidation(): void {
    this.validationErrors = {
      name: '',
      contact: '',
      message: ''
    };
  }

  // Open new inquiry form
  openNewInquiry(): void {
    this.resetValidation();
    this.errorMessage = '';
    this.showForm = true;
  }

  // Success message with automatic dismissal
  showSuccess(message: string): void {

    if (this.successMessageTimeout) {
      clearTimeout(this.successMessageTimeout);
    }

    this.successMessage = message;
    this.cdr.detectChanges();

    this.successMessageTimeout = setTimeout(() => {
      this.successMessage = '';
      this.successMessageTimeout = undefined;
      this.cdr.detectChanges();
    }, 4000);
  }

  // Navigation
  showInbox(): void {
    this.activeView = 'INBOX';
  }

  showAIInsights(): void {
    this.activeView = 'INSIGHTS';
  }

  // Fetch inquiries from backend
  loadInquiries(): void {

    if (this.loading) {
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    console.log('Fetching inquiries from backend...');

    this.inquiryService.getInquiries().subscribe({

      next: (data) => {

        console.log('Inquiries received:', data);

        this.inquiries = data;
        this.loading = false;

        this.cdr.detectChanges();

        console.log('Total inquiries:', this.totalCount);
      },

      error: (error) => {

        console.error('Inquiry loading failed:', error);

        this.errorMessage =
          error.name === 'TimeoutError'
            ? 'Server response timed out. Please try again.'
            : 'Unable to load inquiries. Please check the backend connection.';

        this.loading = false;
        this.cdr.detectChanges();
      },

      complete: () => {
        this.loading = false;
      }

    });
  }

  // Refresh inquiries
  refreshInquiries(): void {

    if (this.loading) {
      return;
    }

    this.selectedFilter = 'ALL';
    this.searchText = '';

    this.loadInquiries();
  }

  // Search and status filtering
  get filteredInquiries(): Inquiry[] {

    return this.inquiries.filter(inquiry => {

      const search = this.searchText.toLowerCase();

      const matchesSearch =
        (inquiry.name || '').toLowerCase().includes(search) ||
        (inquiry.contact || '').toLowerCase().includes(search) ||
        (inquiry.message || '').toLowerCase().includes(search);

      const matchesStatus =
        this.selectedFilter === 'ALL' ||
        inquiry.status === this.selectedFilter;

      return matchesSearch && matchesStatus;
    });
  }

  // Inbox statistics
  get totalCount(): number {
    return this.inquiries.length;
  }

  get newCount(): number {
    return this.inquiries.filter(
      i => i.status === 'NEW'
    ).length;
  }

  get reviewedCount(): number {
    return this.inquiries.filter(
      i => i.status === 'REVIEWED'
    ).length;
  }

  get resolvedCount(): number {
    return this.inquiries.filter(
      i => i.status === 'RESOLVED'
    ).length;
  }

  // AI Insights statistics
  get aiProcessedCount(): number {
    return this.inquiries.filter(
      i => !i.fallbackUsed
    ).length;
  }

  get manualReviewCount(): number {
    return this.inquiries.filter(
      i => i.fallbackUsed
    ).length;
  }

  get highUrgencyCount(): number {
    return this.inquiries.filter(
      i => (i.urgency || '').toUpperCase() === 'HIGH'
    ).length;
  }

  get mediumUrgencyCount(): number {
    return this.inquiries.filter(
      i => (i.urgency || '').toUpperCase() === 'MEDIUM'
    ).length;
  }

  get lowUrgencyCount(): number {
    return this.inquiries.filter(
      i => (i.urgency || '').toUpperCase() === 'LOW'
    ).length;
  }

  get aiSuccessPercentage(): number {
    if (this.totalCount === 0) {
      return 0;
    }

    return Math.round(
      (this.aiProcessedCount / this.totalCount) * 100
    );
  }

  get urgencyStats() {
    return [
      {
        name: 'High',
        count: this.highUrgencyCount,
        percentage: this.getPercentage(this.highUrgencyCount),
        className: 'high'
      },
      {
        name: 'Medium',
        count: this.mediumUrgencyCount,
        percentage: this.getPercentage(this.mediumUrgencyCount),
        className: 'medium'
      },
      {
        name: 'Low',
        count: this.lowUrgencyCount,
        percentage: this.getPercentage(this.lowUrgencyCount),
        className: 'low'
      }
    ];
  }

  get statusStats() {
    return [
      {
        name: 'New',
        count: this.newCount,
        percentage: this.getPercentage(this.newCount),
        className: 'new'
      },
      {
        name: 'Reviewed',
        count: this.reviewedCount,
        percentage: this.getPercentage(this.reviewedCount),
        className: 'reviewed'
      },
      {
        name: 'Resolved',
        count: this.resolvedCount,
        percentage: this.getPercentage(this.resolvedCount),
        className: 'resolved'
      }
    ];
  }

  get categoryStats() {

    const categories = new Map<string, number>();

    this.inquiries.forEach(inquiry => {

      const category = inquiry.category || 'Uncategorized';

      categories.set(
        category,
        (categories.get(category) || 0) + 1
      );
    });

    return Array.from(categories.entries())
      .map(([name, count]) => ({
        name,
        count,
        percentage: this.getPercentage(count)
      }))
      .sort((a, b) => b.count - a.count);
  }

  getPercentage(count: number): number {

    if (this.totalCount === 0) {
      return 0;
    }

    return Math.round(
      (count / this.totalCount) * 100
    );
  }

  // Submit inquiry
  submitInquiry(): void {

    this.errorMessage = '';
    this.successMessage = '';
    this.resetValidation();

    if (this.successMessageTimeout) {
      clearTimeout(this.successMessageTimeout);
      this.successMessageTimeout = undefined;
    }

    // Validate each field separately
    if (!this.newInquiry.name.trim()) {
      this.validationErrors.name = 'Please enter the customer name.';
    }

    if (!this.newInquiry.contact.trim()) {
      this.validationErrors.contact = 'Please enter an email or contact number.';
    }

    if (!this.newInquiry.message.trim()) {
      this.validationErrors.message = 'Please enter the inquiry message.';
    }

    // Stop submission if any field is invalid
    if (
      this.validationErrors.name ||
      this.validationErrors.contact ||
      this.validationErrors.message
    ) {
      return;
    }

    this.submitting = true;

    this.inquiryService.createInquiry(this.newInquiry).subscribe({

      next: (created) => {

        this.inquiries = [
          created,
          ...this.inquiries
        ];

        this.newInquiry = {
          name: '',
          contact: '',
          message: ''
        };

        this.resetValidation();
        this.showForm = false;
        this.submitting = false;
        this.selectedFilter = 'ALL';

        this.showSuccess(
          'Inquiry submitted and analyzed successfully.'
        );
      },

      error: (error) => {

        this.submitting = false;

        this.errorMessage =
          error.error?.error ||
          'Unable to submit inquiry. Please try again.';

        console.error('Submission failed:', error);

        this.cdr.detectChanges();
      }
    });
  }

  // Update inquiry status
  updateStatus(
    inquiry: Inquiry,
    status: InquiryStatus
  ): void {

    this.errorMessage = '';

    this.inquiryService.updateStatus(
      inquiry.id,
      status
    ).subscribe({

      next: (updated) => {

        const index = this.inquiries.findIndex(
          i => i.id === updated.id
        );

        if (index !== -1) {
          this.inquiries[index] = updated;
        }

        if (this.selectedInquiry?.id === updated.id) {
          this.selectedInquiry = updated;
        }

        this.showSuccess('Inquiry status updated.');
      },

      error: (error) => {

        this.errorMessage =
          'Unable to update inquiry status.';

        console.error('Status update failed:', error);

        this.cdr.detectChanges();
      }
    });
  }

  // Open and close details
  openDetails(inquiry: Inquiry): void {
    this.selectedInquiry = inquiry;
    this.copiedSuggestedReply = false;
  }

  closeDetails(): void {
    this.selectedInquiry = null;
    this.copiedSuggestedReply = false;

    if (this.copyFeedbackTimeout) {
      clearTimeout(this.copyFeedbackTimeout);
      this.copyFeedbackTimeout = undefined;
    }
  }

  // Copy suggested reply
  async copySuggestedReply(reply: string): Promise<void> {

    try {

      await navigator.clipboard.writeText(reply);

      this.copiedSuggestedReply = true;
      this.cdr.detectChanges();

      if (this.copyFeedbackTimeout) {
        clearTimeout(this.copyFeedbackTimeout);
      }

      this.copyFeedbackTimeout = setTimeout(() => {
        this.copiedSuggestedReply = false;
        this.copyFeedbackTimeout = undefined;
        this.cdr.detectChanges();
      }, 2000);

    } catch (error) {

      console.error('Copy failed:', error);

      this.errorMessage =
        'Unable to copy. Please copy manually.';
    }
  }

  // Urgency CSS class
  getUrgencyClass(urgency: string): string {
    return (urgency || '').toLowerCase().replace(/\s+/g, '-');
  }

}
