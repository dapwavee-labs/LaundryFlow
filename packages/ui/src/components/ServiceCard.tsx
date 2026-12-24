import React from 'react';
import { ArrowUpRight, Clock } from 'lucide-react';

export interface ServiceCardProps {
  title: string;
  description: string;
  price: string;
  unit?: string;
  turnaround?: string;
  image?: string;
  features?: string[];
  ctaLabel?: string;
  onSelect?: () => void;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({
  title,
  description,
  price,
  unit,
  turnaround,
  image,
  features = [],
  ctaLabel = 'Select service',
  onSelect,
}) => {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[var(--lf-radius-md)] border border-[var(--lf-line)] bg-[var(--lf-paper)] shadow-[var(--lf-shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--lf-shadow-float)]">
      {image && (
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--lf-soft-blue-tint)]">
          <img
            src={image}
            alt={title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
          {turnaround && (
            <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full bg-white/92 px-3 py-1 text-xs font-semibold text-[var(--lf-ink)] backdrop-blur-sm">
              <Clock className="h-3.5 w-3.5 text-[var(--lf-primary)]" aria-hidden="true" />
              {turnaround}
            </span>
          )}
        </div>
      )}

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-xl font-bold tracking-[-0.02em] text-[var(--lf-ink)]">
            {title}
          </h3>
          <div className="text-right shrink-0">
            <span className="block text-base font-bold text-[var(--lf-primary)]">{price}</span>
            {unit && <span className="text-xs text-[var(--lf-muted)]">{unit}</span>}
          </div>
        </div>

        <p className="mt-2.5 text-sm leading-relaxed text-[var(--lf-muted)]">
          {description}
        </p>

        {features.length > 0 && (
          <ul className="mt-4 space-y-1.5 text-xs text-[var(--lf-charcoal)]/85">
            {features.slice(0, 3).map((feature) => (
              <li key={feature} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--lf-primary)] shrink-0" aria-hidden="true" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto pt-6">
          <button
            type="button"
            onClick={onSelect}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--lf-ink)] transition-colors group-hover:text-[var(--lf-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--lf-primary)] rounded-full"
          >
            <span>{ctaLabel}</span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
};
