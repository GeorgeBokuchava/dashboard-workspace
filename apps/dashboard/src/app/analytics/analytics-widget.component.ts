import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { AnalyticsService, PlatformMetrics, MetricsTrend } from '@dashboard/shared/data-access';
import { scan } from 'rxjs';

@Component({
  selector: 'app-analytics-widget',
  standalone: true,
  imports: [
    CommonModule,
    MatIconModule
  ],
  templateUrl: './analytics-widget.component.html',
  styleUrl: './analytics-widget.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AnalyticsWidgetComponent {
  private readonly analyticsService = inject(AnalyticsService);

  readonly trends = signal<MetricsTrend>({
    activeUsers: 'none', revenueToday: 'none', newRegistrations: 'none', activePromotions: 'none'
  });

  readonly metrics = toSignal(
    this.analyticsService.getLiveMetrics().pipe(
      scan((acc, current) => {
        const newTrends: MetricsTrend = {
          activeUsers: current.activeUsers > acc.activeUsers ? 'up' : current.activeUsers < acc.activeUsers ? 'down' : 'none',
          revenueToday: current.revenueToday > acc.revenueToday ? 'up' : current.revenueToday < acc.revenueToday ? 'down' : 'none',
          newRegistrations: current.newRegistrations > acc.newRegistrations ? 'up' : current.newRegistrations < acc.newRegistrations ? 'down' : 'none',
          activePromotions: current.activePromotions > acc.activePromotions ? 'up' : current.activePromotions < acc.activePromotions ? 'down' : 'none',
        };

        this.trends.set(newTrends);
        setTimeout(() => this.resetTrends(), 1000);
        return current;
      }, { activeUsers: 0, revenueToday: 0, newRegistrations: 0, activePromotions: 0 } as PlatformMetrics)
    ),
    { initialValue: { activeUsers: 0, revenueToday: 0, newRegistrations: 0, activePromotions: 0 } }
  );

  private resetTrends() {
    this.trends.set({
      activeUsers: 'none', revenueToday: 'none', newRegistrations: 'none', activePromotions: 'none'
    });
  }
}