import { Routes } from '@angular/router';
import { HomeComponent } from './features/home/ui/home.component';
import { PrivacyComponent } from './features/privacy/ui/privacy.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Паша и Саша — бытовки и хозблоки' },
  {
    path: 'privacy',
    component: PrivacyComponent,
    title: 'Политика конфиденциальности — Паша и Саша',
  },
  { path: '**', redirectTo: '' },
];
