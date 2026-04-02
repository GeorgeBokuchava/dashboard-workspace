import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthStore } from './auth.store';

export const roleGuard: CanActivateFn = (route) => {
  const store = inject(AuthStore);
  const router = inject(Router);


  const allowedRoles = route.data['roles'] as Array<string> | undefined;
  const userRole = store.user()?.role;

  if (userRole && allowedRoles?.includes(userRole)) {
    return true;
  }

  return router.createUrlTree(['/promotions']);
};