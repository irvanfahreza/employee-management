import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth-service';
import { FormField } from '../../shared/components/form-field/form-field';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, FormField],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly formBuilder = inject(NonNullableFormBuilder);

  protected readonly isLoginFailed = signal(false);

  protected readonly form = this.formBuilder.group({
    username: ['', Validators.required],
    password: ['', Validators.required],
  });

  protected errorMessage(field: 'username' | 'password'): string {
    const control = this.form.controls[field];
    return control.touched && control.invalid ? 'Field ini wajib diisi.' : '';
  }

  protected submit(): void {
    this.isLoginFailed.set(false);

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { username, password } = this.form.getRawValue();
    if (this.authService.login(username, password)) {
      this.router.navigate(['/dashboard']);
    } else {
      this.isLoginFailed.set(true);
    }
  }
}