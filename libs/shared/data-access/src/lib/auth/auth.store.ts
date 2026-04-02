import { inject, computed } from '@angular/core';
import { Router } from '@angular/router';
import { signalStore, withMethods, withState, patchState, withComputed } from '@ngrx/signals';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { pipe, switchMap, tap, catchError, of } from 'rxjs';
import { AuthService } from './auth.service';
import { AuthState, LoginCredentials } from './auth.models';


const initialState: AuthState = {
  user: JSON.parse(localStorage.getItem('user_profile') || 'null'),
  token: localStorage.getItem('auth_token'),
  isLoading: false,
  error: null,
};

export const AuthStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),

  withComputed((store) => ({
    isAuthenticated: computed(() => !!store.token()),
  })),

  withMethods((store, authService = inject(AuthService), router = inject(Router)) => ({
    login: rxMethod<LoginCredentials>(
      pipe(
        tap(() => patchState(store, { isLoading: true, error: null })),
        switchMap((credentials) =>
          authService.login(credentials.email, credentials.password).pipe(
            tap((res) => {
              patchState(store, {
                user: res.user,
                token: res.token,
                isLoading: false,
                error: null
              });

              localStorage.setItem('auth_token', res.token);
              localStorage.setItem('user_profile', JSON.stringify(res.user));

              router.navigate(['/analytics']);
            }),
            catchError((err) => {
              patchState(store, {
                isLoading: false,
                error: 'Invalid email or password'
              });
              return of(null);
            })
          )
        )
      )
    ),

    logout: () => {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('user_profile');
      patchState(store, {
        user: null,
        token: null,
        isLoading: false,
        error: null
      });
      router.navigate(['/login']);
    }
  }))
);