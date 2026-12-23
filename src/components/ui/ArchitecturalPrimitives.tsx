'use client';

import React from 'react';

/* -------------------------------------------------------------------------- */
/* EyebrowBadge (Pill & Editorial Variants)                                   */
/* -------------------------------------------------------------------------- */

interface EyebrowBadgeProps {
  children: React.ReactNode;
  variant?: 'pill' | 'editorial';
  className?: string;
}

export function EyebrowBadge({
  children,
  variant = 'pill',
  className = '',
}: EyebrowBadgeProps) {
  if (variant === 'editorial') {
    return (
      <div className={`inline-flex flex-col gap-2 ${className}`}>
        <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#4B5563]">
          {children}
        </span>
        <span className="w-10 h-px bg-[#111315]/25" aria-hidden="true" />
      </div>
    );
  }

  return (
    <div
      className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/75 backdrop-blur-md border border-[#111315]/12 shadow-sm text-[11px] font-semibold uppercase tracking-[0.16em] text-[#111315] whitespace-nowrap ${className}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-[#111315]" aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* ArchitecturalButton (Primary Obsidian & Secondary Frosted Pills)           */
/* -------------------------------------------------------------------------- */

interface ArchitecturalButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
  arrow?: 'right' | 'down';
  children: React.ReactNode;
}

export function ArchitecturalButton({
  variant = 'primary',
  arrow = 'right',
  children,
  className = '',
  type = 'button',
  ...props
}: ArchitecturalButtonProps) {
  const isPrimary = variant === 'primary';
  const arrowChar = arrow === 'down' ? '↓' : '→';

  return (
    <button
      type={type}
      className={`group inline-flex items-center gap-3 px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer whitespace-nowrap ${
        isPrimary
          ? 'bg-[#111315] text-white shadow-[0_14px_30px_-10px_rgba(11, 12, 14,0.45)] hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-10px_rgba(11, 12, 14,0.55)]'
          : 'bg-white/65 backdrop-blur-md border border-[#111315]/18 text-[#111315] hover:bg-white/85 hover:-translate-y-0.5'
      } ${className}`}
      {...props}
    >
      <span>{children}</span>
      <span
        aria-hidden="true"
        className={`w-6 h-6 rounded-full flex items-center justify-center text-xs transition-transform duration-300 group-hover:translate-x-0.5 ${
          isPrimary
            ? 'bg-white text-[#111315]'
            : 'border border-[#111315]/25 text-[#111315]'
        }`}
      >
        {arrowChar}
      </span>
    </button>
  );
}

/* -------------------------------------------------------------------------- */
/* GlassCard (Frosted & Obsidian Variants)                                    */
/* -------------------------------------------------------------------------- */

interface GlassCardProps {
  variant?: 'frosted' | 'obsidian';
  children: React.ReactNode;
  className?: string;
}

export function GlassCard({
  variant = 'frosted',
  children,
  className = '',
}: GlassCardProps) {
  return (
    <div
      className={`rounded-2xl p-7 md:p-9 transition-all duration-300 hover:-translate-y-1.5 ${
        variant === 'obsidian'
          ? 'obsidian-surface text-white'
          : 'glass-surface text-[#111315]'
      } ${className}`}
    >
      {children}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* ScrollCue                                                                  */
/* -------------------------------------------------------------------------- */

export function ScrollCue({ label = 'Scroll to explore' }: { label?: string }) {
  return (
    <div className="flex flex-col items-center gap-2 pointer-events-none select-none">
      <div className="w-5 h-8 rounded-full border border-[#525866]/55 flex justify-center pt-1.5">
        <span className="w-1 h-2 rounded-full bg-[#525866]/80 animate-bounce" />
      </div>
      <span className="text-[11px] font-medium tracking-wide text-[#525866]">
        {label}
      </span>
    </div>
  );
}
