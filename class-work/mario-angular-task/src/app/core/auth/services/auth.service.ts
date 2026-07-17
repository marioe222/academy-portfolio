import { Injectable } from '@angular/core';
import { CookieService } from 'ngx-cookie-service';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

import { BehaviorSubject, Observable, map, tap } from 'rxjs';

import { IUser } from '../models/user.model';
import { LoginResponse } from '../interfaces/login-response.interface';
import { Endpoints } from '../../../endpoints';


@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly tokenKey = 'token';
  private readonly userKey = 'currentUser';

  currentUser?: IUser;

  private loggedIn!: BehaviorSubject<boolean>;

  isLoggedIn$!: Observable<boolean>;

  constructor(
    private http: HttpClient,
    private router: Router,
    private cookieService: CookieService
  ) {

    // Restore user from cookie on app boot (survives page refresh)
    this.currentUser = this.getStoredUser();

    this.loggedIn =
      new BehaviorSubject<boolean>(
        this.isAuthenticated()
      );

    this.isLoggedIn$ =
      this.loggedIn.asObservable();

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

    this.loggedIn.next(true);
  }

  private setStoredUser(user: IUser): void {
    this.cookieService.set(
      this.userKey,
      JSON.stringify(user),
      {
        expires: 7,
        path: '/'
      }
    );
  }

  private getStoredUser(): IUser | undefined {
    const raw = this.cookieService.get(this.userKey);

    if (!raw) {
      return undefined;
    }

    try {
      return JSON.parse(raw) as IUser;
    } catch {
      return undefined;
    }
  }

  removeToken(): void {
    this.cookieService.delete(this.tokenKey);
    this.cookieService.delete(this.userKey);

    this.loggedIn.next(false);
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  authentication(
    email: string,
    password: string
  ): Observable<string> {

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
          this.currentUser = response.user;

          this.setToken(response.token);
          this.setStoredUser(response.user);
        }),

        map((response) => response.token)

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
    this.currentUser = undefined;

    this.removeToken();

    this.router.navigate(['/login']);
  }

  getCurrentUser(): IUser | undefined {
    return this.currentUser;
  }

}