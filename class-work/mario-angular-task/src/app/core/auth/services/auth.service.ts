import { Injectable, inject, signal } from '@angular/core';
import { CookieService } from 'ngx-cookie-service';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

import { Observable, tap, switchMap, catchError, throwError } from 'rxjs';

import { IUser } from '../models/user.model';
import { LoginResponse } from '../interfaces/login-response.interface';
import { RegisterRequest } from '../interfaces/register-request.interface';
import { RegisterResponse } from '../interfaces/register-response.interface';
import { Endpoints } from '../../../endpoints';
import { CartService } from '../../../services/cart.service';
import { WishlistService } from '../../../services/wishlist.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly tokenKey = 'token';

  private http = inject(HttpClient);
  private router = inject(Router);
  private cookieService = inject(CookieService);
  private cartService = inject(CartService);
  private wishlistService = inject(WishlistService);

  currentUser = signal<IUser | undefined>(undefined);
  isLoggedIn = signal<boolean>(false);

  constructor() {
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
    this.cookieService.set(this.tokenKey, token, {
      expires: 7,
      path: '/'
    });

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

  register(data: RegisterRequest): Observable<RegisterResponse> {
    return this.http.post<RegisterResponse>(
      `${Endpoints.baseUrl}${Endpoints.register}`,
      data
    );
  }

  logout(): void {
    this.currentUser.set(undefined);

    this.removeToken();

    this.cartService.clearCart();
    this.wishlistService.clearWishlist();

    this.router.navigate(['/login']);
  }

  getCurrentUser(): IUser | undefined {
    return this.currentUser();
  }

}