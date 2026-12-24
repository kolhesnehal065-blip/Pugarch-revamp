'use client';

import { PrototypeKey, RouteKey } from '../data/pugarchData';
import { ProductShowcases } from '../components/ProductShowcases';
import { SmoothReveal } from '../components/SmoothReveal';

interface WorkPageProps {
  activeProto?: PrototypeKey;
  onSelectPrototype: (proto: PrototypeKey) => void;
  onNavigate: (route: RouteKey) => void;
}

export function WorkPage({ onSelectPrototype, onNavigate }: WorkPageProps) {
  return (
    <main className="relative z-10 pt-8 sm:pt-12 pb-16 sm:pb-24 overflow-x-clip">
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
      </div>
    </main>
  );
}
