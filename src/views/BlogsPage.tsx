'use client';

import { useEffect, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { BLOG_POSTS, BlogArticle, RouteKey } from '../data/pugarchData';
import { SmoothReveal } from '../components/SmoothReveal';

interface BlogsPageProps {
  onNavigate: (route: RouteKey) => void;
}

export function BlogsPage({ onNavigate: _onNavigate }: BlogsPageProps) {
  const [activeArticle, setActiveArticle] = useState<BlogArticle | null>(null);
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    if (!activeArticle) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveArticle(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeArticle]);

  return (
    <main className="relative z-10 min-h-[calc(100vh-5rem)] pt-14 pb-24 bg-[#FAF7F2] text-[#1A1115]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SmoothReveal>
          <div className="text-center mb-12 space-y-2">
            <div className="text-xs font-mono font-semibold uppercase tracking-wider text-[#5F1536]">
              Insights &amp; Articles
            </div>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#1A1115] tracking-tight">
              Blogs
            </h1>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 items-stretch">
            {BLOG_POSTS.map((post, idx) => {
              const isFeatured = idx === 1;
              return (
                <article
                  key={post.id}
                  onClick={() => setActiveArticle(post)}
                  className={`group relative overflow-hidden rounded-3xl bg-[#FFFDF9] p-7 flex flex-col justify-between cursor-pointer transition-all duration-300 border hover-lift ${
                    isFeatured
                      ? 'border-[#5F1536]/45 shadow-(--shadow-elevated) hover:border-[#5F1536]/75'
                      : 'border-[#D8C79F]/80 shadow-(--shadow-soft) hover:border-[#5F1536]/45'
                  }`}
                >
                  <div
                    className={`absolute top-0 left-0 right-0 h-1 ${
                      isFeatured
                        ? 'bg-gradient-to-r from-[#BC1823] to-[#5F1536]'
                        : 'bg-gradient-to-r from-[#5F1536]/40 to-[#BC1823]/40 opacity-0 group-hover:opacity-100 transition-opacity'
                    }`}
                    aria-hidden="true"
                  />
                  <div>
                    {/* PugArch Full-Color Wordmark Header */}
                    <div className="h-24 flex items-center justify-center mb-6 overflow-hidden">
                      {!logoError ? (
                        <img
                          src="/assets/aistudio/image_1b6b2826.png"
                          alt="PugArch"
                          referrerPolicy="no-referrer"
                          onError={() => setLogoError(true)}
                          className="h-20 w-auto object-contain select-none pointer-events-none"
                        />
                      ) : (
                        <span className="font-display font-extrabold text-3xl tracking-tight text-slate-900">
                          PugArch
                        </span>
                      )}
                    </div>

                    <h2 className="font-display font-bold text-[17px] leading-snug text-slate-900 text-center mb-3">
                      {post.title}
                    </h2>

                    <p className="text-[13px] text-slate-600 text-center leading-relaxed">
                      {post.summary}
                    </p>
                  </div>

                  <div className="pt-8 mt-auto">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveArticle(post);
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5D297D] group-hover:text-[#BC1823] transition-colors cursor-pointer"
                    >
                      <span>Read More</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </SmoothReveal>
      </div>

      {/* Article Reader Modal */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="blog-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveArticle(null);
          }}
        >
          <div className="bg-white text-slate-900 rounded-3xl border border-slate-200 shadow-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-slate-200">
              <div>
                <div className="text-xs font-mono text-slate-500">
                  <span className="text-[#5D297D] font-semibold">{activeArticle.category}</span> ·{' '}
                  {activeArticle.date} · {activeArticle.readTime}
                </div>
                <h3
                  id="blog-modal-title"
                  className="font-display font-extrabold text-2xl text-slate-900 mt-2 leading-tight"
                >
                  {activeArticle.title}
                </h3>
                <div className="text-xs text-slate-500 mt-1.5">By {activeArticle.author}</div>
              </div>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Close article"
                className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="py-6 space-y-4 text-[15px] text-slate-700 leading-[1.75]">
              {activeArticle.body.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="pt-4 border-t border-slate-200 flex items-center justify-between gap-4">
              <div className="text-xs font-mono text-slate-500">{activeArticle.tags.join(' · ')}</div>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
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
