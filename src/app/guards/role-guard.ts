import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../auth/auth.service';

export function homeFor(role?: string): string {
  switch (role) {
    case 'ADMIN':
    case 'OWNER':
      return '/dashboard';
    case 'ENGINEER':
      return '/farms';
    default:
      return '/tasks';
  }
}


export const roleGuard: CanActivateFn = (route) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  if (!auth.isLoggedIn()) {
    return router.createUrlTree(['/login']);
  }

  const allowed = route.data['roles'] as string[] | undefined;
  const role = auth.getCurrentUser()?.role as string | undefined;

  if (!allowed || (role && allowed.includes(role))) {
    return true;
  }
  return router.createUrlTree([homeFor(role)]);
};
