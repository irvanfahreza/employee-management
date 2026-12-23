import { Routes } from '@angular/router';
import { authGuard, guestGuard } from './core/guards/auth-guard';

export const routes: Routes = [
  {
    path: 'login',
    canActivate: [guestGuard],
    loadComponent: () => import('./pages/login/login').then((m) => m.Login),
  },
  {
    path: '',
    canActivate: [authGuard],
    loadComponent: () => import('./layout/main-layout/main-layout').then((m) => m.MainLayout),
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      {
        path: 'dashboard',
        loadComponent: () => import('./pages/dashboard/dashboard').then((m) => m.Dashboard),
      },
      {
        path: 'employees',
        loadComponent: () =>
          import('./pages/employee-list/employee-list').then((m) => m.EmployeeList),
      },
      {
        path: 'employees/add',
        loadComponent: () =>
          import('./pages/employee-add/employee-add').then((m) => m.EmployeeAdd),
      },
      {
        path: 'employees/detail/:username',
        loadComponent: () =>
          import('./pages/employee-detail/employee-detail').then((m) => m.EmployeeDetail),
      },
    ],
  },
  { path: '**', redirectTo: '' },
];