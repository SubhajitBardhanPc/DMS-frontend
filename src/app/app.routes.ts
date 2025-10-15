import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: '/search', pathMatch: 'full' },
  { 
    path: 'search', 
    loadComponent: () => import('./features/document-search/document-search.component').then(c => c.DocumentSearchComponent)
  },
  { 
    path: 'upload', 
    loadComponent: () => import('./features/upload/upload.component').then(c => c.UploadComponent) // ✅ Fixed: complete component name
  }
];