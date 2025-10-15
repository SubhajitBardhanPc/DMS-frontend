import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-pdf-viewer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pdf-viewer.component.html',
  styleUrls: ['./pdf-viewer.component.css']
})
export class PdfViewerComponent {
  @Input() 
  set pdfUrl(url: string) {
    this._pdfUrl = url;
    this.updateSafeUrl();
  }
  get pdfUrl(): string {
    return this._pdfUrl;
  }
  
  private _pdfUrl: string = '';
  safePdfUrl: SafeResourceUrl = '';
  isModalOpen = false;
  errorMessage: string = '';

  constructor(private sanitizer: DomSanitizer) {}

  // Update safe URL when pdfUrl changes
  private updateSafeUrl(): void {
    if (this._pdfUrl) {
      let finalUrl = this._pdfUrl;
      
      // Construct full URL if it's just a filename
      if (!this._pdfUrl.startsWith('http') && !this._pdfUrl.startsWith('/')) {
        finalUrl = `http://localhost:3000/uploads/${this._pdfUrl}`;
      }
      
      // Ensure it's a PDF URL
      if (!finalUrl.toLowerCase().endsWith('.pdf')) {
        finalUrl += '.pdf';
      }
      
      this.safePdfUrl = this.sanitizer.bypassSecurityTrustResourceUrl(finalUrl);
      console.log('PDF URL:', finalUrl);
    } else {
      this.safePdfUrl = '';
    }
  }

  openModal(): void {
    if (!this.pdfUrl) {
      this.errorMessage = 'No PDF available';
      return;
    }
    
    this.isModalOpen = true;
    this.errorMessage = '';
  }

  closeModal(): void {
    this.isModalOpen = false;
  }

  // Handle iframe loading errors
  onIframeError(): void {
    this.errorMessage = 'Failed to load PDF. The file may be missing or inaccessible.';
    console.error('PDF loading error for URL:', this.pdfUrl);
  }

  // Handle iframe loading success
  onIframeLoad(): void {
    console.log('PDF loaded successfully');
    this.errorMessage = '';
  }
}