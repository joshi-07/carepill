import { UrgencyLevel } from './types';

export function calculateDaysUntilExpiry(expiryDateStr: string): number {
  const now = new Date();
  const expiry = new Date(expiryDateStr);
  const diffTime = expiry.getTime() - now.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
}

export function getUrgencyLevel(daysRemaining: number): UrgencyLevel {
  if (daysRemaining <= 30) {
    return 'CRITICAL';
  } else if (daysRemaining <= 60) {
    return 'HIGH';
  } else if (daysRemaining <= 120) {
    return 'MODERATE';
  } else {
    return 'NORMAL';
  }
}

export function getUrgencyBadgeStyle(urgency: UrgencyLevel): {
  bg: string;
  text: string;
  border: string;
  label: string;
  dot: string;
} {
  switch (urgency) {
    case 'CRITICAL':
      return {
        bg: 'bg-red-50 text-red-700 border-red-200',
        text: 'text-red-700',
        border: 'border-red-500',
        label: 'Expires in <30 Days (Critical Rescue)',
        dot: 'bg-red-500 animate-ping',
      };
    case 'HIGH':
      return {
        bg: 'bg-amber-50 text-amber-700 border-amber-200',
        text: 'text-amber-700',
        border: 'border-amber-500',
        label: 'Expires in 30-60 Days',
        dot: 'bg-amber-500',
      };
    case 'MODERATE':
      return {
        bg: 'bg-blue-50 text-blue-700 border-blue-200',
        text: 'text-blue-700',
        border: 'border-blue-500',
        label: 'Expires in 60-120 Days',
        dot: 'bg-blue-500',
      };
    case 'NORMAL':
    default:
      return {
        bg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
        text: 'text-emerald-700',
        border: 'border-emerald-500',
        label: 'Expires >120 Days',
        dot: 'bg-emerald-500',
      };
  }
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}
