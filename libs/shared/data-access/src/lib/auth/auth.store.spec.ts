import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { AuthStore } from './auth.store';
import { AuthService } from './auth.service';

describe('AuthStore', () => {
    let mockAuthService: jest.Mocked<AuthService>;
    let mockRouter: jest.Mocked<Router>;

    beforeEach(() => {
        mockAuthService = {
            login: jest.fn(),
        } as unknown as jest.Mocked<AuthService>;

        mockRouter = {
            navigate: jest.fn(),
        } as unknown as jest.Mocked<Router>;

        localStorage.clear();

        TestBed.configureTestingModule({
            providers: [
                AuthStore,
                { provide: AuthService, useValue: mockAuthService },
                { provide: Router, useValue: mockRouter },
            ],
        });
    });

    it('should update state and save token on successful login', () => {
        const store = TestBed.inject(AuthStore);
        const mockResponse = { user: { id: '1', name: 'George', role: 'admin' }, token: 'fake-jwt-token' };
        mockAuthService.login.mockReturnValue(of(mockResponse));

        store.login({ email: 'test@test.com', password: 'password' });

        expect(store.token()).toBe('fake-jwt-token');
        expect(store.isAuthenticated()).toBe(true);
        expect(localStorage.getItem('auth_token')).toBe('fake-jwt-token');
        expect(mockRouter.navigate).toHaveBeenCalledWith(['/analytics']);
    });

    it('should set error state and not save token on failed login', () => {
        const store = TestBed.inject(AuthStore);
        mockAuthService.login.mockReturnValue(throwError(() => new Error('Unauthorized')));

        store.login({ email: 'wrong@test.com', password: 'wrong' });

        expect(store.token()).toBeNull();
        expect(store.isAuthenticated()).toBe(false);
        expect(store.error()).toBe('Invalid email or password');
        expect(localStorage.getItem('auth_token')).toBeNull();
    });
});