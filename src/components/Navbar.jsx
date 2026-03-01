import { useEffect, useState } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const links = ['Programs', 'Trainers', 'Pricing', 'About', 'Contact'];

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? 'bg-black/90 backdrop-blur-sm' : ''}`}>
      <div className="flex items-center justify-between px-6 md:px-12 py-5">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3">
          {/* Inline SVG barbell icon */}
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <rect x="12" y="4" width="4" height="20" fill="#F5C518"/>
            <rect x="2" y="9" width="6" height="10" rx="1" fill="#F5C518"/>
            <rect x="20" y="9" width="6" height="10" rx="1" fill="#F5C518"/>
            <rect x="0" y="11" width="4" height="6" rx="1" fill="#F5C518" opacity="0.6"/>
            <rect x="24" y="11" width="4" height="6" rx="1" fill="#F5C518" opacity="0.6"/>
          </svg>
          <span className="font-display text-white text-2xl tracking-widest">FORGED</span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`}
               className="hover-line font-body text-chalk hover:text-white text-sm font-medium tracking-wider uppercase transition-colors">
              {l}
            </a>
          ))}
        </nav>

        <a href="#contact"
           className="hidden md:block font-body font-semibold text-sm text-black bg-yellow px-6 py-3 uppercase tracking-widest hover:bg-white transition-colors">
          Join Now
        </a>

        {/* Mobile hamburger */}
        <button onClick={() => setOpen(!open)} className="md:hidden flex flex-col gap-[5px] p-2">
          <span className={`block h-0.5 bg-white transition-all duration-300 ${open ? 'w-6 rotate-45 translate-y-[7px]' : 'w-6'}`} />
          <span className={`block h-0.5 bg-white transition-all duration-300 ${open ? 'w-0 opacity-0' : 'w-4'}`} />
          <span className={`block h-0.5 bg-white transition-all duration-300 ${open ? 'w-6 -rotate-45 -translate-y-[7px]' : 'w-6'}`} />
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden overflow-hidden transition-all duration-400 ${open ? 'max-h-96' : 'max-h-0'}`}>
        <div className="bg-iron border-t border-smoke px-6 py-6 flex flex-col gap-5">
          {links.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)}
               className="font-display text-white text-3xl tracking-widest hover:text-yellow transition-colors">{l}</a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)}
             className="font-body font-semibold text-sm text-black bg-yellow px-6 py-3 uppercase tracking-widest text-center mt-2">
            Join Now
          </a>
        </div>
      </div>
    </header>
  );
}
