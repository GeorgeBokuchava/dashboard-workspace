export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'editor';
}

export interface AuthState {
  user: UserProfile | null;
  token: string | null;
  isLoading: boolean;
  error: string | null;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthResponse {
  user: UserProfile;
  token: string;
}