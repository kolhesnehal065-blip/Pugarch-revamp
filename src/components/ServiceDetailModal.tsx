'use client';

import { useEffect } from 'react';
import { ArrowUpRight, CheckCircle2, Globe, Monitor, Smartphone, X } from 'lucide-react';
import { RouteKey, ServiceItem } from '../data/pugarchData';

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onNavigate: (route: RouteKey) => void;
}

/**
 * Interactive modal displaying a service's dashboard preview, deliverables, and CTA.
 */
export function ServiceDetailModal({ service, onClose, onNavigate }: ServiceDetailModalProps) {
  useEffect(() => {
    if (!service) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [service, onClose]);

  if (!service) return null;

  return (
    <div
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-slide-up"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white border border-zinc-200 shadow-[0_32px_90px_-15px_rgba(0,0,0,0.45)] grid grid-cols-1 md:grid-cols-12"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close service details"
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-zinc-100 hover:bg-zinc-200 border border-zinc-200 text-zinc-700 flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>

        {/* Left Visual Dashboard Preview */}
        <div className="md:col-span-5 bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-800 p-6 sm:p-7 text-white flex flex-col justify-between relative overflow-hidden">
          <div
            className="absolute -right-12 -top-12 w-48 h-48 rounded-full bg-[#6C44D9]/40 blur-2xl pointer-events-none"
            aria-hidden="true"
          />
          <div className="relative z-10 flex items-center justify-between gap-2 text-xs text-zinc-300">
            <span className="inline-flex items-center gap-1.5 font-semibold">
              <Monitor className="w-3.5 h-3.5 text-zinc-400" aria-hidden="true" />
              <span>{service.title} Dashboard</span>
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full bg-white/10 border border-white/15 text-zinc-200">
              <Smartphone className="w-3 h-3" aria-hidden="true" />
              <span>Responsive</span>
            </span>
          </div>

          <div className="relative z-10 my-6 grid grid-cols-2 gap-2.5">
            {service.deliverables.slice(0, 4).map((item, idx) => (
              <div
                key={item}
                className={`p-3 rounded-xl border ${
                  idx === 0
                    ? 'bg-gradient-to-br from-[#6C44D9]/70 to-indigo-600/50 border-purple-400/40'
                    : 'bg-white/5 border-white/10'
                }`}
              >
                <div className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider">
                  Module 0{idx + 1}
                </div>
                <div className="text-xs font-medium text-white mt-1 line-clamp-2">
                  {item}
                </div>
              </div>
            ))}
          </div>

          <div className="relative z-10 flex flex-wrap gap-1.5">
            {service.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-mono text-zinc-200"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Right Text Data Panel */}
        <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div>
            <div
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold ${
                service.accent === 'red'
                  ? 'bg-[#FDF2F3] text-[#6C44D9]'
                  : 'bg-[#F5F0F9] text-[#6C44D9]'
              }`}
            >
              <Globe className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {service.index} · {service.category}
              </span>
            </div>

            <h3
              id="service-modal-title"
              style={{ fontFamily: 'var(--font-jakarta), Georgia, serif' }}
              className="text-2xl sm:text-3xl font-light text-zinc-950 mt-3 tracking-[-0.02em]"
            >
              {service.title}
            </h3>

            <p className="text-sm sm:text-base text-zinc-600 mt-3 leading-relaxed">
              {service.description}
            </p>

            <ul className="mt-5 space-y-2.5">
              {service.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-zinc-700"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-[#6C44D9] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-zinc-200 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                onClose();
                onNavigate('contact');
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#6C44D9] to-[#6C44D9] hover:opacity-95 text-white text-xs font-semibold transition-all cursor-pointer"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-full bg-zinc-100 hover:bg-zinc-200 text-zinc-700 text-xs font-semibold transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
