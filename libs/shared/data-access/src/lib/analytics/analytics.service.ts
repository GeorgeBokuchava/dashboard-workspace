import { Injectable } from '@angular/core';
import { interval, map, Observable, startWith } from 'rxjs';
import { PlatformMetrics } from './analytics.models';

@Injectable({ providedIn: 'root' })
export class AnalyticsService {


  getLiveMetrics(): Observable<PlatformMetrics> {
    return interval(3000).pipe(
      startWith(0),
      map(() => ({
        activeUsers: Math.floor(Math.random() * 500) + 1000,
        revenueToday: Math.floor(Math.random() * 5000) + 20000,
        newRegistrations: Math.floor(Math.random() * 50) + 10,
        activePromotions: Math.floor(Math.random() * 5) + 20
      }))
    );
  }
}