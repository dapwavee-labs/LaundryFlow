import React from 'react';
import { Star } from 'lucide-react';
import type { TestimonialItem } from '@laundryflow/shared-types';

export interface TestimonialsProps {
  items: TestimonialItem[];
  note?: string;
}

export const Testimonials: React.FC<TestimonialsProps> = ({ items, note }) => {
  return (
    <div>
      <div className="grid gap-5 md:grid-cols-3">
        {items.map((item) => (
          <figure
            key={item.id}
            className="flex h-full flex-col justify-between rounded-[var(--lf-radius-md)] border border-[var(--lf-line)] bg-white p-7 shadow-[var(--lf-shadow-card)]"
          >
            <div>
              <div className="mb-4 flex gap-1 text-[var(--lf-primary)]" aria-label={`${item.rating} out of 5 stars`}>
                {Array.from({ length: item.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
                ))}
              </div>
              <blockquote className="text-[15.5px] leading-relaxed text-[var(--lf-charcoal)]">
                “{item.quote}”
              </blockquote>
            </div>
            <figcaption className="mt-6 border-t border-[var(--lf-line)] pt-4">
              <div className="text-sm font-bold text-[var(--lf-ink)]">{item.author}</div>
              <div className="text-xs text-[var(--lf-muted)]">{item.role}</div>
            </figcaption>
          </figure>
        ))}
      </div>
      {note && (
        <p className="mt-4 text-center text-xs text-[var(--lf-muted)]">{note}</p>
      )}
    </div>
  );
};
