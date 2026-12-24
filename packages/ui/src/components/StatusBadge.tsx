import React from 'react';
import type { OrderStatus, PaymentStatus } from '@laundryflow/shared-types';

const orderStyles: Record<OrderStatus, string> = {
  received: 'bg-slate-100 text-slate-700 border-slate-200',
  washing: 'bg-sky-50 text-sky-800 border-sky-200',
  drying: 'bg-cyan-50 text-cyan-800 border-cyan-200',
  ironing: 'bg-indigo-50 text-indigo-800 border-indigo-200',
  ready: 'bg-teal-50 text-teal-800 border-teal-200',
  completed: 'bg-emerald-50 text-emerald-800 border-emerald-200',
};

const paymentStyles: Record<PaymentStatus, string> = {
  unpaid: 'bg-amber-50 text-amber-800 border-amber-200',
  partial: 'bg-sky-50 text-sky-800 border-sky-200',
  paid: 'bg-emerald-50 text-emerald-800 border-emerald-200',
};

export interface StatusBadgeProps {
  label: string;
  orderStatus?: OrderStatus;
  paymentStatus?: PaymentStatus;
  className?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  label,
  orderStatus,
  paymentStatus,
  className = '',
}) => {
  const style = orderStatus
    ? orderStyles[orderStatus]
    : paymentStatus
      ? paymentStyles[paymentStatus]
      : 'bg-[var(--lf-soft-blue-tint)] text-[var(--lf-ink)] border-[var(--lf-line)]';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold tracking-wide ${style} ${className}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-80" aria-hidden="true" />
      {label}
    </span>
  );
};
