import { Injectable } from '@angular/core';
import { delay, Observable, of } from 'rxjs';
import { SegmentUser, UserSegment } from './segments.models';

const MOCK_SEGMENTS: UserSegment[] = [
  { id: '1', name: 'High Value', description: 'Users with > $500 lifetime spend', userCount: 1250, criteria: 'spend > 500' },
  { id: '2', name: 'New Users', description: 'Registered in the last 7 days', userCount: 340, criteria: 'registered <= 7 days' },
  { id: '3', name: 'Inactive 30d', description: 'No login for 30 consecutive days', userCount: 890, criteria: 'last active > 30 days' },
  { id: '4', name: 'Cart Abandoners', description: 'Users who left items in cart', userCount: 420, criteria: 'cart items > 0 AND checkout == false' }
];

const MOCK_USERS: Record<string, SegmentUser[]> = {
  '1': [
    { id: 'u1', name: 'Alice Smith', email: 'alice@example.com', lastActive: '2026-03-29' },
    { id: 'u2', name: 'Bob Johnson', email: 'bob@example.com', lastActive: '2026-03-28' },
  ],
  '2': [
    { id: 'u3', name: 'Charlie Brown', email: 'charlie@example.com', lastActive: '2026-03-29' },
  ]
};

@Injectable({ providedIn: 'root' })
export class SegmentsService {
  getSegments(): Observable<UserSegment[]> {
    return of(MOCK_SEGMENTS).pipe(delay(500));
  }

  getUsersForSegment(segmentId: string): Observable<SegmentUser[]> {
    return of(MOCK_USERS[segmentId] || []).pipe(delay(300));
  }
}