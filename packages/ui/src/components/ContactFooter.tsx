import React from 'react';
import { MapPin, Clock, Phone, Mail, ExternalLink, Sparkles } from 'lucide-react';
import type { BusinessConfig } from '@laundryflow/shared-types';
import type { NavItem } from './Navbar';

export interface ContactFooterProps {
  config: BusinessConfig;
  navItems: NavItem[];
  labels: {
    contactTitle: string;
    navigationTitle: string;
    hoursLabel: string;
    whatsappCta: string;
    mapsCta: string;
    rightsText: string;
  };
}

export const ContactFooter: React.FC<ContactFooterProps> = ({
  config,
  navItems,
  labels,
}) => {
  const cleanWa = config.whatsappNumber.replace(/[^\d]/g, '');
  const waHref = `https://wa.me/${cleanWa}`;
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="px-2 pb-2 pt-4 sm:px-3 sm:pb-3 lg:px-[var(--lf-frame)] lg:pb-[var(--lf-frame)]">
      <div className="mx-auto max-w-[1440px] rounded-[var(--lf-radius-lg)] bg-[var(--lf-ink)] px-6 py-14 sm:px-10 lg:px-16 lg:py-16 text-white">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <a href="#top" className="inline-flex items-center gap-2.5 text-white">
              {config.logoUrl ? (
                <img
                  src={config.logoUrl}
                  alt={config.businessName}
                  className="h-9 w-9 rounded-full object-cover"
                />
              ) : (
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[var(--lf-ink)]">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                </span>
              )}
              <span className="text-xl font-bold tracking-[-0.02em]">{config.businessName}</span>
            </a>

            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-white/75">
              {config.businessTagline}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={waHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-[var(--lf-ink)] transition-colors hover:bg-[var(--lf-soft-blue)]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                {labels.whatsappCta}
              </a>
              {config.mapsUrl && (
                <a
                  href={config.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-white/25 px-5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  {labels.mapsCta}
                </a>
              )}
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-white/55">
              {labels.navigationTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/85">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="transition-colors hover:text-[var(--lf-soft-blue)]">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-white/55">
              {labels.contactTitle}
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm text-white/85">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--lf-soft-blue)]" aria-hidden="true" />
                <span>{config.address}</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[var(--lf-soft-blue)]" aria-hidden="true" />
                <span>
                  <span className="sr-only">{labels.hoursLabel}: </span>
                  {config.openingHours}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[var(--lf-soft-blue)]" aria-hidden="true" />
                <span>{config.whatsappNumber}</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[var(--lf-soft-blue)]" aria-hidden="true" />
                <span>{config.contactEmail}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6 text-xs text-white/60">
          <span>
            © {year} {config.businessName}. {labels.rightsText}
          </span>
          <div className="flex items-center gap-5">
            {config.socialLinks.instagram && (
              <a href={config.socialLinks.instagram} target="_blank" rel="noreferrer" className="hover:text-white">
                Instagram
              </a>
            )}
            {config.socialLinks.tiktok && (
              <a href={config.socialLinks.tiktok} target="_blank" rel="noreferrer" className="hover:text-white">
                TikTok
              </a>
            )}
            {config.socialLinks.facebook && (
              <a href={config.socialLinks.facebook} target="_blank" rel="noreferrer" className="hover:text-white">
                Facebook
              </a>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};
