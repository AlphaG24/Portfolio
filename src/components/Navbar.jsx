import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_LINKS = [
  { label: 'ABOUT', href: '#about' },
  { label: 'SERVICES', href: '#services' },
  { label: 'PROJECTS', href: '#projects' },
  { label: 'CONTACT', href: '#contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="absolute top-0 left-0 right-0 z-50 bg-transparent">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        <a
          href="#hero"
          className="inline-flex items-center gap-2.5 font-tall text-xl tracking-wider text-white hover:text-[#A1A1AA] transition-colors"
          aria-label="Back to top"
        >
          <img src="/favicon.svg" alt="" className="w-8 h-8 object-contain" />
          <span>{PROFILE.firstName}</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-xs tracking-[0.2em] text-[#A1A1AA] hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="hidden md:inline-flex items-center px-4 py-1.5 rounded-full border border-white/25 bg-white/5 font-mono text-xs font-bold tracking-widest text-white hover:bg-white hover:text-[#09090D] transition-all"
        >
          LET&apos;S TALK
        </a>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="md:hidden p-2 text-white"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="md:hidden bg-[#09090D] border-b border-white/10 px-6 py-5 flex flex-col gap-4">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="font-tall text-2xl tracking-wide text-white hover:text-[#A1A1AA]"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
