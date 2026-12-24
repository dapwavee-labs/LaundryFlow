import React from 'react';

export interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  accentWord?: string;
  description?: string;
  align?: 'left' | 'center';
  tone?: 'dark' | 'light';
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  accentWord,
  description,
  align = 'left',
  tone = 'dark',
  className = '',
}) => {
  const isLight = tone === 'light';
  const alignClass = align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';

  const renderTitle = () => {
    if (!accentWord || !title.includes(accentWord)) {
      return title;
    }
    const parts = title.split(accentWord);
    return (
      <>
        {parts[0]}
        <span className="lf-serif text-[1.12em] font-normal">{accentWord}</span>
        {parts.slice(1).join(accentWord)}
      </>
    );
  };

  return (
    <div className={`flex flex-col max-w-2xl ${alignClass} ${className}`}>
      {eyebrow && (
        <span
          className={`mb-3 inline-flex items-center rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] ${
            isLight
              ? 'bg-white/15 text-white/90'
              : 'bg-[var(--lf-soft-blue)] text-[var(--lf-ink)]'
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={`text-[clamp(1.9rem,3.6vw,3rem)] font-bold leading-[1.08] tracking-[-0.03em] ${
          isLight ? 'text-white' : 'text-[var(--lf-ink)]'
        }`}
      >
        {renderTitle()}
      </h2>
      {description && (
        <p
          className={`mt-4 text-[clamp(0.98rem,1.2vw,1.08rem)] leading-relaxed ${
            isLight ? 'text-white/75' : 'text-[var(--lf-muted)]'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
};
