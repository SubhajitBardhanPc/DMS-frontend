import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Document, SearchCriteria } from '../models/document.model';

@Injectable({
  providedIn: 'root'
})
export class DocumentService {
  private apiUrl = 'http://localhost:3000/api'; // Your backend URL

  constructor(private http: HttpClient) { }

  // Upload documents
  uploadDocuments(formData: FormData): Observable<any> {
    return this.http.post(`${this.apiUrl}/documents/upload`, formData);
  }

  // Search documents
  searchDocuments(criteria: SearchCriteria): Observable<Document[]> {
    let params = new HttpParams();
    
    if (criteria.searchType === 'id') {
      // If searching by ID, get single document
      return this.http.get<Document[]>(`${this.apiUrl}/documents/${criteria.searchValue}`);
    } else {
      // If searching by tag, use filter
      params = params.set('filter', JSON.stringify({
        [criteria.searchType]: criteria.searchValue
      }));
      return this.http.get<Document[]>(`${this.apiUrl}/documents`, { params });
    }
  }

  // Get all documents
  getAllDocuments(): Observable<Document[]> {
    return this.http.get<Document[]>(`${this.apiUrl}/documents`);
  }

  // Get document by ID
  getDocumentById(id: string): Observable<Document> {
    return this.http.get<Document>(`${this.apiUrl}/documents/${id}`);
  }
}