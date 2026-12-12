import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { BLOG_POSTS, BlogArticle, RouteKey } from '../data/pugarchData';
import { TiltCard } from '../components/TiltCard';

interface BlogsPageProps {
  onNavigate: (route: RouteKey) => void;
}

export function BlogsPage({ onNavigate }: BlogsPageProps) {
  const categories = ['All', ...Array.from(new Set(BLOG_POSTS.map((p) => p.category)))];
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeArticle, setActiveArticle] = useState<BlogArticle | null>(null);

  useEffect(() => {
    if (!activeArticle) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveArticle(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeArticle]);

  const visiblePosts =
    selectedCategory === 'All'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((post) => post.category === selectedCategory);

  return (
    <main className="relative z-10 pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center gap-2 text-xs font-mono text-slate-500 mb-6" aria-label="Breadcrumb">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="hover:text-[#5D297D] cursor-pointer"
          >
            Home
          </button>
          <span aria-hidden="true">/</span>
          <span className="text-slate-900 font-semibold">Blogs &amp; Engineering Insights</span>
        </nav>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="text-xs font-mono font-semibold text-[#5D297D] mb-2">
              PugArch Engineering Journal
            </div>
            <h1
              className="font-display font-extrabold text-3xl sm:text-5xl text-slate-900 tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Technology Trends, Field Architecture &amp; Security Insights
            </h1>
            <p className="text-slate-600 text-base sm:text-lg mt-3 leading-relaxed">
              Deep dives from our Nagpur and Mumbai engineering teams on offline-first mobility, AI
              biometrics, digital communication governance, and ISO-certified delivery.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 p-1.5 bg-slate-100 border border-slate-200/70 rounded-2xl self-start lg:self-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  selectedCategory === cat
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {visiblePosts.map((post) => (
            <TiltCard
              key={post.id}
              onClick={() => setActiveArticle(post)}
              className="p-7 rounded-3xl bg-white border border-slate-200/90 shadow-(--shadow-soft) flex flex-col justify-between h-full cursor-pointer group"
            >
              <div className="tilt-inner flex flex-col justify-between h-full">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 font-mono mb-3">
                    <span className="text-[#BC1823] font-semibold">{post.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{post.date}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{post.readTime}</span>
                  </div>
                  <h2 className="font-display font-extrabold text-xl text-slate-900 leading-snug group-hover:text-[#5D297D] transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-sm text-slate-600 mt-3 leading-relaxed">{post.summary}</p>
                </div>

                <div className="pt-5 mt-5 border-t border-slate-100 flex items-center justify-between gap-4">
                  <span className="text-xs font-mono text-slate-500">{post.tags.join(' · ')}</span>
                  <span className="text-xs font-bold text-[#5D297D] group-hover:underline whitespace-nowrap shrink-0">
                    Read Article →
                  </span>
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>

      {/* Article Reader Modal */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/55 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="blog-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveArticle(null);
          }}
        >
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-slate-100">
              <div>
                <div className="text-xs font-mono text-slate-500">
                  <span className="text-[#BC1823] font-semibold">{activeArticle.category}</span> ·{' '}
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

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
              <div className="text-xs font-mono text-slate-500">{activeArticle.tags.join(' · ')}</div>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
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
