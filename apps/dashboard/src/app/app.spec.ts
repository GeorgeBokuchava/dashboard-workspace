import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app'
import { AuthStore } from '@dashboard/shared/data-access';
import { provideRouter } from '@angular/router';
import { signal } from '@angular/core';

describe('AppComponent', () => {
  beforeEach(async () => {

    const mockAuthStore = {
      isAuthenticated: signal(false),
      user: signal(null),
      logout: jest.fn()
    };

    await TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [
        provideRouter([]),
        { provide: AuthStore, useValue: mockAuthStore }
      ]
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });
});