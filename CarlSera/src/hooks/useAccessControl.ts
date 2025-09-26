"use client";
import type { UserLevel } from '@/types/user';

const order: Record<UserLevel, number> = { public: 0, registered: 1, authorized: 2 };

export const useAccessControl = (current: UserLevel, required: UserLevel) => {
  const hasAccess = order[current] >= order[required];
  const redirectPath = hasAccess ? null : '/contact';
  const showGate = !hasAccess;
  return { hasAccess, redirectPath, showGate };
};
