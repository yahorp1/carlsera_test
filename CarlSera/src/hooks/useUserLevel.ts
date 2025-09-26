"use client";
import { useState } from 'react';
import type { UserLevel, User } from '@/types/user';

export const useUserLevel = (initial: UserLevel = 'public') => {
  const [user, setUser] = useState<User>({
    id: 'mock-user',
    level: initial,
    name: initial === 'authorized' ? 'Carl Sera' : initial === 'registered' ? 'John Doe' : 'Guest',
    email: '',
    consultationStatus: initial === 'authorized' ? 'completed' : initial === 'registered' ? 'scheduled' : 'none',
    profileCompletion: initial === 'authorized' ? 95 : initial === 'registered' ? 60 : 25,
  });

  const setLevel = (level: UserLevel) => setUser((u) => ({ ...u, level }));

  return { user, setLevel };
};
