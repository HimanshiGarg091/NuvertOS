import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: '/compounds', pathMatch: 'full' },
  { path: 'compounds', loadComponent: () => import('./components/compound-list/compound-list.component').then(m => m.CompoundListComponent) },
  { path: 'compounds/new', loadComponent: () => import('./components/compound-create/compound-create.component').then(m => m.CompoundCreateComponent) },
  { path: 'compounds/:id', loadComponent: () => import('./components/compound-detail/compound-detail.component').then(m => m.CompoundDetailComponent) },
  { path: 'edit/:id', loadComponent: () => import('./components/compound-edit/compound-edit.component').then(m => m.CompoundEditComponent) },
  { path: '**', redirectTo: '/compounds' }
];
