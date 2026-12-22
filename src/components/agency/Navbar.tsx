'use client';

import { RefObject, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import { Menu, Sparkles, X } from 'lucide-react';

interface NavbarProps {
  scrollContainerRef?: RefObject<HTMLDivElement | null>;
  onNavigateSection?: (id: string) => void;
}

const NAV_ITEMS = [
  { label: 'Capabilities', href: '#agency-services' },
  { label: 'Modules', href: '#agency-work' },
  { label: 'Platform', href: '#agency-about' },
  { label: 'Demo', href: '#agency-footer' },
];

export function Navbar({ scrollContainerRef, onNavigateSection }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollY } = useScroll(
    scrollContainerRef ? { container: scrollContainerRef } : undefined
  );

  const bgColor = useTransform(
    scrollY,
    [0, 50],
    ['rgba(255, 255, 255, 0.02)', 'rgba(255, 255, 255, 0.08)']
  );
  const backdropBlur = useTransform(
    scrollY,
    [0, 50],
    ['blur(8px)', 'blur(24px)']
  );

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    const id = href.replace('#', '');
    if (onNavigateSection) {
      onNavigateSection(id);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-6 z-50 w-full px-4 sm:px-6 lg:px-8 pointer-events-none -mb-20">
      <motion.nav
        aria-label="Primary Navigation"
        style={{
          backgroundColor: bgColor,
          backdropFilter: backdropBlur,
          WebkitBackdropFilter: backdropBlur,
        }}
        className={`pointer-events-auto mx-auto max-w-5xl border border-white/10 transition-[border-radius] duration-300 shadow-[0_8px_32px_rgba(0,0,0,0.35)] ${
          mobileOpen ? 'rounded-3xl' : 'rounded-full'
        }`}
      >
        <div className="flex items-center justify-between px-5 py-3">
          {/* Brand Logo */}
          <a
            href="#agency-hero"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#agency-hero');
            }}
            className="flex items-center gap-2.5 text-white font-black tracking-tighter text-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00f0ff] rounded-full px-1"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-blue-400 to-purple-500 shadow-[0_0_16px_rgba(0,240,255,0.45)]">
              <Sparkles className="h-3.5 w-3.5 text-white" aria-hidden="true" />
            </span>
            <span>
              FIELD<span className="text-[#00f0ff]">OPS</span>
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <ul className="hidden md:flex items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.href);
                  }}
                  className="group relative py-1 text-sm font-medium text-[#d1d5db] hover:text-white transition-colors"
                >
                  <span>{item.label}</span>
                  <span
                    className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-[#00f0ff] to-[#b026ff] transition-all duration-300 group-hover:w-full"
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ul>

          {/* Desktop CTA + Mobile Menu Toggle */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => handleLinkClick('#agency-footer')}
              className="hidden sm:inline-flex items-center justify-center rounded-full bg-white px-5 py-2 text-xs font-bold uppercase tracking-widest text-black shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-transform duration-200 hover:scale-105 active:scale-95 cursor-pointer"
            >
              Request Demo
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="md:hidden overflow-hidden border-t border-white/10 px-5 pb-5 pt-3"
            >
              <ul className="flex flex-col gap-3">
                {NAV_ITEMS.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleLinkClick(item.href);
                      }}
                      className="block py-1.5 text-sm font-medium text-[#d1d5db] hover:text-white transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
                <li className="pt-2">
                  <button
                    type="button"
                    onClick={() => handleLinkClick('#agency-footer')}
                    className="w-full rounded-full bg-white py-2.5 text-xs font-bold uppercase tracking-widest text-black shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-transform hover:scale-[1.02] active:scale-95 cursor-pointer"
                  >
                    Start Project
                  </button>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </header>
  );
}
