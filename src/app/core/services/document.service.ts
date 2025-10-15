import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Document, SearchCriteria } from '../models/document.model';

// Interface for backend response
interface BackendResponse {
  success: boolean;
  count: number;
  data: any[];
}

@Injectable({
  providedIn: 'root'
})
export class DocumentService {
  private apiUrl = 'http://localhost:3000/api';

  constructor(private http: HttpClient) { }

  // Transform backend data to frontend format
  private transformDocument(doc: any): Document {
    return {
      id: doc.id.toString(),
      title: doc.title,
      description: doc.description,
      tags: [doc.tag1, doc.tag2, doc.tag3].filter(tag => tag && tag.trim() !== ''), // Combine tags into array
      date: doc.upload_date, // Use upload_date from backend
      pdfUrl: doc.pdf_file ? `http://localhost:3000/uploads/${doc.pdf_file}` : '' // Construct full URL
    };
  }

  // Search documents
  searchDocuments(criteria: SearchCriteria): Observable<Document[]> {
    if (criteria.searchType === 'id') {
      return this.http.get<BackendResponse>(`${this.apiUrl}/documents/${criteria.searchValue}`).pipe(
        map(response => {
          if (response.success && response.data) {
            return [this.transformDocument(response.data)];
          }
          return [];
        })
      );
    } else {
      let params = new HttpParams();
      params = params.set('search', criteria.searchValue);
      return this.http.get<BackendResponse>(`${this.apiUrl}/documents`, { params }).pipe(
        map(response => {
          if (response.success && response.data) {
            return response.data.map(doc => this.transformDocument(doc));
          }
          return [];
        })
      );
    }
  }

  // Get all documents
  getAllDocuments(): Observable<Document[]> {
    return this.http.get<BackendResponse>(`${this.apiUrl}/documents`).pipe(
      map(response => {
        if (response.success && response.data) {
          return response.data.map(doc => this.transformDocument(doc));
        }
        return [];
      })
    );
  }

  // Get document by ID
  getDocumentById(id: string): Observable<Document> {
    return this.http.get<BackendResponse>(`${this.apiUrl}/documents/${id}`).pipe(
      map(response => {
        if (response.success && response.data) {
          return this.transformDocument(response.data);
        }
        throw new Error('Document not found');
      })
    );
  }

  // Upload documents
  uploadDocuments(formData: FormData): Observable<any> {
    return this.http.post(`${this.apiUrl}/documents/upload`, formData);
  }
}