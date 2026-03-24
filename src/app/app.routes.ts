import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'query', pathMatch: 'full' },
  { path: 'query', loadComponent: () => import('./components/search/search.component').then(m => m.SearchComponent) },
  { path: 'documents', loadComponent: () => import('./components/documents/documents.component').then(m => m.DocumentsComponent) },
  { path: 'stats', loadComponent: () => import('./components/stats/stats.component').then(m => m.StatsComponent) },
];
