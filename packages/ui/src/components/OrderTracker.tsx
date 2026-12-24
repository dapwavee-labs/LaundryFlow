import React, { useState } from 'react';
import { Search, ShieldCheck } from 'lucide-react';
import type { OrderStatus, PublicOrderTrackingResult } from '@laundryflow/shared-types';
import { Button } from './Button';
import { StatusBadge } from './StatusBadge';

export interface OrderTrackerLabels {
  heading: string;
  subheading: string;
  codeLabel: string;
  codePlaceholder: string;
  phoneLast4Label: string;
  phoneLast4Placeholder: string;
  searchCta: string;
  privacyNote: string;
  notFound: string;
  sampleHint?: string;
  statusLabels: Record<OrderStatus, string>;
  paymentLabels: {
    unpaid: string;
    partial: string;
    paid: string;
  };
  estimatedLabel: string;
  totalLabel: string;
}

export interface OrderTrackerProps {
  labels: OrderTrackerLabels;
  onTrack: (orderCode: string, phoneLast4: string) => Promise<PublicOrderTrackingResult | null>;
}

const orderedStatuses: OrderStatus[] = [
  'received',
  'washing',
  'drying',
  'ironing',
  'ready',
  'completed',
];

export const OrderTracker: React.FC<OrderTrackerProps> = ({ labels, onTrack }) => {
  const [orderCode, setOrderCode] = useState('');
  const [phoneLast4, setPhoneLast4] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PublicOrderTrackingResult | null>(null);
  const [searched, setSearched] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSearched(false);
    try {
      const data = await onTrack(orderCode.trim().toUpperCase(), phoneLast4.trim());
      setResult(data);
    } finally {
      setLoading(false);
      setSearched(true);
    }
  };

  const inputClass =
    'mt-1.5 w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/50 focus:border-[var(--lf-soft-blue)] focus:bg-white/15 focus:outline-none focus:ring-2 focus:ring-[var(--lf-soft-blue)]/30';

  const activeStepIndex = result ? orderedStatuses.indexOf(result.status) : -1;

  return (
    <div className="rounded-[var(--lf-radius-lg)] bg-[var(--lf-ink)] p-6 sm:p-8 text-white shadow-[var(--lf-shadow-float)]">
      <div className="inline-flex items-center gap-2 rounded-full bg-white/12 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[var(--lf-soft-blue)]">
        <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Privacy-protected</span>
      </div>

      <h3 className="mt-4 text-2xl font-bold tracking-[-0.02em]">{labels.heading}</h3>
      <p className="mt-1.5 text-sm text-white/75">{labels.subheading}</p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <label className="block text-xs font-semibold text-white/85">
          {labels.codeLabel}
          <input
            type="text"
            required
            value={orderCode}
            onChange={(e) => setOrderCode(e.target.value)}
            placeholder={labels.codePlaceholder}
            className={inputClass}
          />
        </label>

        <label className="block text-xs font-semibold text-white/85">
          {labels.phoneLast4Label}
          <input
            type="text"
            required
            maxLength={4}
            pattern="\d{4}"
            value={phoneLast4}
            onChange={(e) => setPhoneLast4(e.target.value.replace(/\D/g, '').slice(0, 4))}
            placeholder={labels.phoneLast4Placeholder}
            className={inputClass}
          />
        </label>

        <Button type="submit" variant="light" size="lg" fullWidth disabled={loading}>
          <Search className="h-4 w-4" aria-hidden="true" />
          <span>{loading ? '...' : labels.searchCta}</span>
        </Button>
      </form>

      {labels.sampleHint && (
        <p className="mt-3 text-xs text-white/60">{labels.sampleHint}</p>
      )}

      <p className="mt-3 text-xs text-white/55">{labels.privacyNote}</p>

      {searched && !result && (
        <div className="mt-5 rounded-2xl border border-white/15 bg-white/8 px-4 py-3 text-sm text-white/85">
          {labels.notFound}
        </div>
      )}

      {result && (
        <div className="mt-6 rounded-2xl bg-white p-5 text-[var(--lf-charcoal)]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wide text-[var(--lf-muted)]">
                {result.orderCode} • {result.customerInitial}
              </span>
              <h4 className="text-base font-bold text-[var(--lf-ink)]">{result.serviceName}</h4>
            </div>
            <StatusBadge
              orderStatus={result.status}
              label={labels.statusLabels[result.status]}
            />
          </div>

          <div className="mt-5 grid grid-cols-3 gap-2 sm:grid-cols-6">
            {orderedStatuses.map((status, idx) => {
              const done = idx <= activeStepIndex;
              return (
                <div key={status} className="flex flex-col items-start gap-1.5">
                  <div
                    className={`h-1.5 w-full rounded-full transition-colors ${
                      done ? 'bg-[var(--lf-primary)]' : 'bg-slate-200'
                    }`}
                  />
                  <span
                    className={`text-[10.5px] font-semibold ${
                      done ? 'text-[var(--lf-ink)]' : 'text-[var(--lf-muted)]/70'
                    }`}
                  >
                    {labels.statusLabels[status]}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--lf-line)] pt-4 text-xs">
            <div>
              <span className="text-[var(--lf-muted)]">{labels.estimatedLabel}: </span>
              <strong className="text-[var(--lf-ink)]">{result.estimatedReadyLabel}</strong>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-[var(--lf-ink)]">{result.totalAmountLabel}</span>
              <StatusBadge
                paymentStatus={result.paymentStatus}
                label={labels.paymentLabels[result.paymentStatus]}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
