'use client';

import { HomeContactSection } from '../components/HomeContactSection';
import { SmoothReveal } from '../components/SmoothReveal';

export function TalkToUsPage() {
  return (
    <main className="relative z-10 py-16 sm:py-24">
      <SmoothReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <HomeContactSection />
      </SmoothReveal>
    </main>
  );
}
