import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { map, catchError, of } from 'rxjs';
import { AuthService } from '../services/auth.service';

export const adminGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (!authService.isAuthenticated()) {
    console.warn('[adminGuard] Not authenticated — redirecting to /login');
    router.navigate(['/login'], { queryParams: { returnUrl: state.url } });
    return false;
  }

  const existingUser = authService.getCurrentUser();

  if (existingUser) {
    const role = existingUser.role?.toLowerCase();

    if (role === 'admin') {
      return true;
    }

    console.warn(`[adminGuard] User role is "${existingUser.role}", not admin — redirecting to /forbidden`);
    router.navigate(['/forbidden']);
    return false;
  }

  return authService.fetchCurrentUser().pipe(
    map((user) => {
      const role = user.role?.toLowerCase();

      if (role === 'admin') {
        return true;
      }

      console.warn(`[adminGuard] User role is "${user.role}", not admin — redirecting to /forbidden`);
      router.navigate(['/forbidden']);
      return false;
    }),
    catchError(() => {
      console.warn('[adminGuard] Failed to fetch user — redirecting to /login');
      router.navigate(['/login'], { queryParams: { returnUrl: state.url } });
      return of(false);
    })
  );
};