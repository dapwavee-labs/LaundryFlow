import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import type { FAQItem } from '@laundryflow/shared-types';

export interface FAQAccordionProps {
  items: FAQItem[];
}

export const FAQAccordion: React.FC<FAQAccordionProps> = ({ items }) => {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="divide-y divide-[var(--lf-line)] rounded-[var(--lf-radius-lg)] border border-[var(--lf-line)] bg-white px-5 sm:px-8 shadow-[var(--lf-shadow-card)]">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} className="py-5">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="flex w-full items-center justify-between gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--lf-primary)] rounded-lg"
            >
              <span className="text-[16px] sm:text-[17px] font-semibold tracking-[-0.015em] text-[var(--lf-ink)]">
                {item.question}
              </span>
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--lf-soft-blue-tint)] text-[var(--lf-ink)] transition-transform duration-300 ${
                  isOpen ? 'rotate-45 bg-[var(--lf-ink)] text-white' : ''
                }`}
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
              </span>
            </button>
            <div
              className={`grid transition-all duration-300 ease-out ${
                isOpen ? 'grid-rows-[1fr] opacity-100 mt-3' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <p className="max-w-3xl text-[14.5px] leading-relaxed text-[var(--lf-muted)]">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
