import { Routes } from '@angular/router';

import { Home } from './pages/home/home.component';

export const routes: Routes = [
  {
    path: '',
    component: Home,
    title: 'BYGS — Conseil en recrutement Génie Électrique & BTP',
  },
  {
    path: 'entreprises',
    loadComponent: () =>
      import('./pages/entreprises/entreprises.component').then((m) => m.Entreprises),
    title: 'Entreprises — Recrutez par approche directe | BYGS',
  },
  {
    path: 'professionnels',
    loadComponent: () =>
      import('./pages/professionnels/professionnels.component').then((m) => m.Professionnels),
    title: 'Professionnels — Votre prochaine opportunité | BYGS',
  },
  { path: '**', redirectTo: '' },
];
