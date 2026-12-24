import React, { useState } from 'react';

export type KawaiiIconName =
  | 'washer'
  | 'iron'
  | 'towels'
  | 'basket'
  | 'detergent'
  | 'spray'
  | 'hanger-shirt'
  | 'clothesline'
  | 'dryer'
  | 'soak-tub'
  | 'socks'
  | 'folded-shirt'
  | 'clothespin'
  | 'laundry-bag'
  | 'ironing-board'
  | 'pickup-van';

export interface KawaiiIconProps {
  name: KawaiiIconName;
  size?: number | string;
  className?: string;
  title?: string;
  interactive?: boolean;
  onClick?: (e: React.MouseEvent<HTMLSpanElement>) => void;
}

const Face = ({
  cx = 50,
  cy = 56,
  scale = 1,
  blinkDelay = '0s',
}: {
  cx?: number;
  cy?: number;
  scale?: number;
  blinkDelay?: string;
}) => (
  <g transform={`translate(${cx} ${cy}) scale(${scale})`}>
    <ellipse cx="-12" cy="4.5" rx="4.2" ry="2.7" fill="#ff9c8a" opacity="0.62" />
    <ellipse cx="12" cy="4.5" rx="4.2" ry="2.7" fill="#ff9c8a" opacity="0.62" />
    <g
      className="k-eyes"
      style={{
        transformBox: 'fill-box',
        transformOrigin: 'center',
        animationDelay: blinkDelay,
      }}
    >
      <ellipse cx="-8.5" cy="-1.5" rx="2.7" ry="3.4" fill="#0f2d3d" />
      <circle cx="-7.5" cy="-2.7" r="1" fill="#fff" />
      <ellipse cx="8.5" cy="-1.5" rx="2.7" ry="3.4" fill="#0f2d3d" />
      <circle cx="9.5" cy="-2.7" r="1" fill="#fff" />
    </g>
    <g className="k-happy-eyes" fill="none" stroke="#0f2d3d" strokeWidth="2.4" strokeLinecap="round">
      <path d="M-12 -1 Q-8.5 -5.5 -5 -1" />
      <path d="M5 -1 Q8.5 -5.5 12 -1" />
    </g>
    <path
      className="k-smile"
      d="M-5.2 2.2 Q0 7.6 5.2 2.2 Z"
      fill="#e86f68"
      stroke="#0f2d3d"
      strokeWidth="2.1"
      strokeLinejoin="round"
    />
    <path
      className="k-grin"
      d="M-7 1.2 Q0 10.5 7 1.2 Z"
      fill="#e86f68"
      stroke="#0f2d3d"
      strokeWidth="2.1"
      strokeLinejoin="round"
    />
  </g>
);

const renderGraphic = (name: KawaiiIconName, blinkDelay: string) => {
  switch (name) {
    case 'washer':
      return (
        <>
          <rect x="18" y="12" width="64" height="72" rx="10" fill="#fff" stroke="#0f2d3d" strokeWidth="3.5" />
          <path d="M26 84v4a3 3 0 0 0 6 0v-4M68 84v4a3 3 0 0 0 6 0v-4" fill="#9be0bc" stroke="#0f2d3d" strokeWidth="3" strokeLinecap="round" />
          <path d="M18 32h64" stroke="#0f2d3d" strokeWidth="3" />
          <rect x="26" y="19" width="22" height="7" rx="3.5" fill="#a9d5f0" stroke="#0f2d3d" strokeWidth="2.5" />
          <circle cx="64" cy="22.5" r="4" fill="#9be0bc" stroke="#0f2d3d" strokeWidth="2.4" />
          <circle cx="74" cy="22.5" r="4" fill="#ffd55e" stroke="#0f2d3d" strokeWidth="2.4" />
          <circle cx="50" cy="58" r="21" fill="#cfe8f7" stroke="#0f2d3d" strokeWidth="3.2" />
          <circle cx="50" cy="58" r="15.5" fill="#a9d5f0" stroke="#0f2d3d" strokeWidth="2.4" />
          <path className="k-spin" d="M39 50a14 14 0 0 1 11-5" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
          <Face cx={50} cy={59} scale={0.9} blinkDelay={blinkDelay} />
        </>
      );
    case 'iron':
      return (
        <>
          <g className="k-rays" stroke="#ffd55e" strokeWidth="3.2" strokeLinecap="round">
            <path d="M18 36l7 4M23 24l6 6M14 48h8" />
          </g>
          <path d="M16 74h68v6a4 4 0 0 1-4 4H20a4 4 0 0 1-4-4v-6Z" fill="#a9d5f0" stroke="#0f2d3d" strokeWidth="3.3" strokeLinejoin="round" />
          <path d="M16 74c2-24 22-40 48-40h12a10 10 0 0 1 10 10v30H16Z" fill="#fff" stroke="#0f2d3d" strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M40 34c2-8 10-12 22-12h12" fill="none" stroke="#0f2d3d" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M46 47c0-6 6-9 18-9h7a5 5 0 0 1 5 5v4H46Z" fill="#eaf4fb" stroke="#0f2d3d" strokeWidth="2.8" />
          <rect x="33" y="29" width="11" height="7" rx="3" fill="#9be0bc" stroke="#0f2d3d" strokeWidth="2.6" transform="rotate(-24 38 32)" />
          <Face cx={54} cy={61} scale={0.9} blinkDelay={blinkDelay} />
        </>
      );
    case 'towels':
      return (
        <>
          <rect x="14" y="62" width="72" height="19" rx="9.5" fill="#fff" stroke="#0f2d3d" strokeWidth="3.4" />
          <rect x="14" y="45" width="72" height="19" rx="9.5" fill="#a9d5f0" stroke="#0f2d3d" strokeWidth="3.4" />
          <rect x="52" y="45" width="10" height="36" fill="#9be0bc" stroke="#0f2d3d" strokeWidth="2.8" />
          <path d="M22 45h42c11 0 20-7 20-16S75 16 64 16H26c-7 0-12 5-12 12v8a9 9 0 0 0 8 9Z" fill="#fff" stroke="#0f2d3d" strokeWidth="3.4" strokeLinejoin="round" />
          <Face cx={46} cy={31} scale={0.86} blinkDelay={blinkDelay} />
        </>
      );
    case 'basket':
      return (
        <>
          <path d="M22 40c0-10 8-17 18-17 5 0 9 2 12 5 3-4 8-7 14-7 10 0 17 8 17 19Z" fill="#a9d5f0" stroke="#0f2d3d" strokeWidth="3.2" strokeLinejoin="round" />
          <path d="M24 39c4-10 14-14 23-8 6-9 18-9 26 8Z" fill="#ffd55e" stroke="#0f2d3d" strokeWidth="3" strokeLinejoin="round" />
          <path d="M16 40h68l-8 40a8 8 0 0 1-8 6H32a8 8 0 0 1-8-6l-8-40Z" fill="#fff" stroke="#0f2d3d" strokeWidth="3.5" strokeLinejoin="round" />
          <rect x="13" y="36" width="74" height="10" rx="5" fill="#a9d5f0" stroke="#0f2d3d" strokeWidth="3.2" />
          <rect x="26" y="56" width="6" height="14" rx="3" fill="#9be0bc" stroke="#0f2d3d" strokeWidth="2.4" />
          <rect x="68" y="56" width="6" height="14" rx="3" fill="#9be0bc" stroke="#0f2d3d" strokeWidth="2.4" />
          <Face cx={50} cy={62} scale={0.86} blinkDelay={blinkDelay} />
        </>
      );
    case 'detergent':
      return (
        <>
          <rect x="33" y="12" width="24" height="11" rx="4" fill="#9be0bc" stroke="#0f2d3d" strokeWidth="3.2" />
          <rect x="31" y="22" width="28" height="7" rx="3" fill="#a9d5f0" stroke="#0f2d3d" strokeWidth="3" />
          <path d="M31 29h28c16 8 24 22 24 40 0 12-7 17-18 17H33c-12 0-18-7-18-19 0-18 6-30 16-38Z" fill="#fff" stroke="#0f2d3d" strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M16 66c11-4 22 2 34 0s22-5 32-1c-1 14-7 21-17 21H33c-11 0-16-7-17-20Z" fill="#a9d5f0" stroke="#0f2d3d" strokeWidth="2.8" />
          <path d="M62 39c8 0 12 7 12 16 0 7-4 12-10 12-3 0-5-3-5-6 0-5 2-10 1-14-1-5 0-8 2-8Z" fill="#f1f7fb" stroke="#0f2d3d" strokeWidth="3" />
          <path className="k-bob" d="M72 60c0 5 5 9 5 13a5 5 0 0 1-10 0c0-4 5-8 5-13Z" fill="#ffd55e" stroke="#0f2d3d" strokeWidth="2.5" />
          <Face cx={41} cy={52} scale={0.86} blinkDelay={blinkDelay} />
        </>
      );
    case 'spray':
      return (
        <>
          <g className="k-rays" stroke="#ffd55e" strokeWidth="3.2" strokeLinecap="round">
            <path d="M78 18l8-4M81 26h9M77 34l8 5" />
          </g>
          <path d="M35 18c0-5 6-7 18-7 9 0 18 5 18 13l-14 2V32H37V22Z" fill="#fff" stroke="#0f2d3d" strokeWidth="3.2" strokeLinejoin="round" />
          <path d="M65 20h7v8h-7Z" fill="#9be0bc" stroke="#0f2d3d" strokeWidth="2.8" />
          <path d="M56 26c6 0 11 5 11 11" fill="none" stroke="#9be0bc" strokeWidth="5" strokeLinecap="round" />
          <rect x="34" y="30" width="22" height="9" rx="3" fill="#9be0bc" stroke="#0f2d3d" strokeWidth="3" />
          <path d="M34 39h22c9 8 14 21 14 33 0 10-7 15-16 15H36c-9 0-16-5-16-15 0-12 5-25 14-33Z" fill="#fff" stroke="#0f2d3d" strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M21 69c9-4 17 2 24 0s15-5 24-1c0 12-6 19-15 19H36c-9 0-15-7-15-18Z" fill="#a9d5f0" stroke="#0f2d3d" strokeWidth="2.8" />
          <Face cx={45} cy={56} scale={0.86} blinkDelay={blinkDelay} />
        </>
      );
    case 'hanger-shirt':
      return (
        <>
          <path className="k-twinkle" d="M81 18l2.5 6 6 2.5-6 2.5-2.5 6-2.5-6-6-2.5 6-2.5Z" fill="#ffd55e" stroke="#0f2d3d" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M50 22c0-7 10-9 10-3 0 4-6 5-6 9" fill="none" stroke="#ffd55e" strokeWidth="3.4" strokeLinecap="round" />
          <path d="M50 28 24 44h52L50 28Z" fill="none" stroke="#0f2d3d" strokeWidth="3.2" strokeLinejoin="round" />
          <path d="M34 38 14 52l9 13 9-7v26h36V58l9 7 9-13-20-14c-4 6-28 6-32 0Z" fill="#fff" stroke="#0f2d3d" strokeWidth="3.4" strokeLinejoin="round" />
          <path d="M34 38c4 6 28 6 32 0l-5-3c-4 4-18 4-22 0l-5 3Z" fill="#9be0bc" stroke="#0f2d3d" strokeWidth="2.6" />
          <Face cx={50} cy={63} scale={0.88} blinkDelay={blinkDelay} />
        </>
      );
    case 'clothesline':
      return (
        <>
          <g className="k-spin-slow" style={{ transformOrigin: '50px 26px' }}>
            <path d="M50 8v5M50 39v5M32 26h5M63 26h5M37 13l3 3M60 36l3 3M63 13l-3 3M40 36l-3 3" stroke="#ffd55e" strokeWidth="3" strokeLinecap="round" />
          </g>
          <circle cx="50" cy="26" r="11" fill="#ffd55e" stroke="#0f2d3d" strokeWidth="3" />
          <Face cx={50} cy={27} scale={0.5} blinkDelay={blinkDelay} />
          <path d="M8 48q42 12 84 0" fill="none" stroke="#0f2d3d" strokeWidth="3.2" strokeLinecap="round" />
          <g className="k-sway">
            <path d="M24 52l-10 9 6 7 4-4v18h22V64l4 4 6-7-10-9Z" fill="#ffd55e" stroke="#0f2d3d" strokeWidth="3" strokeLinejoin="round" />
            <rect x="26" y="45" width="5" height="12" rx="2" fill="#9be0bc" stroke="#0f2d3d" strokeWidth="2.4" />
            <rect x="39" y="47" width="5" height="12" rx="2" fill="#9be0bc" stroke="#0f2d3d" strokeWidth="2.4" />
          </g>
          <g className="k-sway-alt">
            <path d="M56 54h24l3 26H71l-3-11-3 11H53l3-26Z" fill="#a9d5f0" stroke="#0f2d3d" strokeWidth="3" strokeLinejoin="round" />
            <rect x="59" y="48" width="5" height="12" rx="2" fill="#9be0bc" stroke="#0f2d3d" strokeWidth="2.4" />
            <rect x="73" y="46" width="5" height="12" rx="2" fill="#9be0bc" stroke="#0f2d3d" strokeWidth="2.4" />
          </g>
        </>
      );
    case 'dryer':
      return (
        <>
          <rect x="18" y="12" width="64" height="72" rx="10" fill="#fff" stroke="#0f2d3d" strokeWidth="3.5" />
          <path d="M26 84v4a3 3 0 0 0 6 0v-4M68 84v4a3 3 0 0 0 6 0v-4" fill="#9be0bc" stroke="#0f2d3d" strokeWidth="3" strokeLinecap="round" />
          <path d="M18 32h64" stroke="#0f2d3d" strokeWidth="3" />
          <rect x="26" y="19" width="22" height="7" rx="3.5" fill="#a9d5f0" stroke="#0f2d3d" strokeWidth="2.5" />
          <circle cx="64" cy="22.5" r="4" fill="#9be0bc" stroke="#0f2d3d" strokeWidth="2.4" />
          <circle cx="74" cy="22.5" r="4" fill="#ffd55e" stroke="#0f2d3d" strokeWidth="2.4" />
          <circle cx="50" cy="58" r="21" fill="#cfe8f7" stroke="#0f2d3d" strokeWidth="3.2" />
          <circle cx="50" cy="58" r="15.5" fill="#a9d5f0" stroke="#0f2d3d" strokeWidth="2.4" />
          <g className="k-steam" fill="none" stroke="#ffd55e" strokeWidth="2.8" strokeLinecap="round">
            <path d="M43 52c-2-3 2-5 0-8M50 51c-2-3 2-5 0-8M57 52c-2-3 2-5 0-8" />
          </g>
          <Face cx={50} cy={63} scale={0.82} blinkDelay={blinkDelay} />
        </>
      );
    case 'soak-tub':
      return (
        <>
          <g className="k-bubbles">
            <circle cx="30" cy="24" r="7" fill="#d9eefb" stroke="#0f2d3d" strokeWidth="2.6" />
            <circle cx="58" cy="18" r="5" fill="#d9eefb" stroke="#0f2d3d" strokeWidth="2.4" />
            <circle cx="72" cy="27" r="4" fill="#d9eefb" stroke="#0f2d3d" strokeWidth="2.2" />
          </g>
          <path d="M22 46c0-10 9-16 18-13 5-8 18-8 23 0 9-3 18 3 18 13Z" fill="#f3f9fd" stroke="#0f2d3d" strokeWidth="3.2" />
          <path d="M16 48h68l-8 32a9 9 0 0 1-9 7H33a9 9 0 0 1-9-7l-8-32Z" fill="#fff" stroke="#0f2d3d" strokeWidth="3.5" strokeLinejoin="round" />
          <rect x="12" y="44" width="76" height="10" rx="5" fill="#9be0bc" stroke="#0f2d3d" strokeWidth="3.2" />
          <Face cx={50} cy={67} scale={0.88} blinkDelay={blinkDelay} />
        </>
      );
    case 'socks':
      return (
        <>
          <path className="k-twinkle" d="M18 32l2 5 5 2-5 2-2 5-2-5-5-2 5-2Z" fill="#ffd55e" stroke="#0f2d3d" strokeWidth="1.6" strokeLinejoin="round" />
          <g transform="rotate(-12 36 52)">
            <path d="M28 18h20v38l-14 22a10 10 0 0 1-16-11l10-16V18Z" fill="#fff" stroke="#0f2d3d" strokeWidth="3.2" strokeLinejoin="round" />
            <rect x="28" y="18" width="20" height="12" rx="3" fill="#9be0bc" stroke="#0f2d3d" strokeWidth="2.8" />
            <Face cx={36} cy={45} scale={0.58} blinkDelay={blinkDelay} />
          </g>
          <g transform="rotate(10 66 56)">
            <path d="M56 22h20v38l-14 22a10 10 0 0 1-16-11l10-16V22Z" fill="#fff" stroke="#0f2d3d" strokeWidth="3.2" strokeLinejoin="round" />
            <rect x="56" y="22" width="20" height="12" rx="3" fill="#9be0bc" stroke="#0f2d3d" strokeWidth="2.8" />
            <Face cx={64} cy={49} scale={0.58} blinkDelay="0.6s" />
          </g>
        </>
      );
    case 'folded-shirt':
      return (
        <>
          <g className="k-rays" stroke="#ffd55e" strokeWidth="3.2" strokeLinecap="round">
            <path d="M81 26l8-4M83 35h9M79 44l7 4" />
          </g>
          <rect x="16" y="28" width="68" height="54" rx="12" fill="#a9d5f0" stroke="#0f2d3d" strokeWidth="3.4" />
          <rect x="16" y="24" width="68" height="48" rx="12" fill="#fff" stroke="#0f2d3d" strokeWidth="3.5" />
          <path d="M35 24c3 10 27 10 30 0Z" fill="#9be0bc" stroke="#0f2d3d" strokeWidth="3" strokeLinejoin="round" />
          <Face cx={50} cy={52} scale={0.9} blinkDelay={blinkDelay} />
        </>
      );
    case 'clothespin':
      return (
        <>
          <g className="k-rays" stroke="#ffd55e" strokeWidth="3.2" strokeLinecap="round">
            <path d="M18 32l8 4M15 44h9M19 56l7-4" />
          </g>
          <path d="M36 16l14 34L64 16h8L58 84h-8L50 62 42 84h-8L28 16h8Z" fill="#fff" stroke="#0f2d3d" strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M36 16l6 22-8-14M64 16l-6 22 8-14" fill="#9be0bc" stroke="#0f2d3d" strokeWidth="2.4" />
          <circle cx="50" cy="56" r="8" fill="#ffd55e" stroke="#0f2d3d" strokeWidth="3" />
          <circle cx="50" cy="56" r="3" fill="#0f2d3d" />
          <Face cx={50} cy={40} scale={0.62} blinkDelay={blinkDelay} />
        </>
      );
    case 'laundry-bag':
      return (
        <>
          <path d="M33 26c-4-7 2-14 10-12 3-4 11-4 14 0 8-2 14 5 10 12Z" fill="#a9d5f0" stroke="#0f2d3d" strokeWidth="3.2" strokeLinejoin="round" />
          <path d="M35 28h30c18 12 22 36 17 48-4 10-16 12-32 12s-28-2-32-12c-5-12-1-36 17-48Z" fill="#fff" stroke="#0f2d3d" strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M32 28c6 6 12-2 18 4 6-6 12 2 18-4" fill="none" stroke="#ffd55e" strokeWidth="4.2" strokeLinecap="round" />
          <path d="M40 31l-7 10M60 31l7 10" stroke="#9be0bc" strokeWidth="4.2" strokeLinecap="round" />
          <circle cx="50" cy="29" r="4.5" fill="#ffd55e" stroke="#0f2d3d" strokeWidth="2.4" />
          <Face cx={50} cy={60} scale={0.92} blinkDelay={blinkDelay} />
        </>
      );
    case 'ironing-board':
      return (
        <>
          <g className="k-steam" fill="none" stroke="#ffd55e" strokeWidth="3.2" strokeLinecap="round">
            <path d="M62 32c-3-6 3-10 0-16M72 30c-3-6 3-10 0-16M82 32c-3-6 3-10 0-16" />
          </g>
          <path d="M32 54l36 28M68 54L32 82" stroke="#0f2d3d" strokeWidth="4" strokeLinecap="round" />
          <circle cx="30" cy="83" r="5" fill="#9be0bc" stroke="#0f2d3d" strokeWidth="3" />
          <circle cx="70" cy="83" r="5" fill="#9be0bc" stroke="#0f2d3d" strokeWidth="3" />
          <path d="M12 48c0-9 10-14 26-14h38a12 12 0 0 1 12 12c0 8-8 10-16 10H24c-7 0-12-3-12-8Z" fill="#fff" stroke="#0f2d3d" strokeWidth="3.4" />
          <Face cx={48} cy={45} scale={0.78} blinkDelay={blinkDelay} />
        </>
      );
    case 'pickup-van':
      return (
        <>
          <g className="k-rays" stroke="#ffd55e" strokeWidth="3.2" strokeLinecap="round">
            <path d="M82 42h10M84 52h10M82 62h8" />
          </g>
          <g className="k-drive">
            <path d="M12 58V44c0-10 7-18 17-18h46a8 8 0 0 1 8 8v38H12Z" fill="#fff" stroke="#0f2d3d" strokeWidth="3.5" strokeLinejoin="round" />
            <path d="M18 44c0-7 4-11 12-11h10v16H18Z" fill="#a9d5f0" stroke="#0f2d3d" strokeWidth="2.8" strokeLinejoin="round" />
            <path d="M51 39l-7 7 5 5 3-3v13h16V48l3 3 5-5-7-7Z" fill="#ffd55e" stroke="#0f2d3d" strokeWidth="2.6" strokeLinejoin="round" />
            <circle cx="29" cy="74" r="9" fill="#9be0bc" stroke="#0f2d3d" strokeWidth="3.2" />
            <circle cx="29" cy="74" r="3" fill="#0f2d3d" />
            <circle cx="67" cy="74" r="9" fill="#9be0bc" stroke="#0f2d3d" strokeWidth="3.2" />
            <circle cx="67" cy="74" r="3" fill="#0f2d3d" />
            <Face cx={32} cy={59} scale={0.62} blinkDelay={blinkDelay} />
          </g>
        </>
      );
  }
};

export const KawaiiIcon: React.FC<KawaiiIconProps> = ({
  name,
  size = 56,
  className = '',
  title,
  interactive = true,
  onClick,
}) => {
  const [pop, setPop] = useState(false);

  const handleClick = (e: React.MouseEvent<HTMLSpanElement>) => {
    if (interactive) {
      setPop(false);
      requestAnimationFrame(() => setPop(true));
      setTimeout(() => setPop(false), 650);
    }
    onClick?.(e);
  };

  // Deterministic blink delay per icon name so neighboring icons don't blink in unison
  const delaySec = ((name.charCodeAt(0) + name.length) % 7) * 0.45;

  return (
    <span
      className={`k-svg ${interactive ? 'is-interactive' : ''} ${pop ? 'is-pop is-happy' : ''} ${className}`}
      style={{ width: size, height: size, display: 'inline-grid', placeItems: 'center' }}
      title={title}
      onClick={handleClick}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <svg viewBox="0 0 100 100" width="100%" height="100%" overflow="visible">
        {renderGraphic(name, `${delaySec.toFixed(2)}s`)}
      </svg>
    </span>
  );
};
