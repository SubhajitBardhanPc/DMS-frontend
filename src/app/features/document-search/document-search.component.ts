import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DocumentService } from '../../core/services/document.service';
import { Document, SearchCriteria } from '../../core/models/document.model';
import { PdfViewerComponent } from '../../shared/components/pdf-viewer/pdf-viewer.component';
import { DateFormatPipe } from '../../shared/pipes/date-format.pipe';

@Component({
  selector: 'app-document-search',
  standalone: true,
  imports: [CommonModule, FormsModule, PdfViewerComponent, DateFormatPipe],
  templateUrl: './document-search.component.html',
  styleUrls: ['./document-search.component.css']
})
export class DocumentSearchComponent {
  searchCriteria: SearchCriteria = {
    searchType: 'tag1',
    searchValue: ''
  };
  
  documents: Document[] = [];
  isLoading = false;
  errorMessage = '';

  // Dropdown options
  searchTypes = [
    { value: 'tag1', label: 'Tag 1' },
    { value: 'tag2', label: 'Tag 2' },
    { value: 'tag3', label: 'Tag 3' },
    { value: 'id', label: 'Document ID' }
  ];

  constructor(private documentService: DocumentService) {}

  onSearch(): void {
    if (!this.searchCriteria.searchValue.trim()) {
      this.errorMessage = 'Please enter a search value';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    console.log('🔍 Searching for:', this.searchCriteria);

    this.documentService.searchDocuments(this.searchCriteria).subscribe({
      next: (data: Document[]) => {
        console.log('✅ Search successful. Data received:', data);
        this.documents = Array.isArray(data) ? data : [data];
        this.isLoading = false;
        
        if (this.documents.length === 0) {
          this.errorMessage = 'No documents found matching your search criteria';
        } else {
          this.errorMessage = '';
        }
      },
      error: (error: any) => {
        console.error('❌ Search error details:', error);
        this.errorMessage = `Error searching documents: ${error.message || 'Unknown error'}`;
        this.isLoading = false;
        this.documents = [];
      }
    });
  }

  onShowAll(): void {
    this.isLoading = true;
    this.errorMessage = '';
    this.searchCriteria.searchValue = '';

    console.log('📋 Fetching all documents...');

    this.documentService.getAllDocuments().subscribe({
      next: (data: Document[]) => {
        console.log('✅ All documents loaded:', data);
        this.documents = data;
        this.isLoading = false;
        
        if (this.documents.length === 0) {
          this.errorMessage = 'No documents found in the database';
        } else {
          this.errorMessage = '';
        }
      },
      error: (error: any) => {
        console.error('❌ Error loading all documents:', error);
        this.errorMessage = `Error loading documents: ${error.message || 'Unknown error'}`;
        this.isLoading = false;
        this.documents = [];
      }
    });
  }

  clearSearch(): void {
    this.searchCriteria.searchValue = '';
    this.documents = [];
    this.errorMessage = '';
    console.log('🧹 Search cleared');
  }
}