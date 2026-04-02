import { Route } from '@angular/router';
import { authGuard } from '../../../../libs/shared/data-access/src/lib/auth/auth.guard';
import { roleGuard } from '../../../../libs/shared/data-access/src/lib/auth/role.guard';
import { segmentsResolver } from '../../../../libs/shared/data-access/src/lib/segments/segments.resolver';
import { LoginComponent } from './login/login.component';

export const appRoutes: Route[] = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: 'login',
    component: LoginComponent,
  },
  {
    path: 'promotions',
    loadComponent: () => import('./promotions/promotions.component').then(m => m.PromotionsComponent),
    canActivate: [authGuard],
  },
  {
    path: 'banners',
    loadComponent: () => import('./banners/banners.component').then(m => m.BannersComponent),
    canActivate: [authGuard]
  },
  {
    path: 'analytics',
    canActivate: [authGuard],
    loadComponent: () => import('./analytics/analytics-widget.component').then(m => m.AnalyticsWidgetComponent),
  },
  {
    path: 'segments',
    canActivate: [authGuard, roleGuard],
    data: {
      roles: ['admin']
    },
    resolve: {
      segmentsData: segmentsResolver
    },
    loadComponent: () => import('./segments/segments.component').then(m => m.SegmentsComponent),
  },
  {
    path: '**',
    redirectTo: 'login',
  }
];