import React from 'react';

export default function SectionEyebrow({ text, centered = false, className = '' }) {
  if (centered) {
    return (
      <div className={`inline-flex items-center justify-center gap-4 ${className}`}>
        <span className="h-[1.5px] w-12 bg-brand-primary/65" />
        <span className="section-eyebrow">{text}</span>
        <span className="h-[1.5px] w-12 bg-brand-primary/65" />
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <span className="section-eyebrow">{text}</span>
      <span className="h-[1.5px] w-12 bg-brand-primary/65" />
    </div>
  );
}
