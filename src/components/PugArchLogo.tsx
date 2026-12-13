'use client';

import { useState } from 'react';

interface PugArchLogoProps {
  variant?: 'header' | 'footer';
  showSubtitle?: boolean;
}

export function PugArchLogo({ variant = 'header', showSubtitle = false }: PugArchLogoProps) {
  const [imgError, setImgError] = useState(false);
  const isFooter = variant === 'footer';

  return (
    <span className="inline-flex items-center gap-3 group shrink-0">
      <span
        className={`relative overflow-hidden rounded-xl flex items-center justify-center transition-transform duration-200 group-hover:scale-[1.03] ${
          isFooter
            ? 'bg-white px-2.5 py-1 shadow-md h-12 w-36'
            : 'bg-white h-12 w-36'
        }`}
      >
        {!imgError ? (
          <img
            src="/assets/aistudio/image_1b6b2826.png"
            alt="PugArch Technology Pvt. Ltd."
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-contain scale-[1.32] object-center select-none"
          />
        ) : (
          <span className="font-display font-extrabold text-[21px] tracking-tight leading-none flex items-center whitespace-nowrap">
            <span className="text-[#BC1823]">Pug</span>
            <span className="text-[#5D297D]">Arch</span>
          </span>
        )}
      </span>
      {showSubtitle && (
        <span
          className={`text-[11px] font-mono font-semibold tracking-wide whitespace-nowrap ${
            isFooter ? 'text-slate-300' : 'text-slate-600'
          }`}
        >
          Technology Pvt. Ltd.
        </span>
      )}
    </span>
  );
}
