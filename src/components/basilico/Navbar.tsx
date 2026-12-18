'use client';

interface NavbarProps {
  onNavigateSection?: (id: string) => void;
}

const NAV_LINKS = [
  { label: 'Menu', id: 'basilico-menu' },
  { label: 'Story', id: 'basilico-about' },
  { label: 'Tasting', id: 'basilico-tasting' },
  { label: 'Gallery', id: 'basilico-gallery' },
  { label: 'Reservations', id: 'basilico-reservations' },
];

export function Navbar({ onNavigateSection }: NavbarProps) {
  const handleNav = (id: string) => {
    if (onNavigateSection) {
      onNavigateSection(id);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#070707]/60 backdrop-blur-md border-b border-white/10">
      <nav
        aria-label="Basilico Navigation"
        className="mx-auto flex max-w-[1280px] items-center justify-between px-6 py-4"
      >
        {/* Left: Brand Logo */}
        <a
          href="#basilico-hero"
          onClick={(e) => {
            e.preventDefault();
            handleNav('basilico-hero');
          }}
          className="font-serif text-2xl tracking-wider text-white"
        >
          Basilico<span className="text-[#D9A35F]">.</span>
        </a>

        {/* Center: Navigation Links */}
        <ul className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(link.id);
                }}
                className="text-xs font-light uppercase tracking-[0.2em] text-[#BDBDBD] hover:text-[#D9A35F] transition-colors duration-300"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right: Gold-bordered Reserve Table CTA */}
        <button
          type="button"
          onClick={() => handleNav('basilico-reservations')}
          className="rounded-full border border-[#D9A35F] bg-[#D9A35F]/10 px-5 py-2 text-xs font-light uppercase tracking-[0.18em] text-[#D9A35F] hover:bg-[#D9A35F] hover:text-[#070707] transition-all duration-300 cursor-pointer"
        >
          Reserve Table
        </button>
      </nav>
    </header>
  );
}
