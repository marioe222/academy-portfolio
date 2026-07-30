import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, retry, tap, map, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {

  const authService = inject(AuthService);
  const router = inject(Router);

  const token = authService.getToken();

  let request = req;

  if (token) {
    request = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
  }

  return next(request).pipe(

    retry(1),

    tap(response => {
      console.log('HTTP Success', response);
    }),

    map(response => response),

    catchError(error => {

      if (error.status === 401) {
        authService.logout();
        alert('Your session has expired. Please log in again.');
        router.navigate(['/login']);
      }

      if (error.status === 404) {
        router.navigate(['/not-found']);
      }

      return throwError(() => error);
    })

  );
};