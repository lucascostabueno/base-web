import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, catchError, finalize, map, of, tap } from 'rxjs';
import { AUTH_CONSTANTS } from '@modules/auth/constants/auth.constants';
import { LoginRequest } from '@modules/auth/models/login.request';
import { LoginResponse } from '@modules/auth/models/login.response';
import { LogoutRequest } from '@modules/auth/models/logout.request';
import { RefreshTokenRequest } from '@modules/auth/models/refresh-token.request';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);

  private readonly accessTokenSignal = signal<string | null>(null);
  private readonly expiresAtSignal = signal<number>(0);

  readonly isAuthenticated = computed(
    () => Boolean(this.accessTokenSignal()) && !this.isAccessTokenExpired(),
  );

  constructor() {
    this.listenToCrossTabLogout();
  }

  initializeSession(): Observable<void> {
    if (!this.getRefreshToken()) {
      return of(void 0);
    }

    return this.refresh().pipe(
      map(() => void 0),
      catchError(() => {
        this.clearSession();
        return of(void 0);
      }),
    );
  }

  login(request: LoginRequest, rememberMe = false): Observable<LoginResponse> {
    return this.http
      .post<LoginResponse>(AUTH_CONSTANTS.API.LOGIN, request)
      .pipe(tap((response) => this.saveSession(response, rememberMe)));
  }

  refresh(): Observable<LoginResponse> {
    const refreshToken = this.getRefreshToken();
    const payload: RefreshTokenRequest = { refreshToken: refreshToken ?? '' };
    const rememberMe = this.isPersistentSession();

    return this.http
      .post<LoginResponse>(AUTH_CONSTANTS.API.REFRESH, payload)
      .pipe(tap((response) => this.saveSession(response, rememberMe)));
  }

  logout(): Observable<void> {
    const refreshToken = this.getRefreshToken();
    const request$: Observable<void> = refreshToken
      ? this.http.post<void>(AUTH_CONSTANTS.API.LOGOUT, {
          refreshToken,
        } satisfies LogoutRequest)
      : of(void 0);

    return request$.pipe(
      catchError(() => of(void 0)),
      finalize(() => {
        this.clearSession();
        void this.router.navigateByUrl(AUTH_CONSTANTS.ROUTES.LOGIN);
      }),
    );
  }

  getAccessToken(): string | null {
    return this.isAccessTokenExpired() ? null : this.accessTokenSignal();
  }

  getRefreshToken(): string | null {
    return (
      localStorage.getItem(AUTH_CONSTANTS.STORAGE_KEYS.REFRESH_TOKEN) ??
      sessionStorage.getItem(AUTH_CONSTANTS.STORAGE_KEYS.REFRESH_TOKEN)
    );
  }

  clearSession(): void {
    localStorage.removeItem(AUTH_CONSTANTS.STORAGE_KEYS.REFRESH_TOKEN);
    sessionStorage.removeItem(AUTH_CONSTANTS.STORAGE_KEYS.REFRESH_TOKEN);
    this.accessTokenSignal.set(null);
    this.expiresAtSignal.set(0);
  }

  private saveSession(response: LoginResponse, rememberMe: boolean): void {
    this.clearSession();

    const storage = rememberMe ? localStorage : sessionStorage;
    storage.setItem(
      AUTH_CONSTANTS.STORAGE_KEYS.REFRESH_TOKEN,
      response.refreshToken,
    );

    this.accessTokenSignal.set(response.accessToken);
    this.expiresAtSignal.set(Date.now() + response.expiresIn * 1000);
  }

  private isAccessTokenExpired(): boolean {
    const expiresAt = this.expiresAtSignal();
    return (
      expiresAt === 0 ||
      Date.now() >= expiresAt - AUTH_CONSTANTS.TOKEN_EXPIRY_BUFFER_MS
    );
  }

  private isPersistentSession(): boolean {
    return Boolean(
      localStorage.getItem(AUTH_CONSTANTS.STORAGE_KEYS.REFRESH_TOKEN),
    );
  }

  private listenToCrossTabLogout(): void {
    window.addEventListener('storage', (event) => {
      if (
        event.key === AUTH_CONSTANTS.STORAGE_KEYS.REFRESH_TOKEN &&
        event.newValue === null
      ) {
        this.accessTokenSignal.set(null);
        this.expiresAtSignal.set(0);
        void this.router.navigateByUrl(AUTH_CONSTANTS.ROUTES.LOGIN);
      }
    });
  }
}
