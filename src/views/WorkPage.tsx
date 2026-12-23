'use client';

import { PrototypeKey, RouteKey } from '../data/pugarchData';
import { ProductsJourney } from '../components/products/ProductsJourney';

interface WorkPageProps {
  activeProto?: PrototypeKey;
  onSelectPrototype: (proto: PrototypeKey) => void;
  onNavigate: (route: RouteKey) => void;
}

export function WorkPage({ onNavigate }: WorkPageProps) {
  return (
    <main className="relative z-10 overflow-x-clip">
      <ProductsJourney onNavigate={onNavigate} />
    </main>
  );
}
