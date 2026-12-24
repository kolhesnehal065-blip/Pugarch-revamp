'use client';

import { useEffect } from 'react';
import { X } from 'lucide-react';
import { ROUTE_META, RouteKey } from '../data/pugarchData';

interface PageExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  onDownloadPage: (route: RouteKey) => void;
}

export function PageExportModal({ isOpen, onClose, onDownloadPage }: PageExportModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const exportKeys: RouteKey[] = [
    'home',
    'about',
    'services',
    'work',
    'blogs',
    'careers',
    'contact',
    'terms',
    'privacy',
    'whatsapp-policy',
  ];

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/55 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="export-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-2xl w-full p-6 sm:p-8 relative max-h-[90vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-slate-100">
          <div>
            <div className="text-xs font-mono font-semibold text-[#A61E2A]">
              Multi-File Architecture Export
            </div>
            <h3 id="export-modal-title" className="font-display font-extrabold text-xl sm:text-2xl text-slate-900 mt-1">
              Download Separate Standalone HTML Pages
            </h3>
            <p className="text-xs text-slate-500 mt-1.5">
              Export any portal view below as its own standalone{' '}
              <code className="text-[#A61E2A] font-mono">.html</code> document with official PugArch
              branding.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close export modal"
            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-5">
          {exportKeys.map((key) => {
            const meta = ROUTE_META[key];
            const isLegal = key === 'terms' || key === 'privacy';
            const isWhatsapp = key === 'whatsapp-policy';

            return (
              <button
                key={key}
                type="button"
                onClick={() => onDownloadPage(key)}
                className="flex items-center justify-between p-3.5 rounded-2xl border border-slate-200 hover:border-[#A61E2A] hover:bg-slate-50 text-left transition-colors cursor-pointer group"
              >
                <div className="min-w-0 pr-2">
                  <div className="font-semibold text-xs text-slate-900 truncate">{meta.label}</div>
                  <div className="font-mono text-[11px] text-slate-500 truncate">{meta.filename}</div>
                </div>
                <span
                  className={`text-xs font-mono font-semibold whitespace-nowrap shrink-0 transition-transform group-hover:translate-y-0.5 ${
                    isWhatsapp
                      ? 'text-emerald-700'
                      : isLegal
                        ? 'text-[#A61E2A]'
                        : 'text-[#A61E2A]'
                  }`}
                >
                  Download ↓
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
