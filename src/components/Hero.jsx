import { ArrowDown, ArrowRight, Check } from 'lucide-react';
import heroImg from '../assets/hero.jpg';

const handleAnchorClick = (e, href) => {
  e.preventDefault();
  const target = document.querySelector(href);
  if (target) {
    const offset = 80;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  }
};

export default function Hero() {
  return (
    <section
      className="relative flex flex-col overflow-hidden"
      style={{ backgroundColor: 'var(--color-black)', paddingTop: '72px', minHeight: '100vh' }}
    >
      {/* Background image avec overlay fort */}
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="Entrainement sportif"
          className="w-full h-full object-cover object-center"
          style={{ opacity: 0.25 }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, rgba(10,10,10,0.5) 0%, rgba(10,10,10,0.3) 50%, rgba(10,10,10,0.95) 100%)',
          }}
        />
      </div>

      {/* Badge expérience - coin droit, centré verticalement */}
      <div
        className="absolute right-6 lg:right-14 hidden md:flex flex-col items-center justify-center"
        style={{ top: '38%' }}
      >
        <div
          className="w-28 h-28 rounded-full flex flex-col items-center justify-center border-2"
          style={{ borderColor: 'var(--color-lime)' }}
        >
          <span
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 900,
              fontSize: '1.9rem',
              lineHeight: 1,
              color: 'var(--color-lime)',
            }}
          >
            10+
          </span>
          <span
            className="text-center font-semibold uppercase leading-tight mt-1"
            style={{
              fontSize: '0.58rem',
              letterSpacing: '0.12em',
              color: 'var(--color-white)',
            }}
          >
            Ans d&apos;expérience
          </span>
        </div>
      </div>

      {/* Texte filigrane "BETTER THAN YESTERDAY" */}
      <div
        className="absolute right-0 hidden lg:block select-none pointer-events-none"
        style={{
          top: '25%',
          fontFamily: 'var(--font-display)',
          fontWeight: 900,
          fontSize: 'clamp(3.5rem, 7vw, 6.5rem)',
          textTransform: 'uppercase',
          lineHeight: 1.05,
          color: 'rgba(255,255,255,0.05)',
          letterSpacing: '0.08em',
          paddingRight: '3rem',
          textAlign: 'right',
        }}
      >
        BETTER<br />THAN<br />YESTERDAY
      </div>

      {/* Contenu principal — centré verticalement, tout visible sans scroll */}
      <div className="relative z-10 flex-1 flex flex-col justify-center w-full py-8 lg:py-12">

        <h1
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 900,
            textTransform: 'uppercase',
            lineHeight: 0.92,
            fontSize: 'clamp(2.8rem, 8vw, 6.5rem)',
            paddingLeft: 'clamp(1rem, 3vw, 3rem)',
            paddingRight: 'clamp(1rem, 3vw, 3rem)',
            letterSpacing: '-0.01em',
            marginBottom: '1.2rem',
          }}
        >
          <span style={{ color: 'var(--color-white)', display: 'block' }}>DEVIENS</span>
          <span style={{ display: 'block' }}>
            <span style={{ color: 'var(--color-white)' }}>PLUS </span>
            <em style={{ color: 'var(--color-lime)', fontStyle: 'italic' }}>FORT.</em>
          </span>
          <span style={{ color: 'var(--color-white)', display: 'block' }}>PLUS FIABLE.</span>
          <span style={{ display: 'block' }}>
            <span style={{ color: 'var(--color-white)' }}>POUR LA </span>
            <em style={{ color: 'var(--color-lime)', fontStyle: 'italic' }}>VIE.</em>
          </span>
        </h1>

        {/* Sous-titre */}
        <p
          className="text-base leading-snug max-w-lg mb-7"
          style={{
            color: 'rgba(245,245,240,0.85)',
            paddingLeft: 'clamp(1rem, 3vw, 3rem)',
            paddingRight: 'clamp(1rem, 3vw, 3rem)',
          }}
        >
          Coaching personnalisé à Lille. Force, mobilité, remise en forme{' '}
          <strong style={{ color: 'var(--color-white)', fontWeight: 700 }}>
            — sans blabla, avec des résultats.
          </strong>
        </p>

        {/* CTAs */}
        <div
          className="flex flex-wrap gap-4 mb-5"
          style={{
            paddingLeft: 'clamp(1rem, 3vw, 3rem)',
            paddingRight: 'clamp(1rem, 3vw, 3rem)',
          }}
        >
          <a
            href="#contact"
            onClick={(e) => handleAnchorClick(e, '#contact')}
            className="btn-lime"
          >
            Réserver un bilan offert
            <ArrowRight size={17} />
          </a>
          <a
            href="#methode"
            onClick={(e) => handleAnchorClick(e, '#methode')}
            className="btn-outline"
          >
            Voir la méthode
          </a>
        </div>

        {/* Social proof */}
        <div
          className="flex flex-wrap items-center gap-5"
          style={{
            paddingLeft: 'clamp(1rem, 3vw, 3rem)',
            paddingRight: 'clamp(1rem, 3vw, 3rem)',
          }}
        >
          {['1er bilan offert', 'Sans engagement', 'Coach certifié'].map((item) => (
            <span
              key={item}
              className="flex items-center gap-2 text-sm font-medium"
              style={{ color: 'rgba(245,245,240,0.75)' }}
            >
              <Check size={13} style={{ color: 'var(--color-lime)' }} />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#stats"
        onClick={(e) => handleAnchorClick(e, '#stats')}
        className="absolute bottom-5 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 opacity-40 hover:opacity-90 transition-opacity"
        aria-label="Défiler vers le bas"
      >
        <ArrowDown size={20} style={{ color: 'var(--color-white)' }} />
      </a>
    </section>
  );
}
