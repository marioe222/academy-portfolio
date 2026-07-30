import { Injectable, signal } from '@angular/core';
import { CookieService } from 'ngx-cookie-service';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

import { Observable, tap, switchMap, catchError, throwError } from 'rxjs';

import { IUser } from '../models/user.model';
import { LoginResponse } from '../interfaces/login-response.interface';
import { Endpoints } from '../../../endpoints';


@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly tokenKey = 'token';

  currentUser = signal<IUser | undefined>(undefined);
  isLoggedIn = signal<boolean>(false);

  constructor(
    private http: HttpClient,
    private router: Router,
    private cookieService: CookieService
  ) {

    this.isLoggedIn.set(this.isAuthenticated());

    if (this.isAuthenticated()) {
      Promise.resolve().then(() => {
        this.fetchCurrentUser().subscribe();
      });
    }

  }

  getToken(): string {
    return this.cookieService.get(this.tokenKey);
  }

  setToken(token: string): void {
    this.cookieService.set(
      this.tokenKey,
      token,
      {
        expires: 7,
        path: '/'
      }
    );

    this.isLoggedIn.set(true);
  }

  removeToken(): void {
    this.cookieService.delete(this.tokenKey);

    this.isLoggedIn.set(false);
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  authentication(
    email: string,
    password: string
  ): Observable<IUser> {

    return this.http
      .post<LoginResponse>(
        `${Endpoints.baseUrl}${Endpoints.login}`,
        {
          email,
          password
        }
      )
      .pipe(

        tap((response) => {
          this.setToken(response.token);
        }),

        switchMap(() => this.fetchCurrentUser())

      );

  }

  fetchCurrentUser(): Observable<IUser> {
    return this.http
      .get<IUser>(`${Endpoints.baseUrl}${Endpoints.user}`)
      .pipe(
        tap((user) => {
          this.currentUser.set(user);
        }),
        catchError((error) => {
          this.removeToken();
          this.currentUser.set(undefined);
          return throwError(() => error);
        })
      );
  }

  register(data: any): Observable<any> {
    return this.http
      .post<any>(
        `${Endpoints.baseUrl}${Endpoints.register}`,
        data
      );
  }

  logout(): void {
    this.currentUser.set(undefined);

    this.removeToken();

    this.router.navigate(['/login']);
  }

  getCurrentUser(): IUser | undefined {
    return this.currentUser();
  }

}