import React, { useState } from 'react';
import { Check, Clock } from 'lucide-react';
import type { CareCategory } from '@laundryflow/shared-types';

export interface CareTabsProps {
  categories: CareCategory[];
  turnaroundLabel?: string;
}

export const CareTabs: React.FC<CareTabsProps> = ({
  categories,
  turnaroundLabel = 'Typical turnaround',
}) => {
  const [activeId, setActiveId] = useState(categories[0]?.id ?? '');
  const active = categories.find((c) => c.id === activeId) ?? categories[0];

  if (!active) return null;

  return (
    <div>
      <div
        role="tablist"
        aria-label="Garment care categories"
        className="flex flex-wrap gap-2 mb-8"
      >
        {categories.map((cat) => {
          const isActive = cat.id === active.id;
          return (
            <button
              key={cat.id}
              role="tab"
              type="button"
              aria-selected={isActive}
              onClick={() => setActiveId(cat.id)}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--lf-primary)] ${
                isActive
                  ? 'bg-[var(--lf-ink)] text-white shadow-sm'
                  : 'border border-[var(--lf-line)] bg-white text-[var(--lf-charcoal)] hover:bg-[var(--lf-soft-blue-tint)]'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        className="grid gap-8 overflow-hidden rounded-[var(--lf-radius-lg)] border border-[var(--lf-line)] bg-white p-5 sm:p-8 lg:grid-cols-12 lg:items-center shadow-[var(--lf-shadow-card)]"
      >
        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-[var(--lf-radius-md)] aspect-[4/3] bg-[var(--lf-soft-blue-tint)]">
            <img
              src={active.image}
              alt={active.title}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
        <div className="lg:col-span-6 lg:pl-4">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--lf-soft-blue)] px-3.5 py-1 text-xs font-semibold text-[var(--lf-ink)]">
            <Clock className="h-3.5 w-3.5 text-[var(--lf-primary)]" aria-hidden="true" />
            {turnaroundLabel}: {active.turnaround}
          </span>
          <h3 className="mt-4 text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[var(--lf-ink)]">
            {active.title}
          </h3>
          <p className="mt-3 text-[15px] leading-relaxed text-[var(--lf-muted)]">
            {active.description}
          </p>
          <ul className="mt-6 space-y-2.5">
            {active.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-[var(--lf-charcoal)]">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--lf-soft-blue)] text-[var(--lf-primary)]">
                  <Check className="h-3 w-3" aria-hidden="true" />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
