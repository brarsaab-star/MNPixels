import { useState } from 'react';
import { COMPANY } from '../data/company';

interface BrandLogoProps {
  variant?: 'header' | 'footer' | 'showcase';
  className?: string;
}

/**
 * Renders the official uploaded MNPixels logo artwork verbatim without
 * redrawing, recoloring, stretching, or modifying a single pixel.
 *
 * The source file is 2000x2000 on a #F8F8F6 canvas with the full lockup
 * occupying x: 420..1580 (w=1160) and y: 678..1450 (h=772).
 * Framing that exact rectangle removes excess blank margin while keeping
 * natural aspect ratio (1160 / 772 = 1.5026) completely intact.
 */
export function BrandLogo({ variant = 'header', className = '' }: BrandLogoProps) {
  const [failed, setFailed] = useState(false);

  const sizeClass =
    variant === 'header'
      ? 'w-[78px] h-[52px]'
      : variant === 'footer'
        ? 'w-[120px] h-[80px]'
        : 'w-[180px] h-[120px]';

  if (failed) {
    return (
      <span
        className={`inline-flex items-center font-display font-bold tracking-tight text-[#0F172A] ${className}`}
      >
        MNPixels LLP
      </span>
    );
  }

  return (
    <span
      className={`relative block overflow-hidden shrink-0 select-none ${sizeClass} ${className}`}
    >
      <img
        src={COMPANY.logoPath}
        alt="MNPixels LLP official logo"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        draggable={false}
        className="absolute max-w-none pointer-events-none mix-blend-multiply"
        style={{
          width: '172.4138%',
          height: 'auto',
          left: '-36.2069%',
          top: '-87.8238%',
        }}
      />
    </span>
  );
}
