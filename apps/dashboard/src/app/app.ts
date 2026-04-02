import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MainLayoutComponent } from '@dashboard-workspace/ui';
import { AuthStore } from '@dashboard/shared/data-access';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, MainLayoutComponent],
  template: `
    @if (authStore.isAuthenticated()) {
      <lib-main-layout 
        [userName]="authStore.user()?.name || 'User'" 
        [userRole]="authStore.user()?.role || 'editor'"
        (onLogout)="authStore.logout()">
        <router-outlet />
      </lib-main-layout>
    } @else {
      <router-outlet />
    }
  `
})
export class AppComponent {
  readonly authStore = inject(AuthStore);
}