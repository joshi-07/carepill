import React from 'react';
import { UrgencyLevel } from '@/lib/types';
import { getUrgencyBadgeStyle } from '@/lib/utils';
import { AlertTriangle, Clock, ShieldCheck, Flame } from 'lucide-react';

interface UrgencyBadgeProps {
  urgency: UrgencyLevel;
  daysRemaining: number;
  compact?: boolean;
}

export const UrgencyBadge: React.FC<UrgencyBadgeProps> = ({
  urgency,
  daysRemaining,
  compact = false,
}) => {
  const style = getUrgencyBadgeStyle(urgency);

  const getIcon = () => {
    switch (urgency) {
      case 'CRITICAL':
        return <Flame className="w-3.5 h-3.5 text-red-600 animate-pulse" />;
      case 'HIGH':
        return <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />;
      case 'MODERATE':
        return <Clock className="w-3.5 h-3.5 text-blue-600" />;
      default:
        return <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />;
    }
  };

  if (compact) {
    return (
      <span
        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${style.bg} ${style.border}`}
      >
        {getIcon()}
        <span>
          {daysRemaining > 0 ? `${daysRemaining} days left` : 'Expired'}
        </span>
      </span>
    );
  }

  return (
    <div
      className={`inline-flex items-center gap-2 px-3 py-1 rounded-lg text-xs font-semibold border shadow-sm ${style.bg} ${style.border}`}
    >
      <span className={`w-2 h-2 rounded-full ${style.dot}`} />
      {getIcon()}
      <span>
        {daysRemaining > 0
          ? `${daysRemaining} Days Until Expiry`
          : 'Expired'}
      </span>
      <span className="opacity-75 font-normal">
        {urgency === 'CRITICAL' && '• Priority Rescue'}
        {urgency === 'HIGH' && '• Fast Match'}
      </span>
    </div>
  );
};
