import { Injectable } from '@angular/core';
import { Observable, of, delay, tap } from 'rxjs';
import { AuthResponse } from './auth.models';

@Injectable({ providedIn: 'root' })
export class AuthService {

  login(email: string, password: string): Observable<AuthResponse> {
    console.log('--- AuthService Login Attempt ---', { email, password });

    return of({
      user: { id: '1', name: 'George', email, role: 'admin' as const },
      token: 'fake-jwt-123'
    }).pipe(
      delay(500),
      tap(res => console.log('--- AuthService Success ---', res))
    );
  }
  logout(): void {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user_profile');
    window.location.href = '/login';
  }

  get isLoggedIn(): boolean {
    return !!localStorage.getItem('auth_token');
  }
}