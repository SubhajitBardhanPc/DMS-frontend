import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: '/search', pathMatch: 'full' },
  { 
    path: 'search', 
    loadComponent: () => import('./features/document-search/document-search.component').then(c => c.DocumentSearchComponent)
  },
  { 
    path: 'upload', 
    loadComponent: () => import('./features/upload/upload.component').then(c => c.Upload)
    // Ensure that './features/upload/upload.component.ts' exists and exports 'UploadComponent'
    // If the file is named differently, update the import path accordingly, e.g.:
    // loadComponent: () => import('./features/upload/upload.component.ts').then(c => c.UploadComponent)
  }
];