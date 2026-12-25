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
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (href) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* Desktop Navbar */}
      <nav
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          background: scrolled ? 'rgba(10,10,10,0.95)' : 'transparent',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(198,244,50,0.1)' : 'none',
          transition: 'background 0.3s ease, border-bottom 0.3s ease',
        }}
      >
        <div style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '0 1.5rem',
          height: '72px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
        }}>
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => { e.preventDefault(); handleNavClick('#hero'); }}
            style={{ display: 'flex', flexDirection: 'column', lineHeight: 1, textDecoration: 'none' }}
          >
            <span style={{
              fontFamily: "'Anton', sans-serif",
              fontSize: '1.6rem',
              letterSpacing: '0.05em',
              color: '#F5F4F0',
            }}>
              FORG<span style={{ color: '#C6F432' }}>E</span>
            </span>
            <span style={{ fontSize: '0.6rem', color: 'rgba(245,244,240,0.5)', letterSpacing: '0.12em', textTransform: 'uppercase', marginTop: '1px' }}>
              by Alex Rivière
            </span>
          </a>

          {/* Links (desktop) */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }} className="nav-desktop">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="nav-link"
                onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right side */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            {/* Availability badge */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              background: 'rgba(198,244,50,0.08)',
              border: '1px solid rgba(198,244,50,0.2)',
              borderRadius: '20px',
              padding: '4px 12px',
              fontSize: '0.72rem',
              color: '#F5F4F0',
              whiteSpace: 'nowrap',
            }}
            className="availability-badge"
            >
              <span style={{ width: '7px', height: '7px', background: '#C6F432', borderRadius: '50%', display: 'inline-block' }} className="animate-pulse-dot" />
              3 places disponibles ce mois-ci
            </div>

            {/* CTA Button */}
            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); handleNavClick('#contact'); }}
              className="btn-press"
              style={{
                background: '#C6F432',
                color: '#0A0A0A',
                fontWeight: 700,
                fontSize: '0.78rem',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                padding: '10px 18px',
                borderRadius: '4px',
                textDecoration: 'none',
                whiteSpace: 'nowrap',
                display: 'inline-block',
              }}
            >
              Réserver un bilan offert
            </a>

            {/* Burger (mobile) */}
            <button
              onClick={() => setMenuOpen(true)}
              aria-label="Ouvrir le menu"
              className="burger-btn"
              style={{
                background: 'transparent',
                border: 'none',
                color: '#F5F4F0',
                padding: '4px',
                display: 'none',
              }}
            >
              <Menu size={26} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile full-screen menu */}
      <div
        className={`mobile-menu ${menuOpen ? 'open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <button
          onClick={() => setMenuOpen(false)}
          aria-label="Fermer le menu"
          style={{
            position: 'absolute',
            top: '1.5rem',
            right: '1.5rem',
            background: 'transparent',
            border: 'none',
            color: '#F5F4F0',
            padding: '4px',
          }}
        >
          <X size={32} />
        </button>

        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
            style={{
              fontFamily: "'Anton', sans-serif",
              fontSize: '2.5rem',
              color: '#F5F4F0',
              textDecoration: 'none',
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
              transition: 'color 0.2s',
            }}
            onMouseEnter={(e) => e.target.style.color = '#C6F432'}
            onMouseLeave={(e) => e.target.style.color = '#F5F4F0'}
          >
            {link.label}
          </a>
        ))}

        <a
          href="#contact"
          onClick={(e) => { e.preventDefault(); handleNavClick('#contact'); }}
          className="btn-press"
          style={{
            background: '#C6F432',
            color: '#0A0A0A',
            fontWeight: 700,
            fontSize: '0.9rem',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            padding: '14px 28px',
            borderRadius: '4px',
            textDecoration: 'none',
            marginTop: '1rem',
          }}
        >
          Réserver un bilan offert
        </a>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .nav-desktop { display: none !important; }
          .burger-btn { display: block !important; }
          .availability-badge { display: none !important; }
        }
      `}</style>
    </>
  );
}
