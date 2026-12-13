import { useRef } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { LIVE_PROJECTS, PrototypeKey, RouteKey } from '../data/pugarchData';
import { ProductShowcases } from '../components/ProductShowcases';
import { SmoothReveal } from '../components/SmoothReveal';
import { TiltCard } from '../components/TiltCard';

interface WorkPageProps {
  activeProto?: PrototypeKey;
  onSelectPrototype: (proto: PrototypeKey) => void;
  onNavigate: (route: RouteKey) => void;
}

export function WorkPage({ onSelectPrototype, onNavigate }: WorkPageProps) {
  const liveProjectsScrollRef = useRef<HTMLDivElement>(null);

  const scrollLiveProjects = (direction: 'left' | 'right') => {
    const container = liveProjectsScrollRef.current;
    if (!container) return;
    const scrollAmount = Math.max(container.clientWidth * 0.75, 320);
    container.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  };

  return (
    <main className="relative z-10 pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Detailed Product Showcases: Facility & Field Management Solutions */}
        <section>
          <SmoothReveal>
            <ProductShowcases
              onOpenSandbox={(key) => {
                onSelectPrototype(key);
                onNavigate('contact');
              }}
              onNavigate={onNavigate}
              sectionLabel="Featured Company Products"
            />
          </SmoothReveal>
        </section>

        {/* Live Deployed Projects & Client Portals */}
        <section className="mt-20 pt-16 border-t border-slate-200/80 space-y-8" aria-labelledby="live-projects-heading">
          <SmoothReveal className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <div className="text-xs font-mono font-bold text-[#BC1823]">
                  Production Web &amp; Enterprise Portals
                </div>
                <h2
                  id="live-projects-heading"
                  className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900 mt-1"
                  style={{ textWrap: 'balance' }}
                >
                  Live Projects Built by PugArch
                </h2>
              </div>
              <div className="flex items-end gap-4">
                <p className="text-xs text-slate-500 max-w-md">
                  Explore live client websites, land-record portals, SHG marketplaces, and field management deployments engineered by our team.
                </p>
                <div className="hidden sm:flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => scrollLiveProjects('left')}
                    aria-label="Scroll projects left"
                    className="w-9 h-9 rounded-full bg-white border border-slate-200 text-slate-700 hover:border-[#5D297D] hover:text-[#5D297D] shadow-2xs flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollLiveProjects('right')}
                    aria-label="Scroll projects right"
                    className="w-9 h-9 rounded-full bg-white border border-slate-200 text-slate-700 hover:border-[#5D297D] hover:text-[#5D297D] shadow-2xs flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            <div
              ref={liveProjectsScrollRef}
              className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 items-stretch"
            >
              {LIVE_PROJECTS.map((project) => (
                <TiltCard
                  key={project.id}
                  className="flex-none w-[85vw] sm:w-[360px] lg:w-[390px] snap-start rounded-3xl bg-white border border-slate-200/90 hover:border-blue-300 shadow-(--shadow-soft) overflow-hidden flex flex-col justify-between transition-colors"
                >
                  <div>
                    <div
                      className={`h-1.5 w-full ${
                        project.accent === 'red'
                          ? 'bg-gradient-to-r from-[#BC1823] to-amber-500'
                          : 'bg-gradient-to-r from-[#5D297D] to-cyan-500'
                      }`}
                    />
                    <div className="p-6 space-y-3">
                      <div className="flex items-center justify-between gap-2 text-[11px] font-mono tabular-nums">
                        <span
                          className={`font-semibold ${
                            project.accent === 'red' ? 'text-[#BC1823]' : 'text-[#5D297D]'
                          }`}
                        >
                          {project.index} · {project.category}
                        </span>
                        <span className="text-slate-400">LIVE</span>
                      </div>
                      <div>
                        <h3 className="font-display font-extrabold text-lg text-slate-900">
                          {project.name}
                        </h3>
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-mono text-[#5D297D] hover:underline mt-0.5 break-all"
                        >
                          <span>{project.domain}</span>
                          <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        </a>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">{project.description}</p>
                    </div>
                  </div>
                  <div className="px-6 py-4 bg-slate-50/80 border-t border-slate-100 flex items-center justify-between gap-2.5">
                    <span className="text-[11px] font-mono text-slate-500">Production Deployment</span>
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        project.accent === 'red'
                          ? 'bg-[#BC1823] hover:bg-[#E51922]'
                          : 'bg-[#5D297D] hover:bg-[#3F1A57]'
                      }`}
                    >
                      <span>Visit Project</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </TiltCard>
              ))}
            </div>

            {/* Balanced Full-Width Inquiry Card */}
            <TiltCard className="rounded-3xl bg-slate-50/90 border border-slate-200 shadow-(--shadow-soft) p-7 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="space-y-2 max-w-xl">
                <div className="text-xs font-mono font-bold text-[#5D297D]">
                  End-to-End Web &amp; Portal Delivery
                </div>
                <h3 className="font-display font-extrabold text-xl sm:text-2xl text-slate-900">
                  Launch Your Next Enterprise Website or Portal With PugArch
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  From custom website development to spatial GIS systems and SHG e-procurement platforms, our Nagpur &amp; Mumbai teams build and maintain production web applications.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#BC1823] to-[#5D297D] text-white text-xs font-semibold shadow-sm hover:opacity-95 transition-opacity cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-center"
              >
                Discuss Your Project →
              </button>
            </TiltCard>
          </SmoothReveal>
        </section>
      </div>
    </main>
  );
}
