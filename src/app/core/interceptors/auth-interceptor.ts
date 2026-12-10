import {
  HttpErrorResponse,
  HttpEvent,
  HttpHandlerFn,
  HttpInterceptorFn,
  HttpRequest,
} from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import {
  Observable,
  catchError,
  finalize,
  map,
  shareReplay,
  switchMap,
  throwError,
} from 'rxjs';
import { AUTH_CONSTANTS } from '@modules/auth/constants/auth.constants';
import { AuthService } from '@modules/auth/services/auth.service';

let refreshTokenRequest$: Observable<string> | null = null;

const shouldSkipAuth = (url: string): boolean =>
  !url.startsWith(AUTH_CONSTANTS.API.PREFIX) ||
  url.startsWith(AUTH_CONSTANTS.API.BASE_URL);

const withBearerToken = (
  req: HttpRequest<unknown>,
  token: string,
): HttpRequest<unknown> =>
  req.clone({
    setHeaders: {
      Authorization: `Bearer ${token}`,
    },
  });

const shouldAttemptRefresh = (
  error: unknown,
  authService: AuthService,
): boolean =>
  error instanceof HttpErrorResponse &&
  error.status === 401 &&
  Boolean(authService.getRefreshToken());

const getRefreshedToken = (
  authService: AuthService,
  router: Router,
): Observable<string> => {
  if (!refreshTokenRequest$) {
    refreshTokenRequest$ = authService.refresh().pipe(
      map((response) => response.accessToken),
      catchError((refreshError) => {
        authService.clearSession();
        void router.navigateByUrl(AUTH_CONSTANTS.ROUTES.LOGIN);
        return throwError(() => refreshError);
      }),
      finalize(() => {
        refreshTokenRequest$ = null;
      }),
      shareReplay(1),
    );
  }

  return refreshTokenRequest$;
};

const handleUnauthorizedError = (
  req: HttpRequest<unknown>,
  next: HttpHandlerFn,
  authService: AuthService,
  router: Router,
): Observable<HttpEvent<unknown>> =>
  getRefreshedToken(authService, router).pipe(
    switchMap((token) => next(withBearerToken(req, token))),
  );

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (shouldSkipAuth(req.url)) {
    return next(req);
  }

  const accessToken = authService.getAccessToken();
  const authReq = accessToken ? withBearerToken(req, accessToken) : req;

  return next(authReq).pipe(
    catchError((error: unknown) => {
      if (!shouldAttemptRefresh(error, authService)) {
        return throwError(() => error);
      }

      return handleUnauthorizedError(req, next, authService, router);
    }),
  );
};
