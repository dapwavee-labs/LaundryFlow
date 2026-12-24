export const colors = {
  deepNavy: '#183153',
  softBlue: '#DCEAF4',
  offWhite: '#F8FAFC',
  teal: '#287D80',
  charcoal: '#202B36',
  muted: '#5A6978',
  surface: '#FFFFFF',
  warmAccent: '#F3E4B8',
} as const;

export const typography = {
  sans: "'Manrope', system-ui, -apple-system, sans-serif",
  serif: "'Instrument Serif', Georgia, serif",
} as const;

export const motion = {
  ease: 'cubic-bezier(0.65, 0, 0.2, 1)',
  easeSoft: 'cubic-bezier(0.2, 0.75, 0.15, 1)',
} as const;

export type DesignTokens = {
  colors: typeof colors;
  typography: typeof typography;
  motion: typeof motion;
};
