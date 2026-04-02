export interface Banner {
  id: string;
  title: string;
  imageUrl: string;
  targetUrl: string;
  displayOrder: number;
  isActive: boolean;
}

export interface BannersState {
  banners: Banner[];
  isLoading: boolean;
  isPublishing: boolean;
  error: string | null;
  publishSuccessMessage: string | null;
}