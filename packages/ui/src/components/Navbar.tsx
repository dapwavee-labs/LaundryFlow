import React, { useEffect, useState } from 'react';
import { Menu, X, Sparkles } from 'lucide-react';

export interface NavItem {
  label: string;
  href: string;
}

export interface NavbarProps {
  brandName: string;
  logoUrl?: string;
  items: NavItem[];
  ctaLabel: string;
  ctaHref: string;
  secondaryAction?: {
    label: string;
    href: string;
  };
}

export const Navbar: React.FC<NavbarProps> = ({
  brandName,
  logoUrl,
  items,
  ctaLabel,
  ctaHref,
  secondaryAction,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'px-3 pt-2.5 sm:px-5' : 'px-4 pt-4 sm:px-7'
      }`}
    >
      <div
        className={`mx-auto flex max-w-[1320px] items-center justify-between rounded-full px-4 py-2.5 sm:px-6 transition-all duration-300 ${
          scrolled
            ? 'bg-white/92 backdrop-blur-md shadow-[0_12px_36px_-18px_rgba(24,49,83,0.28)] border border-[var(--lf-line)]'
            : 'bg-white/86 backdrop-blur-md border border-white/60 shadow-[0_8px_24px_-16px_rgba(24,49,83,0.18)]'
        }`}
      >
        <a
          href="#top"
          className="flex items-center gap-2.5 text-[var(--lf-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--lf-primary)] rounded-full pr-2"
        >
          {logoUrl ? (
            <img
              src={logoUrl}
              alt={`${brandName} logo`}
              className="h-8 w-8 rounded-full object-cover"
            />
          ) : (
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--lf-ink)] text-white">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
            </span>
          )}
          <span className="text-[15px] font-bold tracking-[-0.02em]">{brandName}</span>
        </a>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
          {items.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3.5 py-2 text-[13.5px] font-medium text-[var(--lf-charcoal)]/85 transition-colors hover:bg-[var(--lf-soft-blue-tint)] hover:text-[var(--lf-ink)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          {secondaryAction && (
            <a
              href={secondaryAction.href}
              className="rounded-full px-3.5 py-2 text-[13px] font-semibold text-[var(--lf-ink)] transition-colors hover:bg-[var(--lf-soft-blue-tint)]"
            >
              {secondaryAction.label}
            </a>
          )}
          <a
            href={ctaHref}
            className="inline-flex h-10 items-center justify-center rounded-full bg-[var(--lf-ink)] px-5 text-[13.5px] font-semibold text-white transition-all hover:bg-[var(--lf-primary)]"
          >
            {ctaLabel}
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[var(--lf-ink)] hover:bg-[var(--lf-soft-blue-tint)] lg:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen && (
        <div className="mx-auto mt-2 max-w-[1320px] rounded-3xl border border-[var(--lf-line)] bg-white p-4 shadow-[0_20px_50px_-20px_rgba(24,49,83,0.3)] lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {items.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-2xl px-4 py-3 text-[15px] font-medium text-[var(--lf-ink)] hover:bg-[var(--lf-soft-blue-tint)]"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 pt-3 border-t border-[var(--lf-line)] flex flex-col gap-2">
              {secondaryAction && (
                <a
                  href={secondaryAction.href}
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex h-11 items-center justify-center rounded-full border border-[var(--lf-line-strong)] text-sm font-semibold text-[var(--lf-ink)]"
                >
                  {secondaryAction.label}
                </a>
              )}
              <a
                href={ctaHref}
                onClick={() => setMenuOpen(false)}
                className="inline-flex h-11 items-center justify-center rounded-full bg-[var(--lf-primary)] text-sm font-semibold text-white"
              >
                {ctaLabel}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
