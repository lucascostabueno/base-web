import { Routes } from '@angular/router';
import { authGuard } from '@core/guards/auth-guard';
import { guestGuard } from '@core/guards/guest-guard';
import { AdminLayoutComponent } from '@layouts/admin-layout/admin-layout.component';

export const routes: Routes = [
  {
    path: 'auth',
    canActivate: [guestGuard],
    loadChildren: () =>
      import('@modules/auth/auth.routes').then((m) => m.AUTH_ROUTES),
  },
  {
    path: '',
    component: AdminLayoutComponent,
    canActivate: [authGuard],
    children: [
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full',
      },
      {
        path: 'dashboard',
        loadChildren: () =>
          import('@modules/dashboard/dashboard.routes').then(
            (m) => m.DASHBOARD_ROUTES,
          ),
      },
      {
        path: 'cadastros',
        children: [
          {
            path: 'colaboradores',
            loadChildren: () =>
              import('@modules/registration/employee/employee.routes').then(
                (m) => m.EMPLOYEE_ROUTES,
              ),
          },
        ],
      },
      {
        path: 'configuracoes',
        children: [
          {
            path: 'perfis',
            loadChildren: () =>
              import('@modules/setting/profile/profile.routes').then(
                (m) => m.PROFILE_ROUTES,
              ),
          },
          {
            path: 'usuarios',
            loadChildren: () =>
              import('@modules/setting/user/user.routes').then(
                (m) => m.USER_ROUTES,
              ),
          },
          {
            path: 'empresas',
            loadChildren: () =>
              import('@modules/setting/company/company.routes').then(
                (m) => m.COMPANY_ROUTES,
              ),
          },
        ],
      },
    ],
  },
];
