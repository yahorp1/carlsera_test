export type UserLevel = 'public' | 'registered' | 'authorized';

export interface User {
  id: string;
  level: UserLevel;
  name: string;
  email?: string;
  consultationStatus: 'none' | 'scheduled' | 'completed';
  profileCompletion: number; // 0-100
}

export const mockUsers: Record<UserLevel | 'guest', Partial<User>> = {
  public: { level: 'public', name: 'Guest', consultationStatus: 'none', profileCompletion: 25 },
  registered: { level: 'registered', name: 'John Doe', consultationStatus: 'scheduled', profileCompletion: 60 },
  authorized: { level: 'authorized', name: 'Carl Sera', consultationStatus: 'completed', profileCompletion: 95 },
  guest: { level: 'public', name: 'Guest' },
};
