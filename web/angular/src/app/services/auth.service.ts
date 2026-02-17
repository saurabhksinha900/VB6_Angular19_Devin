import { Injectable, signal, computed } from '@angular/core';
import { User, Role, Permission, ROLE_PERMISSIONS } from '../models/user.model';
import { SEED_USERS } from '../data/seed-data';
import { STORAGE_KEYS, MAX_LOGIN_ATTEMPTS } from '../constants/constants';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private currentUserSignal = signal<User | null>(null);
  private loginAttempts = 0;

  readonly currentUser = this.currentUserSignal.asReadonly();
  readonly isLoggedIn = computed(() => this.currentUserSignal() !== null);

  constructor() {
    this.restoreSession();
  }

  private restoreSession(): void {
    const stored = localStorage.getItem(STORAGE_KEYS.AUTH_USER);
    if (stored) {
      try {
        this.currentUserSignal.set(JSON.parse(stored));
      } catch {
        localStorage.removeItem(STORAGE_KEYS.AUTH_USER);
      }
    }
  }

  login(username: string, password: string): { success: boolean; message: string } {
    if (this.loginAttempts >= MAX_LOGIN_ATTEMPTS) {
      return { success: false, message: 'Maximum login attempts exceeded. Please refresh the page.' };
    }

    this.loginAttempts++;

    const user = SEED_USERS.find(
      u => u.username === username && u.password === password
    );

    if (!user) {
      const remaining = MAX_LOGIN_ATTEMPTS - this.loginAttempts;
      return {
        success: false,
        message: remaining > 0
          ? `Invalid username or password. ${remaining} attempt(s) remaining.`
          : 'Maximum login attempts exceeded. Please refresh the page.'
      };
    }

    const sessionUser: User = { ...user };
    this.currentUserSignal.set(sessionUser);
    localStorage.setItem(STORAGE_KEYS.AUTH_USER, JSON.stringify(sessionUser));
    this.loginAttempts = 0;
    return { success: true, message: 'Login successful.' };
  }

  logout(): void {
    this.currentUserSignal.set(null);
    localStorage.removeItem(STORAGE_KEYS.AUTH_USER);
    this.loginAttempts = 0;
  }

  hasRole(...roles: Role[]): boolean {
    const user = this.currentUserSignal();
    return user !== null && roles.includes(user.role);
  }

  hasPermission(permission: Permission): boolean {
    const user = this.currentUserSignal();
    if (!user) return false;
    return ROLE_PERMISSIONS[user.role].includes(permission);
  }

  getLoginAttempts(): number {
    return this.loginAttempts;
  }
}
