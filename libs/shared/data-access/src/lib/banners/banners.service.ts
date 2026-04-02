import { Injectable } from '@angular/core';
import { delay, Observable, of, throwError } from 'rxjs';
import { Banner } from './banners.models';

const MOCK_BANNERS: Banner[] = [
  { id: '1', title: 'Summer Sale', imageUrl: 'https://via.placeholder.com/400x100?text=Summer', targetUrl: '/sale', displayOrder: 0, isActive: true },
  { id: '2', title: 'New Collection', imageUrl: 'https://via.placeholder.com/400x100?text=Collection', targetUrl: '/new', displayOrder: 1, isActive: true },
  { id: '3', title: 'Free Shipping', imageUrl: 'https://via.placeholder.com/400x100?text=Shipping', targetUrl: '/shipping', displayOrder: 2, isActive: false },
];

@Injectable({ providedIn: 'root' })
export class BannersService {
  getBanners(): Observable<Banner[]> {
    return of(MOCK_BANNERS).pipe(delay(500));
  }

  publishOrder(banners: Banner[]): Observable<{ success: boolean }> {
    const shouldFail = Math.random() < 0.1;
    if (shouldFail) {
      return throwError(() => new Error('Failed to publish banner order. Please try again.')).pipe(delay(2000));
    }
    return of({ success: true }).pipe(delay(2000));
  }
}