import React, { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';

export interface FabricCareSliderProps {
  imageUrl: string;
  imageAlt: string;
  beforeLabel: string;
  afterLabel: string;
  caption?: string;
}

/**
 * Interactive garment care comparison slider inspired by editorial dental/studio
 * before-after showcases. Fully keyboard accessible via native range input.
 */
export const FabricCareSlider: React.FC<FabricCareSliderProps> = ({
  imageUrl,
  imageAlt,
  beforeLabel,
  afterLabel,
  caption,
}) => {
  const [position, setPosition] = useState(52);

  return (
    <div className="mx-auto max-w-4xl">
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[var(--lf-radius-lg)] border border-[var(--lf-line)] bg-[var(--lf-soft-blue-tint)] shadow-[var(--lf-shadow-float)] select-none">
        {/* After layer (freshly pressed, crisp, bright) */}
        <img
          src={imageUrl}
          alt={imageAlt}
          className="absolute inset-0 h-full w-full object-cover"
          draggable={false}
        />

        {/* Before layer (visual representation: muted, slightly dimmed unwashed tone) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img
            src={imageUrl}
            alt=""
            draggable={false}
            className="h-full w-full object-cover brightness-[0.82] contrast-[0.9] saturate-[0.55]"
          />
          <div className="absolute inset-0 bg-[#183153]/12" />
        </div>

        {/* Labels */}
        <span className="pointer-events-none absolute top-4 left-4 rounded-full bg-[var(--lf-ink)]/85 px-3.5 py-1 text-xs font-semibold text-white backdrop-blur-sm">
          {beforeLabel}
        </span>
        <span className="pointer-events-none absolute top-4 right-4 rounded-full bg-white/92 px-3.5 py-1 text-xs font-semibold text-[var(--lf-ink)] backdrop-blur-sm">
          {afterLabel}
        </span>

        {/* Divider line & handle */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-white shadow-md"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[var(--lf-ink)] shadow-lg ring-4 ring-[var(--lf-ink)]/10">
            <MoveHorizontal className="h-5 w-5" />
          </div>
        </div>

        {/* Accessible drag/keyboard control */}
        <input
          type="range"
          min={10}
          max={90}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label={`${beforeLabel} vs ${afterLabel}`}
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>

      {caption && (
        <p className="mt-3 text-center text-xs text-[var(--lf-muted)]">
          {caption}
        </p>
      )}
    </div>
  );
};
