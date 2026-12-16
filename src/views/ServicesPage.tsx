'use client';

import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { RouteKey, ServiceItem, SERVICES_LIST } from '../data/pugarchData';
import { ServiceDetailModal } from '../components/ServiceDetailModal';
import { TiltCard } from '../components/TiltCard';

interface ServicesPageProps {
  onNavigate: (route: RouteKey) => void;
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  return (
    <main className="relative z-10 pt-12 pb-24 overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-14">
          <div className="text-xs font-mono font-semibold text-[#5D297D] mb-3">
            Core Engineering Capabilities
          </div>
          <h1
            className="font-display font-extrabold text-3xl sm:text-5xl text-slate-900 tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            End-to-End Digital Product Engineering
          </h1>
          <p className="text-slate-600 text-base sm:text-lg mt-4 leading-relaxed">
            From responsive website engineering and customized web apps to offline-first mobile applications,
            technology consultancy, resource augmentation, and ISO-certified cloud operations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {SERVICES_LIST.map((svc) => (
            <TiltCard
              key={svc.index}
              onClick={() => setSelectedService(svc)}
              className="p-5 sm:p-7 rounded-3xl bg-white border border-slate-200/90 shadow-(--shadow-soft) flex flex-col justify-between h-full cursor-pointer group"
            >
              <div className="tilt-inner flex flex-col justify-between h-full">
                <div>
                  <div
                    className={`text-xs font-mono font-bold tabular-nums ${
                      svc.accent === 'red' ? 'text-[#BC1823]' : 'text-[#5D297D]'
                    }`}
                  >
                    {svc.index}. {svc.category}
                  </div>
                  <h2 className="font-display font-bold text-xl text-slate-900 mt-2 mb-3 group-hover:text-[#5D297D] transition-colors">
                    {svc.title}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">{svc.description}</p>
                  <ul className="space-y-1.5 text-xs text-slate-700 mb-5">
                    {svc.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2
                          className="w-3.5 h-3.5 text-emerald-600 mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2 text-[11px] font-mono text-slate-500">
                  <span className="truncate">{svc.tags.join(' · ')}</span>
                  <span className="text-[#5D297D] font-semibold opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity shrink-0">
                    Details →
                  </span>
                </div>
              </div>
            </TiltCard>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 sm:mt-16 p-6 sm:p-10 rounded-3xl glass-card-elevated flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="font-display font-extrabold text-2xl text-slate-900">
              Need Dedicated Engineering Capacity or Custom Architecture?
            </h2>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              Discuss resource augmentation, custom web/mobile builds, or WhatsApp Business API integration with
              our Nagpur &amp; Mumbai solutions team.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('work')}
              className="px-5 py-3 rounded-xl btn-brand-secondary text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0"
            >
              View Live Prototypes
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="px-5 py-3 rounded-xl btn-brand-primary text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0"
            >
              Request Consultation →
            </button>
          </div>
        </div>
      </div>

      {/* Interactive Service Detail Modal */}
      <ServiceDetailModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onNavigate={onNavigate}
      />
    </main>
  );
}
