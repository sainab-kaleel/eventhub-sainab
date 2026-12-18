import type { ReactNode } from 'react';

export type BadgeVariant =
  | 'tech'
  | 'music'
  | 'workshop'
  | 'business'
  | 'food'
  | 'urgent'
  | 'soldout'
  | 'free';

interface BadgeProps {
  variant: BadgeVariant;
  children: ReactNode;
}

const styles: Record<BadgeVariant, string> = {
  tech: 'bg-primary-100 text-primary-700',
  music: 'bg-indigo-100 text-indigo-700',
  workshop: 'bg-yellow-100 text-yellow-800',
  business: 'bg-slate-100 text-slate-700',
  food: 'bg-pink-100 text-pink-700',
  urgent: 'bg-warning-100 text-accent-600',
  soldout: 'bg-ink-900 text-white',
  free: 'bg-green-100 text-success-700',
};

export function Badge({ variant, children }: BadgeProps) {
  return (
    <span
      className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${styles[variant]}`}
    >
      {children}
    </span>
  );
}