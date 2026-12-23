'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { BLOG_POSTS, BlogArticle, RouteKey } from '../data/pugarchData';

interface BlogsPageProps {
  onNavigate: (route: RouteKey) => void;
}

const ARCHITECTURAL_EASE = [0.22, 1, 0.36, 1] as const;

const FLOATING_CUBES = [
  {
    id: 'cube-tl',
    className: 'top-[12%] left-[4%] w-7 h-7 rounded-md',
    animate: { y: [0, -14, 0], rotate: [12, 24, 12] },
    duration: 11,
  },
  {
    id: 'cube-tr',
    className: 'top-[16%] right-[5%] w-9 h-9 rounded-lg',
    animate: { y: [0, 16, 0], rotate: [-15, -28, -15] },
    duration: 13,
  },
  {
    id: 'cube-ml',
    className: 'top-[54%] left-[2.5%] w-5 h-5 rounded-sm',
    animate: { y: [0, 12, 0], rotate: [45, 60, 45] },
    duration: 9.5,
  },
  {
    id: 'cube-mr',
    className: 'top-[60%] right-[3%] w-6 h-6 rounded-md',
    animate: { y: [0, -12, 0], rotate: [-20, -8, -20] },
    duration: 10.5,
  },
  {
    id: 'cube-bl',
    className: 'bottom-[10%] left-[8%] w-8 h-8 rounded-lg',
    animate: { y: [0, -10, 0], rotate: [18, 6, 18] },
    duration: 12,
  },
];

function formatExcerpt(summary: string): string {
  return summary.replace(
    'TECHNOLOGY AND CHILD SAFETY MANAGEMENT.',
    'Technology and Child Safety Management.'
  );
}

export function BlogsPage({ onNavigate: _onNavigate }: BlogsPageProps) {
  const [activeArticle, setActiveArticle] = useState<BlogArticle | null>(null);
  const [logoError, setLogoError] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const ribbonY = useTransform(scrollYProgress, [0, 1], [-28, 28]);

  useEffect(() => {
    if (!activeArticle) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveArticle(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeArticle]);

  return (
    <main
      ref={sectionRef}
      id="blogs"
      className="relative z-10 min-h-[calc(100svh-5rem)] flex flex-col overflow-hidden bg-gradient-to-b from-[#D5DAE2] via-[#E1E5EC] to-[#CFD5DF] text-[#111315] antialiased"
    >
      {/* Full-Width Architectural Hero Banner (matching Our Story style) */}
      <section className="relative w-full h-[clamp(18rem,32vh,24rem)] flex items-center justify-center overflow-hidden bg-[#111315]">
        <img
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=80"
          alt="Modern architectural glass facade"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center grayscale opacity-55 scale-105 select-none pointer-events-none"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#111315]/75 via-[#111315]/60 to-[#111315]/85"
          aria-hidden="true"
        />

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: ARCHITECTURAL_EASE }}
          className="relative z-10 text-center flex flex-col items-center px-6"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-white/10 backdrop-blur-md border border-white/15 rounded-full mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-white" aria-hidden="true" />
            <span className="text-[11px] uppercase tracking-[0.14em] font-semibold text-white/80">
              INSIGHTS &amp; ARTICLES
            </span>
          </div>

          <h1 className="font-display font-bold text-[clamp(2.4rem,4.8vw,4.5rem)] tracking-[-0.04em] leading-[1.03]">
            <span className="text-white">Our </span>
            <span className="text-white/55">Blogs.</span>
          </h1>

          <p className="text-white/75 text-[clamp(0.95rem,1.15vw,1.15rem)] mt-3 max-w-2xl">
            Field engineering notes, operational insights, and perspectives on modern software systems.
          </p>
        </motion.div>
      </section>

      {/* Cards Section with Architectural Depth */}
      <div className="relative flex-1 flex flex-col justify-center py-[clamp(3rem,6vh,5rem)] px-[clamp(1.5rem,4.5vw,5rem)]">
      {/* Background Architectural Depth Layer */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {/* Subtle architectural perspective/horizon grid */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(17, 19, 21, 0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(17, 19, 21, 0.035) 1px, transparent 1px)',
            backgroundSize: '72px 72px',
          }}
        />

        {/* Translucent silver-white curved ribbon / sine-wave track with scroll parallax */}
        <motion.svg
          style={shouldReduceMotion ? undefined : { y: ribbonY }}
          viewBox="0 0 1440 420"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[125%] max-w-none h-auto opacity-75"
        >
          <path
            d="M-80 260C180 120 420 360 720 210C1020 60 1260 300 1520 150"
            stroke="url(#silverRibbon)"
            strokeWidth="56"
            strokeLinecap="round"
          />
          <defs>
            <linearGradient id="silverRibbon" x1="-80" y1="210" x2="1520" y2="210" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="rgba(255, 255, 255,0)" />
              <stop offset="30%" stopColor="rgba(255, 255, 255,0.55)" />
              <stop offset="70%" stopColor="rgba(255, 255, 255,0.45)" />
              <stop offset="100%" stopColor="rgba(255, 255, 255,0)" />
            </linearGradient>
          </defs>
        </motion.svg>

        {/* Matte charcoal floating 3D cubes/slabs around outer margins */}
        {FLOATING_CUBES.map((cube) => (
          <motion.div
            key={cube.id}
            className={`hidden md:block absolute bg-gradient-to-br from-[#2D3238] to-[#1A1D21] shadow-[0_12px_24px_-8px_rgba(17, 19, 21,0.28)] border border-white/10 ${cube.className}`}
            animate={shouldReduceMotion ? undefined : cube.animate}
            transition={{
              duration: cube.duration,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 w-full max-w-[min(92vw,1360px)] mx-auto">
        {/* Frosted Glass Blog Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[clamp(1rem,1.6vw,1.75rem)] items-stretch">
          {BLOG_POSTS.map((post, idx) => {
            const indexLabel = String(idx + 1).padStart(2, '0');
            return (
              <motion.article
                key={post.id}
                onClick={() => setActiveArticle(post)}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 32, scale: 0.985 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.75,
                  delay: shouldReduceMotion ? 0 : idx * 0.1,
                  ease: ARCHITECTURAL_EASE,
                }}
                whileHover={shouldReduceMotion ? undefined : { y: -6 }}
                className="group relative overflow-hidden rounded-2xl bg-white/75 backdrop-blur-md border border-[#111315]/[0.08] hover:border-[#111315]/[0.22] shadow-[0_8px_28px_-12px_rgba(17, 19, 21,0.08)] hover:shadow-[0_20px_44px_-16px_rgba(17, 19, 21,0.16)] flex flex-col cursor-pointer transition-[border-color,box-shadow] duration-500"
              >
                {/* Animated hairline #111315 top bar */}
                <div
                  className="absolute top-0 left-0 right-0 h-[2px] bg-[#111315] scale-x-0 origin-left group-hover:scale-x-100 group-focus-within:scale-x-100 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] z-20"
                  aria-hidden="true"
                />

                {/* Top Visual Media Header (Monochrome-to-Color Reveal) */}
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-gradient-to-br from-[#F4F5F7] to-[#E5E7EB] border-b border-[#111315]/[0.06] flex items-center justify-center p-6">
                  {/* Soft diagonal specular glass sheen sweep on hover */}
                  <div
                    className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] bg-gradient-to-r from-transparent via-white/45 to-transparent skew-x-[-20deg]"
                    aria-hidden="true"
                  />

                  {!logoError ? (
                    <img
                      src="/assets/aistudio/image_1b6b2826.png"
                      alt="PugArch"
                      referrerPolicy="no-referrer"
                      onError={() => setLogoError(true)}
                      className="h-16 sm:h-20 w-auto object-contain select-none pointer-events-none grayscale opacity-70 contrast-110 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 group-focus-within:grayscale-0 group-focus-within:opacity-100 group-focus-within:scale-105"
                    />
                  ) : (
                    <span className="font-display font-extrabold text-3xl tracking-tight text-[#111315] opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500">
                      PugArch
                    </span>
                  )}
                </div>

                {/* Card Body (Left-aligned throughout) */}
                <div className="p-6 sm:p-7 flex flex-col flex-1 text-left">
                  {/* Subtle top meta row */}
                  <div className="flex items-center justify-between gap-3">
                    <span className="bg-[#111315]/[0.05] text-[#4B5563] text-[11px] font-medium px-2.5 py-1 rounded-full">
                      {post.category}
                    </span>
                    <span className="tabular-nums text-xs font-medium text-[#6B7280]">
                      {indexLabel}
                    </span>
                  </div>

                  <h2 className="font-display text-[18px] lg:text-[19px] font-semibold tracking-[-0.02em] leading-[1.3] text-[#111315] mt-3">
                    {post.title}
                  </h2>

                  <p className="text-[13.5px] lg:text-[14px] leading-[1.55] text-[#4B5563] mt-2.5 line-clamp-4">
                    {formatExcerpt(post.summary)}
                  </p>

                  {/* Card Footer */}
                  <div className="mt-auto pt-5 flex items-center justify-between border-t border-[#111315]/[0.06]">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveArticle(post);
                      }}
                      className="inline-flex items-center gap-2 text-[13.5px] font-medium text-[#111315] cursor-pointer focus:outline-none"
                    >
                      <span>Read More</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1.5" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Centered Pill CTA */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, delay: 0.2, ease: ARCHITECTURAL_EASE }}
          className="mt-10 flex justify-center"
        >
          <button
            type="button"
            onClick={() => setActiveArticle(BLOG_POSTS[0] ?? null)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#111315] text-white hover:bg-[#272B30] text-[13.5px] font-medium tracking-[-0.01em] transition-colors duration-300 cursor-pointer shadow-[0_8px_20px_-8px_rgba(17, 19, 21,0.35)]"
          >
            <span>View All Articles</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>
      </div>
      </div>

      {/* Article Reader Modal */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-50 bg-[#111315]/45 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="blog-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveArticle(null);
          }}
        >
          <div className="bg-white text-[#111315] rounded-2xl border border-[#111315]/10 shadow-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#111315]/10">
              <div>
                <div className="text-xs font-mono text-[#6B7280]">
                  <span className="text-[#111315] font-semibold">{activeArticle.category}</span> ·{' '}
                  {activeArticle.date} · {activeArticle.readTime}
                </div>
                <h3
                  id="blog-modal-title"
                  className="font-display font-bold text-2xl text-[#111315] mt-2 leading-tight tracking-[-0.02em]"
                >
                  {activeArticle.title}
                </h3>
                <div className="text-xs text-[#6B7280] mt-1.5">By {activeArticle.author}</div>
              </div>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Close article"
                className="p-2 rounded-xl bg-[#F4F5F7] hover:bg-[#E5E7EB] text-[#111315] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="py-6 space-y-4 text-[15px] text-[#4B5563] leading-[1.75]">
              {activeArticle.body.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="pt-4 border-t border-[#111315]/10 flex items-center justify-between gap-4">
              <div className="text-xs font-mono text-[#6B7280]">{activeArticle.tags.join(' · ')}</div>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="px-4 py-2 rounded-xl bg-[#111315] hover:bg-[#272B30] text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
