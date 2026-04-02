import { Injectable } from '@angular/core';
import { delay, Observable, of } from 'rxjs';
import { Promotion } from './promotions.models';

const MOCK_PROMOTIONS: Promotion[] = [
  { id: '1', title: 'Summer Sale', description: 'Up to 50% off', status: 'active', startDate: '2026-06-01', endDate: '2026-08-31', targetSegment: 'High Value', priority: 'high', createdBy: 'admin' },
  { id: '2', title: 'Welcome Bonus', description: 'Free credits for new users', status: 'active', startDate: '2026-01-01', endDate: '2026-12-31', targetSegment: 'New Users', priority: 'medium', createdBy: 'editor' },
  { id: '3', title: 'Black Friday Draft', description: 'Prepare for November', status: 'draft', startDate: '2026-11-20', endDate: '2026-11-30', targetSegment: 'All', priority: 'high', createdBy: 'admin' },
  { id: '4', title: 'Expired Campaign', description: 'Old winter promo', status: 'expired', startDate: '2025-12-01', endDate: '2025-12-31', targetSegment: 'Inactive 30d', priority: 'low', createdBy: 'editor' },
];

@Injectable({ providedIn: 'root' })
export class PromotionsService {
  getPromotions(): Observable<Promotion[]> {
    return of(MOCK_PROMOTIONS).pipe(delay(500));
  }

  updatePromotion(id: string, updates: Partial<Promotion>): Observable<Promotion> {
    const target = MOCK_PROMOTIONS.find(p => p.id === id);
    if (!target) throw new Error('Promotion not found');

    const updated = { ...target, ...updates };
    return of(updated).pipe(delay(500));
  }
}