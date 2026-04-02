export interface UserSegment {
  id: string;
  name: string;
  description: string;
  userCount: number;
  criteria: string;
}

export interface SegmentUser {
  id: string;
  name: string;
  email: string;
  lastActive: string;
}