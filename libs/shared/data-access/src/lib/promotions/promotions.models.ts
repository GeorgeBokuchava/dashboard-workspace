export type PromotionStatus = 'draft' | 'active' | 'scheduled' | 'expired';
export type PromotionPriority = 'low' | 'medium' | 'high';

export interface Promotion {
  id: string;
  title: string;
  description: string;
  status: PromotionStatus;
  startDate: string;
  endDate: string;
  targetSegment: string;
  priority: PromotionPriority;
  createdBy: string;
}

export interface PromotionsState {
  promotions: Promotion[];
  isLoading: boolean;
  error: string | null;
  searchTerm: string;
  statusFilters: PromotionStatus[];
  selectedPromotionId: string | null;
}