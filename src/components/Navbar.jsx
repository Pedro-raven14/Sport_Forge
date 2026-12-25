import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Méthode', href: '#methode' },
  { label: 'Programmes', href: '#programmes' },
  { label: 'Résultats', href: '#resultats' },
  { label: 'À propos', href: '#apropos' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleAnchorClick = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          backgroundColor: scrolled ? 'rgba(10,10,10,0.97)' : 'rgba(10,10,10,0.85)',
          backdropFilter: 'blur(12px)',
          borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : 'none',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-[72px]">

            {/* Logo — FORGE vert sur fond sombre + "by Alex Rivière" à droite */}
            <a
              href="#"
              onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="flex items-baseline gap-2 shrink-0 leading-none"
            >
              {/* Bloc FORGE : fond noir + texte blanc */}
              <span
                className="px-2 py-1"
                style={{
                  backgroundColor: 'rgba(10,10,10,1)',
                  fontFamily: 'var(--font-display)',
                  fontWeight: 900,
                  fontSize: '1.35rem',
                  letterSpacing: '-0.01em',
                  color: 'var(--color-white)',
                  lineHeight: 1,
                  display: 'block',
                }}
              >
                FORGE
              </span>
              {/* "by Alex Rivière" à droite, aligné en bas */}
              <span
                style={{
                  fontSize: '0.58rem',
                  fontWeight: 500,
                  letterSpacing: '0.04em',
                  color: 'var(--color-gray)',
                }}
              >
                by Alex Rivière
              </span>
            </a>

            {/* Nav desktop */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleAnchorClick(e, link.href)}
                  className="text-sm font-medium transition-colors duration-200 hover:text-white"
                  style={{ color: 'rgba(245,245,240,0.7)' }}
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Right side */}
            <div className="hidden lg:flex items-center gap-5">
              {/* Availability indicator */}
              <span className="flex items-center gap-2 text-xs font-medium" style={{ color: 'var(--color-white)' }}>
                <span
                  className="w-2 h-2 rounded-full animate-pulse-dot"
                  style={{ backgroundColor: 'var(--color-lime)' }}
                />
                3 places disponibles ce mois-ci
              </span>

              {/* CTA */}
              <a
                href="#contact"
                onClick={(e) => handleAnchorClick(e, '#contact')}
                className="btn-lime text-sm"
              >
                Réserver un bilan offert
              </a>
            </div>

            {/* Mobile hamburger */}
            <button
              className="lg:hidden p-2 rounded"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              style={{ color: 'var(--color-white)' }}
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        className="fixed inset-0 z-40 lg:hidden transition-all duration-300"
        style={{
          pointerEvents: menuOpen ? 'auto' : 'none',
          opacity: menuOpen ? 1 : 0,
        }}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0"
          style={{ backgroundColor: 'rgba(10,10,10,0.96)' }}
          onClick={() => setMenuOpen(false)}
        />

        {/* Drawer */}
        <div
          className="absolute top-16 left-0 right-0 px-6 py-8 flex flex-col gap-6 transition-transform duration-300"
          style={{
            backgroundColor: 'var(--color-dark)',
            borderBottom: '1px solid rgba(255,255,255,0.08)',
            transform: menuOpen ? 'translateY(0)' : 'translateY(-10px)',
          }}
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleAnchorClick(e, link.href)}
              className="font-display font-700 text-2xl uppercase tracking-wide"
              style={{ color: 'var(--color-white)' }}
            >
              {link.label}
            </a>
          ))}

          <div className="pt-4 border-t" style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
            <span className="flex items-center gap-2 text-xs mb-4" style={{ color: 'var(--color-gray)' }}>
              <span
                className="w-2 h-2 rounded-full animate-pulse-dot"
                style={{ backgroundColor: 'var(--color-lime)' }}
              />
              3 places disponibles ce mois-ci
            </span>
            <a
              href="#contact"
              onClick={(e) => handleAnchorClick(e, '#contact')}
              className="btn-lime w-full justify-center"
            >
              Réserver un bilan offert
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
