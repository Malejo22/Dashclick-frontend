import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { of, delay, map, Observable } from 'rxjs';

interface AuthUser {
  username: string;
  role: 'admin' | 'user';
  permissions: string[];
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private platformId = inject(PLATFORM_ID);
  private readonly TOKEN_KEY = 'token';
  private readonly USER_KEY = 'user';

  private isBrowser(): boolean {
    return isPlatformBrowser(this.platformId);
  }

login(username: string, password: string): Observable<boolean> {
  return of({ username, password }).pipe(
    delay(1000),
    map(data => {

    if (username === 'admin' && password === '1234') {

      const user: AuthUser = {
        username,
        role: 'admin',
        permissions: [
          'view_dashboard',
          'view_admin_panel',
          'edit_users',
          'view_reports'
        ]
      };

      localStorage.setItem(this.TOKEN_KEY, 'fake-token');
      localStorage.setItem(this.USER_KEY, JSON.stringify(user));

      return true;
    }

    if (username === 'user' && password === '1234') {

      const user: AuthUser = {
        username,
        role: 'user',
        permissions: [
          'view_dashboard'
        ]
      };

      localStorage.setItem(this.TOKEN_KEY, 'fake-token');
      localStorage.setItem(this.USER_KEY, JSON.stringify(user));

      return true;
    }

    return false;
    })
  );
  }

  logout(): void {
    if (!this.isBrowser()) return;

    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USER_KEY);
  }

  isAuthenticated(): boolean {
    if (!this.isBrowser()) return false;
    return !!localStorage.getItem(this.TOKEN_KEY);
  }

  getUser() {
    if (!this.isAuthenticated()) return null;

    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }
    getRole(): 'admin' | 'user' | null {
    return this.getUser()?.role ?? null;
  }
  
  hasPermission(permission: string): boolean {

  const user = this.getUser();
  if (!user) return false;

  return user.permissions.includes(permission);
}
}