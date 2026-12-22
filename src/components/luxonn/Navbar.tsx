'use client';

import { MouseEvent, RefObject, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Menu, Search, X } from 'lucide-react';

interface NavbarProps {
  scrollContainerRef?: RefObject<HTMLDivElement | null>;
  onNavigateSection?: (id: string) => void;
}

const NAV_LINKS = [
  { label: 'Overview', id: 'luxonn-home' },
  { label: 'Modules', id: 'luxonn-properties' },
  { label: 'Platform', id: 'luxonn-about' },
  { label: 'Capabilities', id: 'luxonn-services' },
  { label: 'Demo', id: 'luxonn-contact' },
];

export function Navbar({ scrollContainerRef, onNavigateSection }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [magnetOffset, setMagnetOffset] = useState({ x: 0, y: 0 });
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = navRef.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { y: -24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
      );
    }, navRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const container = scrollContainerRef?.current;
    const onScroll = () => {
      const y = container ? container.scrollTop : window.scrollY;
      setIsScrolled(y > 50);
    };
    onScroll();
    if (container) {
      container.addEventListener('scroll', onScroll, { passive: true });
      return () => container.removeEventListener('scroll', onScroll);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [scrollContainerRef]);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    if (onNavigateSection) {
      onNavigateSection(id);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleMagnetMove = (e: MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.22;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.22;
    setMagnetOffset({ x, y });
  };

  return (
    <header
      ref={navRef}
      className={`sticky top-0 z-50 w-full -mb-20 transition-all duration-300 ${
        isScrolled
          ? 'bg-black/70 backdrop-blur-xl border-b border-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.65)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav
        aria-label="Luxonn Navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4"
      >
        {/* Left: Brand */}
        <a
          href="#luxonn-home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('luxonn-home');
          }}
          className="flex items-center gap-3 group"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#D4A95F] text-[#050505] font-bebas text-xl tracking-wider shadow-[0_0_20px_rgba(212,169,95,0.45)] transition-transform duration-300 group-hover:scale-105">
            F
          </span>
          <span className="font-bebas text-2xl tracking-[0.22em] text-white">
            FACILITYOPS
          </span>
        </a>

        {/* Center: Links */}
        <ul className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.id);
                }}
                className="text-xs font-medium uppercase tracking-[0.18em] text-[#A0A0A0] hover:text-[#E7C98B] transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right: Icons & Magnetic CTA */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Search properties"
            onClick={() => handleNavClick('luxonn-properties')}
            className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white hover:border-[#D4A95F] hover:text-[#D4A95F] transition-colors cursor-pointer"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => handleNavClick('luxonn-contact')}
            onMouseMove={handleMagnetMove}
            onMouseLeave={() => setMagnetOffset({ x: 0, y: 0 })}
            style={{
              transform: `translate3d(${magnetOffset.x}px, ${magnetOffset.y}px, 0)`,
            }}
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#D4A95F] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#050505] shadow-[0_0_24px_rgba(212,169,95,0.35)] hover:bg-[#E7C98B] transition-[background-color,box-shadow] duration-200 cursor-pointer"
          >
            Book Viewing
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#050505]/95 backdrop-blur-xl px-6 py-4 space-y-3">
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => handleNavClick(link.id)}
              className="block w-full text-left text-xs uppercase tracking-[0.2em] text-[#A0A0A0] hover:text-[#D4A95F] py-1.5 cursor-pointer"
            >
              {link.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
