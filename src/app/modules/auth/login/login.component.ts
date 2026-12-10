import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { AUTH_CONSTANTS } from '@modules/auth/constants/auth.constants';
import { AuthService } from '@modules/auth/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  readonly isLoading = signal(false);
  readonly errorMessage = signal<string | null>(null);

  readonly form = this.fb.nonNullable.group({
    username: [
      '',
      [
        Validators.required,
        Validators.maxLength(AUTH_CONSTANTS.VALIDATION.USERNAME_MAX_LENGTH),
      ],
    ],
    password: [
      '',
      [
        Validators.required,
        Validators.maxLength(AUTH_CONSTANTS.VALIDATION.PASSWORD_MAX_LENGTH),
      ],
    ],
    rememberMe: [false],
  });

  onSubmit(): void {
    if (this.form.invalid || this.isLoading()) {
      this.form.markAllAsTouched();
      return;
    }

    this.isLoading.set(true);
    this.errorMessage.set(null);

    const { username, password, rememberMe } = this.form.getRawValue();

    this.authService
      .login({ username: username.trim(), password }, rememberMe)
      .pipe(finalize(() => this.isLoading.set(false)))
      .subscribe({
        next: () => {
          void this.router.navigateByUrl(AUTH_CONSTANTS.ROUTES.HOME);
        },
        error: (error: unknown) => {
          this.errorMessage.set(this.resolveErrorMessage(error));
        },
      });
  }

  private resolveErrorMessage(error: unknown): string {
    if (error instanceof HttpErrorResponse && error.status === 401) {
      return AUTH_CONSTANTS.MESSAGES.INVALID_CREDENTIALS;
    }

    return AUTH_CONSTANTS.MESSAGES.GENERIC_ERROR;
  }
}
