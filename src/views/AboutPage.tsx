'use client';

import { Atom, Lightbulb } from 'lucide-react';
import { RouteKey } from '../data/pugarchData';
import { AboutPartnerShowcase } from '../components/AboutPartnerShowcase';
import { SmoothReveal } from '../components/SmoothReveal';

interface AboutPageProps {
  onNavigate?: (route: RouteKey) => void;
}

export function AboutPage(_props: AboutPageProps) {
  return (
    <main className="relative z-10 pt-8 pb-14 sm:pt-10 sm:pb-16 lg:pt-12 lg:pb-24 overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12 lg:space-y-16">
        {/* ABOUT US — Your Technology Partner for the Future */}
        <div className="space-y-6 lg:space-y-8">
          <AboutPartnerShowcase />
        </div>

        {/* MISSION, VISION & VALUES */}
        <section className="pt-10 lg:pt-14 border-t border-slate-200">
          <SmoothReveal>
            <div className="max-w-3xl mx-auto space-y-10 lg:space-y-14 py-2 lg:py-4">
              {/* MISSION */}
              <div className="text-center space-y-4">
                <div className="inline-flex items-center justify-center gap-4">
                  <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-slate-900 uppercase">
                    Mission
                  </h2>
                  <div
                    className="w-12 h-12 rounded-2xl bg-[#F5F0F9] border border-[#B81020]/20 text-[#B81020] flex items-center justify-center shadow-[0_0_24px_rgba(93,41,125,0.22)]"
                    aria-hidden="true"
                  >
                    <Atom className="w-5 h-5" />
                  </div>
                </div>
                <p className="text-slate-600 text-base sm:text-[17px] leading-relaxed max-w-2xl mx-auto">
                  Our mission is to make life of the people around us better and safer through
                  technology and innovation. We strive to create solutions that not only solve
                  problems but also enhance the quality of life for our community and beyond.
                </p>
              </div>

              {/* VISION */}
              <div className="text-center space-y-4">
                <div className="inline-flex items-center justify-center gap-4">
                  <div
                    className="w-12 h-12 rounded-2xl bg-[#F5F0F9] border border-[#B81020]/20 text-[#B81020] flex items-center justify-center shadow-[0_0_24px_rgba(93,41,125,0.22)]"
                    aria-hidden="true"
                  >
                    <Lightbulb className="w-5 h-5" />
                  </div>
                  <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-slate-900 uppercase">
                    Vision
                  </h2>
                </div>
                <p className="text-slate-600 text-base sm:text-[17px] leading-relaxed max-w-2xl mx-auto">
                  Our vision is to be a world leader in technology solution provider to influence
                  growth and development of the people. We envision a future where technology
                  seamlessly integrates with human needs to create unprecedented opportunities for
                  growth.
                </p>
              </div>

              {/* VALUES */}
              <div className="text-center space-y-4">
                <div className="inline-flex items-center justify-center gap-4">
                  <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-slate-900 uppercase">
                    Values
                  </h2>
                  <div
                    className="w-12 h-12 rounded-2xl bg-[#F5F0F9] border border-[#B81020]/20 text-[#B81020] flex items-center justify-center shadow-[0_0_24px_rgba(93,41,125,0.22)]"
                    aria-hidden="true"
                  >
                    <Atom className="w-5 h-5" />
                  </div>
                </div>
                <p className="text-slate-600 text-base sm:text-[17px] leading-relaxed max-w-2xl mx-auto">
                  At the heart of everything we do is a commitment to purposeful innovation,
                  human-centric design, and meaningful impact. We believe in solving real problems
                  through collaboration, empathy, and forward-thinking approach.
                </p>
              </div>
            </div>
          </SmoothReveal>
        </section>
      </div>
    </main>
  );
}
