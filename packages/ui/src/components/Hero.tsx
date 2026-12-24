import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export interface HeroProps {
  badge?: string;
  title: string;
  titleAccent?: string;
  description: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  imageUrl: string;
  imageAlt: string;
  trustItems?: string[];
}

export const Hero: React.FC<HeroProps> = ({
  badge,
  title,
  titleAccent,
  description,
  primaryCtaLabel,
  primaryCtaHref,
  secondaryCtaLabel,
  secondaryCtaHref,
  imageUrl,
  imageAlt,
  trustItems = [],
}) => {
  return (
    <section id="top" className="p-2 sm:p-3 lg:p-[var(--lf-frame)]">
      <div className="relative mx-auto flex min-h-[86svh] max-w-[1440px] flex-col justify-end overflow-hidden rounded-[var(--lf-radius-lg)] bg-[var(--lf-ink)] shadow-[var(--lf-shadow-float)]">
        <img
          src={imageUrl}
          alt={imageAlt}
          className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-1000"
        />
        {/* Tasteful editorial navy gradient veil for legible text */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#10233c]/92 via-[#183153]/52 to-[#183153]/20"
        />

        <div className="relative z-10 lf-container pt-32 pb-12 sm:pb-16 lg:pb-20">
          <div className="max-w-3xl">
            {badge && (
              <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/12 px-4 py-1.5 text-xs font-semibold tracking-wide text-white backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--lf-soft-blue)]" aria-hidden="true" />
                {badge}
              </span>
            )}

            <h1 className="text-[clamp(2.6rem,6vw,5.1rem)] font-bold leading-[1.01] tracking-[-0.035em] text-white">
              {title}
              {titleAccent && (
                <>
                  {' '}
                  <span className="lf-serif font-normal text-[var(--lf-soft-blue)]">
                    {titleAccent}
                  </span>
                </>
              )}
            </h1>

            <p className="mt-5 max-w-xl text-[clamp(1rem,1.4vw,1.18rem)] leading-relaxed text-white/85">
              {description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={primaryCtaHref}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-7 text-[15px] font-semibold text-[var(--lf-ink)] shadow-md transition-all hover:bg-[var(--lf-soft-blue)]"
              >
                {primaryCtaLabel}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={secondaryCtaHref}
                className="inline-flex h-12 items-center justify-center rounded-full border border-white/35 bg-white/10 px-6 text-[15px] font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/20"
              >
                {secondaryCtaLabel}
              </a>
            </div>
          </div>

          {trustItems.length > 0 && (
            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-2.5 border-t border-white/20 pt-6 text-sm text-white/85">
              {trustItems.map((item) => (
                <div key={item} className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[var(--lf-soft-blue)]" aria-hidden="true" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
