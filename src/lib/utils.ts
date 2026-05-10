import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes}m`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
}

export function formatHours(hours: number): string {
  if (hours === 0.5) return '30 min';
  if (hours < 1) return `${hours * 60} min`;
  if (hours === 1) return '1 hour';
  return `${hours} hours`;
}

export const STOP_TYPE_COLORS: Record<string, string> = {
  landmark: 'from-amber-500 to-orange-500',
  food: 'from-rose-500 to-pink-500',
  hidden_gem: 'from-violet-500 to-purple-500',
  museum: 'from-blue-500 to-indigo-500',
  park: 'from-emerald-500 to-green-500',
  cafe: 'from-amber-600 to-yellow-500',
  viewpoint: 'from-sky-500 to-blue-400',
  market: 'from-orange-500 to-red-400',
  bar: 'from-purple-600 to-violet-400',
};

export const TRAVEL_MODE_ICONS: Record<string, string> = {
  walking: '🚶',
  bike: '🚲',
  transit: '🚇',
  car: '🚗',
};

export const BUDGET_LABELS: Record<string, string> = {
  free: 'Free only',
  budget: 'Budget-friendly',
  moderate: 'Mid-range',
  splurge: 'Treat yourself',
};
