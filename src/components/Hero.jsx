import { ChevronDown } from 'lucide-react';
import heroBg from '../assets/hero (1).jpg';

export default function Hero() {
  const scrollToMethod = () => {
    document.querySelector('#methode')?.scrollIntoView({ behavior: 'smooth' });
  };
  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'flex-end',
        paddingBottom: '6rem',
        overflow: 'hidden',
      }}
    >
      {/* Background image */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: `url(${heroBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center top',
        backgroundRepeat: 'no-repeat',
      }} />

      {/* Dark gradient overlay */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(to right, rgba(10,10,10,0.92) 40%, rgba(10,10,10,0.5) 100%)',
      }} />
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(to top, rgba(10,10,10,0.9) 0%, transparent 50%)',
      }} />

      {/* Content */}
      <div style={{
        position: 'relative',
        zIndex: 10,
        maxWidth: '1280px',
        margin: '0 auto',
        padding: '0 1.5rem',
        width: '100%',
      }}>
        {/* 10+ badge */}
        <div style={{
          position: 'absolute',
          top: '-18rem',
          right: '2rem',
          width: '110px',
          height: '110px',
          borderRadius: '50%',
          border: '2px solid #C6F432',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          animation: 'fadeInUp 0.8s ease 0.5s forwards',
          opacity: 0,
        }}>
          <span style={{ fontFamily: "'Anton', sans-serif", fontSize: '1.8rem', color: '#F5F4F0', lineHeight: 1 }}>10+</span>
          <span style={{ fontSize: '0.55rem', color: '#C6F432', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: '4px' }}>ANS D'EXPÉRIENCE</span>
        </div>

        {/* Main title */}
        <h1 style={{ marginBottom: '1.5rem', lineHeight: 0.9 }}>
          <div style={{
            fontFamily: "'Anton', sans-serif",
            fontSize: 'clamp(3.5rem, 10vw, 9rem)',
            textTransform: 'uppercase',
            color: '#F5F4F0',
            animation: 'fadeInUp 0.6s ease 0.1s forwards',
            opacity: 0,
          }}>
            DEVIENS PLUS <span style={{ color: '#C6F432' }}>FORT.</span>
          </div>
          <div style={{
            fontFamily: "'Anton', sans-serif",
            fontSize: 'clamp(3.5rem, 10vw, 9rem)',
            textTransform: 'uppercase',
            color: '#F5F4F0',
            animation: 'fadeInUp 0.6s ease 0.25s forwards',
            opacity: 0,
          }}>
            PLUS <span style={{ color: '#C6F432' }}>FIABLE.</span>
          </div>
          <div style={{
            fontFamily: "'Anton', sans-serif",
            fontSize: 'clamp(3rem, 8vw, 7.5rem)',
            textTransform: 'uppercase',
            color: '#F5F4F0',
            fontStyle: 'italic',
            animation: 'fadeInUp 0.6s ease 0.4s forwards',
            opacity: 0,
          }}>
            POUR LA VIE.
          </div>
        </h1>

        {/* Subtitle */}
        <p style={{
          fontSize: 'clamp(1rem, 2vw, 1.25rem)',
          color: '#F5F4F0',
          maxWidth: '520px',
          lineHeight: 1.6,
          marginBottom: '2.5rem',
          fontWeight: 500,
          animation: 'fadeInUp 0.6s ease 0.55s forwards',
          opacity: 0,
        }}>
          Coaching personnalisé à Cotonou. Force, mobilité, remise en forme —{' '}
          <strong>sans blabla, avec des résultats.</strong>
        </p>

        {/* CTAs */}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '1rem',
          marginBottom: '2rem',
          animation: 'fadeInUp 0.6s ease 0.7s forwards',
          opacity: 0,
        }}>
          <button
            onClick={scrollToContact}
            className="btn-press"
            style={{
              background: '#C6F432',
              color: '#0A0A0A',
              fontWeight: 700,
              fontSize: '1rem',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              padding: '16px 32px',
              border: 'none',
              borderRadius: '4px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            RÉSERVER UN BILAN OFFERT <span style={{ fontSize: '1.1rem' }}>→</span>
          </button>
          <button
            onClick={scrollToMethod}
            className="btn-press"
            style={{
              background: 'transparent',
              color: '#F5F4F0',
              fontWeight: 700,
              fontSize: '1rem',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              padding: '16px 32px',
              border: '2px solid rgba(245,244,240,0.4)',
              borderRadius: '4px',
            }}
          >
            VOIR LA MÉTHODE
          </button>
        </div>

        {/* Reassurance line */}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '1.5rem',
          animation: 'fadeInUp 0.6s ease 0.85s forwards',
          opacity: 0,
        }}>
          {['1er bilan offert', 'Sans engagement', 'Coach certifié'].map((item) => (
            <span key={item} style={{
              fontSize: '0.85rem',
              color: 'rgba(245,244,240,0.75)',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}>
              <span style={{ color: '#C6F432', fontWeight: 700 }}>✓</span> {item}
            </span>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={scrollToMethod}
        aria-label="Défiler vers le bas"
        style={{
          position: 'absolute',
          bottom: '2rem',
          left: '50%',
          transform: 'translateX(-50%)',
          background: 'transparent',
          border: 'none',
          color: '#F5F4F0',
          zIndex: 10,
        }}
        className="animate-bounce-slow"
      >
        <ChevronDown size={32} strokeWidth={1.5} />
      </button>
    </section>
  );
}
