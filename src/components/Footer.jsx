import { MapPin, Clock } from 'lucide-react';

// Icônes sociales SVG inline
const InstagramIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
);

const YoutubeIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/>
    <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"/>
  </svg>
);

const LinkedinIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect x="2" y="9" width="4" height="12"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
);

export default function Footer() {
  const scrollTo = (href) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer
      style={{
        background: '#0A0A0A',
        borderTop: '1px solid rgba(245,244,240,0.08)',
        padding: '4rem 1.5rem 2rem',
        overflow: 'hidden',
      }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        {/* XXL Logo */}
        <div style={{
          textAlign: 'center',
          marginBottom: '3rem',
          overflow: 'hidden',
          lineHeight: 0.85,
        }}>
          <h2
            aria-label="FORGE"
            style={{
              fontFamily: "'Anton', sans-serif",
              fontSize: 'clamp(6rem, 22vw, 18rem)',
              textTransform: 'uppercase',
              letterSpacing: '-0.02em',
              color: '#F5F4F0',
              userSelect: 'none',
              lineHeight: 0.9,
            }}
          >
            FORG<span style={{ color: '#C6F432' }}>E</span>
          </h2>
        </div>

        {/* Bottom info row */}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '2rem',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          borderTop: '1px solid rgba(245,244,240,0.08)',
          paddingTop: '2rem',
          marginBottom: '2rem',
        }}>
          {/* Address & Hours */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.88rem', color: 'rgba(245,244,240,0.55)' }}>
              <MapPin size={15} color="#C6F432" />
              Quartier Haie Vive, Cotonou, Bénin
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.88rem', color: 'rgba(245,244,240,0.55)' }}>
              <Clock size={15} color="#C6F432" />
              Lun-Sam · 7h-21h
            </div>
          </div>

          {/* Nav links */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem' }}>
            {[
              { label: 'Méthode', href: '#methode' },
              { label: 'Programmes', href: '#programmes' },
              { label: 'Résultats', href: '#resultats' },
              { label: 'À propos', href: '#apropos' },
              { label: 'Contact', href: '#contact' },
            ].map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  fontSize: '0.85rem',
                  color: 'rgba(245,244,240,0.55)',
                  transition: 'color 0.2s',
                  padding: 0,
                }}
                onMouseEnter={(e) => e.currentTarget.style.color = '#C6F432'}
                onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(245,244,240,0.55)'}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Social */}
          <div style={{ display: 'flex', gap: '10px' }}>
            {[
              { icon: InstagramIcon, label: 'Instagram' },
              { icon: YoutubeIcon, label: 'YouTube' },
              { icon: LinkedinIcon, label: 'LinkedIn' },
            ].map(({ icon: Icon, label }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                style={{
                  width: '38px',
                  height: '38px',
                  border: '1px solid rgba(245,244,240,0.15)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'rgba(245,244,240,0.5)',
                  transition: 'border-color 0.2s, color 0.2s',
                  textDecoration: 'none',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = '#C6F432';
                  e.currentTarget.style.color = '#C6F432';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(245,244,240,0.15)';
                  e.currentTarget.style.color = 'rgba(245,244,240,0.5)';
                }}
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        {/* Legal & tagline */}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '1rem',
        }}>
          <p style={{ fontSize: '0.75rem', color: 'rgba(245,244,240,0.25)' }}>
            © 2026 FORGE · Coaching sportif à Cotonou
          </p>
          <p style={{ fontSize: '0.82rem', color: 'rgba(245,244,240,0.4)', fontStyle: 'italic' }}>
            Ne cherche pas la motivation.{' '}
            <span style={{ color: '#C6F432', fontStyle: 'normal', fontWeight: 700 }}>
              Construis la discipline.
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
