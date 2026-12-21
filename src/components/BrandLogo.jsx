import React from 'react';
import { Link } from 'react-router-dom';

export default function BrandLogo({ variant = 'default', white = false, className = '', linkTo = '/' }) {
  const isCompact = variant === 'compact';

  const content = (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <img
        src={white ? '/assets/ts-logo-mark-white.webp' : '/assets/ts-logo-mark.webp'}
        alt="TS-Advertising logo mark"
        width={430}
        height={316}
        decoding="async"
        className={`${isCompact ? 'h-7' : 'h-8'} w-auto object-contain flex-shrink-0`}
      />
      <span
        className={`${isCompact ? 'h-6' : 'h-7'} w-[1.5px] flex-shrink-0 ${
          white ? 'bg-white/60' : 'bg-[#8D78D6]'
        }`}
        aria-hidden="true"
      />
      <span
        className={`font-logo font-bold uppercase tracking-[0.025em] leading-none ${
          white ? 'text-white' : 'text-brand-primary'
        } ${isCompact ? 'text-[17px]' : 'text-[19px] sm:text-[20px]'}`}
      >
        TS-ADVERTISING
      </span>
    </span>
  );

  if (!linkTo) return content;
  return (
    <Link to={linkTo} className="inline-flex items-center focus:outline-none" aria-label="TS-Advertising Home">
      {content}
    </Link>
  );
}
