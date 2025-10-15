import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-pdf-viewer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pdf-viewer.component.html',
  styleUrls: ['./pdf-viewer.component.css']
})
export class PdfViewerComponent {
  @Input() pdfUrl: string = '';
  isModalOpen = false;
  errorMessage: string = '';

  // Method to open PDF modal with safety checks
  openModal(): void {
    // Check if PDF URL is provided
    if (!this.pdfUrl) {
      this.errorMessage = 'No PDF URL provided';
      console.error('PDF Viewer Error:', this.errorMessage);
      return;
    }

    // Ensure the URL is properly formatted
    let finalPdfUrl = this.pdfUrl;
    
    // If it's just a filename, construct full URL
    if (!this.pdfUrl.startsWith('http') && !this.pdfUrl.startsWith('/')) {
      finalPdfUrl = `http://localhost:3000/uploads/${this.pdfUrl}`;
    }
    
    // Update the URL with the corrected one
    this.pdfUrl = finalPdfUrl;
    
    console.log('📄 Opening PDF:', this.pdfUrl);
    this.isModalOpen = true;
    this.errorMessage = '';
  }

  // Method to close the modal
  closeModal(): void {
    this.isModalOpen = false;
    this.errorMessage = '';
  }

  // Method to handle iframe load errors
  onIframeError(): void {
    this.errorMessage = 'Failed to load PDF document. The file may be missing or inaccessible.';
    console.error('PDF Load Error:', this.errorMessage);
  }

  // Method to handle iframe load success
  onIframeLoad(): void {
    console.log('✅ PDF loaded successfully');
    this.errorMessage = '';
  }
}