'use client';

import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ArrowUpRight, CheckCircle2, Globe, Monitor, Smartphone, X } from 'lucide-react';
import { RouteKey, ServiceItem } from '../data/pugarchData';

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onNavigate: (route: RouteKey) => void;
}

/**
 * Interactive modal displaying a service's dashboard preview, deliverables, and CTA.
 * Portaled to `document.body` so it always stacks above the sticky header and footer,
 * while locking background page scroll (both native and Lenis).
 */
export function ServiceDetailModal({ service, onClose, onNavigate }: ServiceDetailModalProps) {
  useEffect(() => {
    if (!service) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    const html = document.documentElement;
    const body = document.body;
    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = body.style.overflow;
    const prevHtmlOverscroll = html.style.overscrollBehavior;
    const prevBodyOverscroll = body.style.overscrollBehavior;

    html.style.overflow = 'hidden';
    body.style.overflow = 'hidden';
    html.style.overscrollBehavior = 'none';
    body.style.overscrollBehavior = 'none';
    window.dispatchEvent(new Event('pugarch:scroll-lock'));

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
      html.style.overscrollBehavior = prevHtmlOverscroll;
      body.style.overscrollBehavior = prevBodyOverscroll;
      window.dispatchEvent(new Event('pugarch:scroll-unlock'));
    };
  }, [service, onClose]);

  if (!service || typeof document === 'undefined') return null;

  return createPortal(
    <div
      data-lenis-prevent
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      className="fixed inset-0 z-[80] bg-slate-950/65 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overscroll-contain touch-none font-sans animate-fade-slide-up"
    >
      <div
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl max-h-[90dvh] overflow-y-auto overscroll-contain touch-pan-y rounded-3xl bg-white border border-slate-200 shadow-2xl grid grid-cols-1 md:grid-cols-12"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close service details"
          className="absolute top-3.5 right-3.5 z-20 w-10 h-10 rounded-full bg-white/95 hover:bg-slate-100 border border-slate-200 shadow-sm text-slate-700 flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>

        {/* Left Visual Dashboard Preview */}
        <div className="md:col-span-5 bg-gradient-to-br from-[#140A24] via-[#261147] to-[#3F1A57] p-6 sm:p-7 text-white flex flex-col justify-between relative overflow-hidden">
          <div
            className="absolute -right-12 -top-12 w-48 h-48 rounded-full bg-[#B81020]/40 blur-2xl pointer-events-none"
            aria-hidden="true"
          />
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 pr-12 md:pr-0 text-xs text-purple-200/90">
            <span className="inline-flex items-center gap-1.5 font-semibold min-w-0">
              <Monitor className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span className="truncate">{service.title} Dashboard</span>
            </span>
            <span className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-white/10 border border-white/15 shrink-0">
              <Smartphone className="w-3 h-3" aria-hidden="true" />
              <span>Responsive</span>
            </span>
          </div>

          <div className="relative z-10 my-6 grid grid-cols-2 gap-2.5">
            {service.deliverables.slice(0, 4).map((item, idx) => (
              <div
                key={item}
                className="group relative overflow-hidden p-3 rounded-xl border bg-white/5 border-white/10 hover:border-purple-400/50 transition-colors duration-300"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#B81020]/70 to-indigo-600/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />
                <div className="relative z-10 text-xs text-purple-200/80 font-medium tabular-nums group-hover:text-white/90 transition-colors duration-300">
                  Module 0{idx + 1}
                </div>
                <div className="relative z-10 text-xs font-semibold text-white mt-1 line-clamp-2">
                  {item}
                </div>
              </div>
            ))}
          </div>

          <div className="relative z-10 flex flex-wrap gap-1.5">
            {service.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-md bg-white/10 border border-white/15 text-xs font-medium text-purple-100"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Right Text Data Panel */}
        <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div>
            <div className="md:pr-12">
              <div
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold tabular-nums ${
                  service.accent === 'red'
                    ? 'bg-[#FDF2F3] text-[#B81020]'
                    : 'bg-[#F5F0F9] text-[#B81020]'
                }`}
              >
                <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  {service.index} · {service.category}
                </span>
              </div>
            </div>

            <h3
              id="service-modal-title"
              style={{ fontFamily: 'var(--font-jakarta), Georgia, serif' }}
              className="font-light text-2xl sm:text-3xl text-slate-900 mt-3 tracking-[-0.02em]"
            >
              {service.title}
            </h3>

            <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
              {service.description}
            </p>

            <ul className="mt-5 space-y-2.5">
              {service.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-slate-700"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-[#B81020] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                onClose();
                onNavigate('contact');
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#B81020] to-[#B81020] hover:opacity-95 text-white text-xs font-semibold transition-all cursor-pointer"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
