import { Atom, Lightbulb } from 'lucide-react';
import { SmoothReveal } from './SmoothReveal';

export function MissionVisionValues() {
  return (
    <section className="pt-14 border-t border-slate-200">
      <SmoothReveal>
        <div className="max-w-3xl mx-auto space-y-14 py-4">
          {/* MISSION */}
          <div className="text-center space-y-4">
            <div className="inline-flex items-center justify-center gap-4">
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-slate-900 uppercase">
                Mission
              </h2>
              <div
                className="w-12 h-12 rounded-2xl bg-[#F5F0F9] border border-[#5D297D]/20 text-[#5D297D] flex items-center justify-center shadow-[0_0_24px_rgba(93,41,125,0.22)]"
                aria-hidden="true"
              >
                <Atom className="w-5 h-5" />
              </div>
            </div>
            <p className="text-slate-600 text-base sm:text-[17px] leading-relaxed max-w-2xl mx-auto">
              Our mission is to make life of the people around us better and safer through
              technology and innovation. We strive to create solutions that not only solve problems
              but also enhance the quality of life for our community and beyond.
            </p>
          </div>

          {/* VISION */}
          <div className="text-center space-y-4">
            <div className="inline-flex items-center justify-center gap-4">
              <div
                className="w-12 h-12 rounded-2xl bg-[#F5F0F9] border border-[#5D297D]/20 text-[#5D297D] flex items-center justify-center shadow-[0_0_24px_rgba(93,41,125,0.22)]"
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
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-slate-600 uppercase">
                Values
              </h2>
              <div
                className="w-12 h-12 rounded-2xl bg-[#F5F0F9] border border-[#5D297D]/20 text-[#5D297D] flex items-center justify-center shadow-[0_0_24px_rgba(93,41,125,0.22)]"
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
  );
}
