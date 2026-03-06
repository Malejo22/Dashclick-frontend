import { inject } from '@angular/core';
import { CanActivateFn, ActivatedRouteSnapshot, Router } from '@angular/router';
import { AuthService } from './auth';

export const permissionGuard: CanActivateFn = (route: ActivatedRouteSnapshot) => {

  const auth = inject(AuthService);
  const router = inject(Router);

  const expectedPermission = route.data?.['permission'];

  if (auth.isAuthenticated() && auth.hasPermission(expectedPermission)) {
    return true;
  }

  return router.parseUrl('/');
};