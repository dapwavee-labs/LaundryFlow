import React from 'react';
import { Check } from 'lucide-react';
import type { PricingTier } from '@laundryflow/shared-types';
import { Button } from './Button';

export interface PricingCardProps {
  tier: PricingTier;
  onSelect?: (tier: PricingTier) => void;
}

export const PricingCard: React.FC<PricingCardProps> = ({ tier, onSelect }) => {
  const highlighted = Boolean(tier.highlighted);

  return (
    <article
      className={`flex h-full flex-col rounded-[var(--lf-radius-lg)] p-7 sm:p-8 transition-all duration-300 ${
        highlighted
          ? 'bg-[var(--lf-ink)] text-white shadow-[var(--lf-shadow-float)] ring-1 ring-white/10'
          : 'border border-[var(--lf-line)] bg-white text-[var(--lf-ink)] shadow-[var(--lf-shadow-card)]'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-xl font-bold tracking-[-0.02em]">{tier.name}</h3>
          <p className={`mt-1.5 text-sm ${highlighted ? 'text-white/75' : 'text-[var(--lf-muted)]'}`}>
            {tier.description}
          </p>
        </div>
        {tier.badge && (
          <span
            className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wide ${
              highlighted
                ? 'bg-[var(--lf-soft-blue)] text-[var(--lf-ink)]'
                : 'bg-[var(--lf-soft-blue-tint)] text-[var(--lf-primary)]'
            }`}
          >
            {tier.badge}
          </span>
        )}
      </div>

      <div className="mt-6 flex items-baseline gap-1.5">
        <span className="text-4xl font-bold tracking-[-0.03em]">{tier.price}</span>
        <span className={`text-sm ${highlighted ? 'text-white/70' : 'text-[var(--lf-muted)]'}`}>
          {tier.unit}
        </span>
      </div>

      <ul className="mt-6 space-y-3 border-t pt-6 text-sm border-current/12">
        {tier.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2.5">
            <span
              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                highlighted
                  ? 'bg-white/15 text-[var(--lf-soft-blue)]'
                  : 'bg-[var(--lf-soft-blue)] text-[var(--lf-primary)]'
              }`}
            >
              <Check className="h-3 w-3" aria-hidden="true" />
            </span>
            <span className={highlighted ? 'text-white/90' : 'text-[var(--lf-charcoal)]'}>
              {feature}
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-8">
        <Button
          fullWidth
          size="lg"
          variant={highlighted ? 'light' : 'primary'}
          onClick={() => onSelect?.(tier)}
        >
          {tier.ctaLabel}
        </Button>
      </div>
    </article>
  );
};
