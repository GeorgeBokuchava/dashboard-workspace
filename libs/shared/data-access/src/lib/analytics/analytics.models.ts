export interface PlatformMetrics {
  activeUsers: number;
  revenueToday: number;
  newRegistrations: number;
  activePromotions: number;
}


export type TrendDirection = 'up' | 'down' | 'none';
export type MetricsTrend = Record<keyof PlatformMetrics, TrendDirection>;