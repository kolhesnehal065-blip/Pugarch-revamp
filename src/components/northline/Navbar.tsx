'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onNavigateSection?: (id: string) => void;
}

const NAV_LINKS = [
  { label: 'Platform', id: 'northline-about' },
  { label: 'Capabilities', id: 'northline-services' },
  { label: 'Territories', id: 'northline-properties' },
  { label: 'Field Logs', id: 'northline-insights' },
];

export function Navbar({ onNavigateSection }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (id: string) => {
    setMobileOpen(false);
    if (onNavigateSection) {
      onNavigateSection(id);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="absolute top-0 left-0 w-full z-50"
    >
      <nav
        aria-label="Northline Commercial Navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-6 md:px-8 py-5"
      >
        {/* Left: 3 Vertical Gold Bars + Brand Text */}
        <a
          href="#northline-hero"
          onClick={(e) => {
            e.preventDefault();
            handleNav('northline-hero');
          }}
          className="group flex items-center gap-3"
        >
          <div className="flex items-end gap-1" aria-hidden="true">
            <span className="w-1.5 h-6 bg-[#d4af37] rounded-xs transition-all duration-300 group-hover:h-8" />
            <span className="w-1.5 h-8 bg-[#d4af37] rounded-xs transition-all duration-300 group-hover:h-10" />
            <span className="w-1.5 h-10 bg-[#d4af37] rounded-xs transition-all duration-300 group-hover:h-6" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-xl font-bold tracking-tight text-white">
              VANRAKSHAK
            </span>
            <span className="text-[9px] font-semibold tracking-[0.34em] text-[#d4af37] mt-1">
              FOREST SUITE
            </span>
          </div>
        </a>

        {/* Centered Desktop Links */}
        <ul className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(link.id);
                }}
                className="text-sm font-medium text-gray-300 hover:text-[#d4af37] transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right: Desktop CTA + Mobile Hamburger */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => handleNav('northline-cta')}
            className="hidden md:inline-flex items-center justify-center rounded-sm border border-[#d4af37] bg-transparent px-5 py-2.5 text-xs font-semibold uppercase tracking-widest text-[#d4af37] hover:bg-[#d4af37] hover:text-black transition-colors cursor-pointer"
          >
            Request Demo
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close mobile menu' : 'Open mobile menu'}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/20 bg-[#0B0E14]/60 text-white cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Sliding Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="md:hidden mx-6 rounded-lg border border-white/10 bg-[#0B0E14]/95 backdrop-blur-md p-6 space-y-4"
          >
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNav(link.id)}
                className="block w-full text-left text-sm font-medium text-gray-300 hover:text-[#d4af37] cursor-pointer"
              >
                {link.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => handleNav('northline-cta')}
              className="w-full rounded-sm border border-[#d4af37] bg-[#d4af37] py-2.5 text-xs font-semibold uppercase tracking-widest text-black cursor-pointer"
            >
              Request Demo
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
