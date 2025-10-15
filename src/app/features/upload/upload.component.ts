import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DocumentService } from '../../core/services/document.service';

@Component({
  selector: 'app-upload',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './upload.html',
  styleUrls: ['./upload.css']
})
export class UploadComponent {
  selectedFile: File | null = null;
  uploadMessage = '';
  isUploading = false;
  uploadProgress = 0;
  uploadSuccess = false;
  fileName = '';

  constructor(private documentService: DocumentService) {}

  // Copy CSV template to clipboard
  copyCSVTemplate(): void {
    const template = `Title,Description,Tag1,Tag2,Tag3,Upload Date,PDF Filename
Land Records Policy,A document on land record policies,policy,land,government,2025-02-23,land_policy.pdf
Tax Regulations 2025,Updated tax regulations for 2025,tax,regulations,finance,2025-01-15,tax_regulations.pdf
Environmental Guidelines,Environmental protection guidelines,environment,guidelines,policy,2025-01-10,environment_guidelines.pdf`;
    
    navigator.clipboard.writeText(template).then(() => {
      this.uploadMessage = 'CSV template copied to clipboard!';
      setTimeout(() => {
        if (this.uploadMessage === 'CSV template copied to clipboard!') {
          this.uploadMessage = '';
        }
      }, 3000);
    }).catch(() => {
      this.uploadMessage = 'Failed to copy template. Please select and copy manually.';
    });
  }

  onFileSelected(event: any): void {
    const file = event.target.files[0];
    
    if (file) {
      // Check if file is a ZIP file
      if (!file.name.toLowerCase().endsWith('.zip')) {
        this.uploadMessage = 'Please select a ZIP file';
        this.selectedFile = null;
        this.fileName = '';
        return;
      }

      this.selectedFile = file;
      this.fileName = file.name;
      this.uploadMessage = '';
      this.uploadSuccess = false;
      this.uploadProgress = 0;
      
      console.log('Selected file:', file.name, file.size, 'bytes');
    }
  }

  uploadFile(): void {
    if (!this.selectedFile) {
      this.uploadMessage = 'Please select a ZIP file first';
      return;
    }

    this.isUploading = true;
    this.uploadProgress = 0;
    this.uploadMessage = 'Uploading...';
    this.uploadSuccess = false;

    const formData = new FormData();
    formData.append('file', this.selectedFile);

    // Simulate progress for better UX
    const progressInterval = setInterval(() => {
      if (this.uploadProgress < 90) {
        this.uploadProgress += 10;
      }
    }, 200);

    this.documentService.uploadDocuments(formData).subscribe({
      next: (response) => {
        clearInterval(progressInterval);
        this.uploadProgress = 100;
        this.isUploading = false;
        this.uploadSuccess = true;
        this.uploadMessage = 'Upload successful! Documents processed.';
        
        console.log('Upload response:', response);
        
        // Reset form after 3 seconds
        setTimeout(() => {
          this.resetForm();
        }, 3000);
      },
      error: (error) => {
        clearInterval(progressInterval);
        this.isUploading = false;
        this.uploadSuccess = false;
        this.uploadMessage = 'Upload failed! Please try again.';
        console.error('Upload error:', error);
      }
    });
  }

  resetForm(): void {
    this.selectedFile = null;
    this.fileName = '';
    this.uploadMessage = '';
    this.uploadProgress = 0;
    this.uploadSuccess = false;
    this.isUploading = false;
    
    // Reset file input
    const fileInput = document.getElementById('zipFile') as HTMLInputElement;
    if (fileInput) {
      fileInput.value = '';
    }
  }

  onDragOver(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    event.dataTransfer!.dropEffect = 'copy';
  }

  onDragLeave(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    
    const files = event.dataTransfer?.files;
    if (files && files.length > 0) {
      const file = files[0];
      
      // Check if file is a ZIP file
      if (!file.name.toLowerCase().endsWith('.zip')) {
        this.uploadMessage = 'Please select a ZIP file';
        return;
      }

      this.selectedFile = file;
      this.fileName = file.name;
      this.uploadMessage = '';
      this.uploadSuccess = false;
      this.uploadProgress = 0;
    }
  }
}