import { Routes } from '@angular/router';
import { Layout } from './layout/layout/layout';
import { Dashboard } from './features/dashboard/dashboard';
import { Login } from './auth/login/login';
import { authGuard } from './auth/auth-guard';
import { roleGuard } from './auth/role-guard';
import { permissionGuard } from './auth/permission-guard';

export const routes: Routes = [

  {
    path: 'login',
    component: Login
  },

  {
    path: '',
    component: Layout,
    canActivate: [authGuard],
    children: [
      { path: '', component: Dashboard }
    ]
  },
  
{
  path: 'admin',
  canActivate: [authGuard, permissionGuard],
  data: { permission: 'view_admin_panel' },
  loadComponent: () =>
    import('./admin/admin').then(m => m.Admin)
}


];