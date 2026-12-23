import { computed, Injectable, signal } from '@angular/core';

const SESSION_KEY = 'employee-app.username';
const DUMMY_ACCOUNT = { username: 'admin', password: 'admin123' };

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly currentUsername = signal(sessionStorage.getItem(SESSION_KEY));

  readonly username = this.currentUsername.asReadonly();
  readonly isLoggedIn = computed(() => this.currentUsername() !== null);

  login(username: string, password: string): boolean {
    const isValid =
      username === DUMMY_ACCOUNT.username && password === DUMMY_ACCOUNT.password;

    if (isValid) {
      sessionStorage.setItem(SESSION_KEY, username);
      this.currentUsername.set(username);
    }
    return isValid;
  }

  logout(): void {
    sessionStorage.removeItem(SESSION_KEY);
    this.currentUsername.set(null);
  }
}