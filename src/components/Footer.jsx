import { Globe, Play, Users, MapPin, Clock } from 'lucide-react';

const navLinks = [
  { label: 'Méthode', href: '#methode' },
  { label: 'Programmes', href: '#programmes' },
  { label: 'Résultats', href: '#resultats' },
  { label: 'À propos', href: '#apropos' },
  { label: 'Contact', href: '#contact' },
];

const socials = [
  { icon: Globe, label: 'Instagram', href: '#' },
  { icon: Play, label: 'YouTube', href: '#' },
  { icon: Users, label: 'LinkedIn', href: '#' },
];

const handleAnchorClick = (e, href) => {
  e.preventDefault();
  const target = document.querySelector(href);
  if (target) {
    const offset = 80;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  }
};

export default function Footer() {
  return (
    <footer
      style={{ backgroundColor: 'var(--color-black)', borderTop: '1px solid rgba(255,255,255,0.06)' }}
    >
      {/* Logo FORGE géant centré */}
      <div
        className="flex flex-col items-center justify-center py-16 lg:py-24"
        style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}
      >
        {/*
          Dans la maquette le "G" est en vert lime, pas le "E"
          FOR = blanc | G = lime | E = blanc
        */}
        <div
          className="leading-none text-center select-none"
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 900,
            fontSize: 'clamp(5rem, 20vw, 14rem)',
            letterSpacing: '-0.02em',
            lineHeight: 0.85,
          }}
        >
          <span style={{ color: 'var(--color-white)' }}>FOR</span>
          <span style={{ color: 'var(--color-lime)' }}>G</span>
          <span style={{ color: 'var(--color-white)' }}>E</span>
        </div>

        {/* Tagline */}
        <p
          className="text-center mt-4 text-sm lg:text-base"
          style={{ color: 'var(--color-gray)' }}
        >
          Ne cherche pas la motivation.{' '}
          <em style={{ color: 'var(--color-lime)', fontStyle: 'italic' }}>Construis la discipline.</em>
        </p>
      </div>

      {/* Bande inférieure */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 items-start gap-10">

          {/* Infos pratiques */}
          <div className="flex flex-col gap-3">
            <a
              href="https://www.openstreetmap.org/search?query=12+rue+des+Arts+59000+Lille"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm transition-colors hover:text-white"
              style={{ color: 'var(--color-gray)' }}
            >
              <MapPin size={14} style={{ color: 'var(--color-lime)', flexShrink: 0 }} />
              12 rue des Arts, 59000 Lille
            </a>
            <span className="flex items-center gap-2 text-sm" style={{ color: 'var(--color-gray)' }}>
              <Clock size={14} style={{ color: 'var(--color-lime)', flexShrink: 0 }} />
              Lun-Sam · 7h-21h
            </span>
          </div>

          {/* Navigation centrale */}
          <nav className="flex flex-row flex-wrap justify-start lg:justify-center gap-x-6 gap-y-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleAnchorClick(e, link.href)}
                className="text-sm font-medium transition-colors hover:text-white"
                style={{ color: 'var(--color-gray)' }}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Réseaux sociaux */}
          <div className="flex lg:justify-end gap-3">
            {socials.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="w-10 h-10 flex items-center justify-center transition-all duration-200"
                style={{
                  border: '1px solid rgba(255,255,255,0.15)',
                  color: 'var(--color-gray)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--color-lime)';
                  e.currentTarget.style.color = 'var(--color-white)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)';
                  e.currentTarget.style.color = 'var(--color-gray)';
                }}
              >
                <Icon size={17} />
              </a>
            ))}
          </div>
        </div>

        {/* Copyright */}
        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-2 mt-8 pt-6"
          style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
        >
          <p className="text-xs" style={{ color: 'var(--color-gray)' }}>
            &copy; {new Date().getFullYear()} FORGE · Coaching sportif à Lille
          </p>
          <p className="text-xs" style={{ color: '#3a3a3a' }}>
            Site fictif — projet portfolio
          </p>
        </div>
      </div>
    </footer>
  );
}
