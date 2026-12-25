import { useEffect, useRef } from 'react';
import { Check, Flame } from 'lucide-react';

const programs = [
  {
    id: 'remise',
    title: 'REMISE EN FORME',
    desc: 'Reprendre le sport en douceur et durablement.',
    duration: '8 SEMAINES · 2 SÉANCES/SEMAINE',
    durationColor: '#FF6B35',
    features: [
      'Bilan initial complet',
      'Programme personnalisé',
      'Accès au studio FORGE',
      'Conseils nutrition',
    ],
    price: 'DÈS 160 000 FCFA/MOIS',
    popular: false,
    bg: '#111111',
    textColor: '#F5F4F0',
    accentColor: '#FF6B35',
    btnBg: 'transparent',
    btnBorder: 'rgba(245,244,240,0.3)',
    btnText: '#F5F4F0',
  },
  {
    id: 'force',
    title: 'FORCE & PERFORMANCE',
    desc: 'Gagner en force, en puissance, en technique.',
    duration: '12 SEMAINES · 2-3 SÉANCES/SEMAINE',
    durationColor: '#0A0A0A',
    features: [
      'Bilan initial complet',
      'Programme personnalisé',
      'Accès au studio FORGE',
      'Suivi hebdo & ajustements',
    ],
    price: 'DÈS 195 000 FCFA/MOIS',
    popular: true,
    bg: '#C6F432',
    textColor: '#0A0A0A',
    accentColor: '#0A0A0A',
    btnBg: '#0A0A0A',
    btnBorder: '#0A0A0A',
    btnText: '#F5F4F0',
  },
  {
    id: 'mobilite',
    title: 'MOBILITÉ & POSTURE',
    desc: 'Soulager les tensions, bouger mieux, prévenir les blessures.',
    duration: '6 SEMAINES · 2 SÉANCES/SEMAINE',
    durationColor: '#FF6B35',
    features: [
      'Bilan initial complet',
      'Programme personnalisé',
      'Accès au studio FORGE',
      'Conseils nutrition',
    ],
    price: 'TARIF SUR DEMANDE',
    popular: false,
    bg: '#111111',
    textColor: '#F5F4F0',
    accentColor: '#FF6B35',
    btnBg: 'transparent',
    btnBorder: 'rgba(245,244,240,0.3)',
    btnText: '#F5F4F0',
  },
];

function ProgramCard({ program, delay }) {
  const ref = useRef(null);
  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => ref.current?.classList.add('visible'), delay);
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div
      ref={ref}
      className="reveal"
      style={{
        flex: '1 1 280px',
        background: program.bg,
        borderRadius: '8px',
        padding: '2rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.25rem',
        position: 'relative',
        transform: program.popular ? 'translateY(-12px)' : 'none',
        boxShadow: program.popular ? '0 20px 60px rgba(198,244,50,0.2)' : 'none',
      }}
    >
      {/* Popular badge */}
      {program.popular && (
        <div style={{
          position: 'absolute',
          top: '-14px',
          left: '50%',
          transform: 'translateX(-50%)',
          background: '#0A0A0A',
          color: '#C6F432',
          fontSize: '0.65rem',
          fontWeight: 700,
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          padding: '4px 14px',
          borderRadius: '20px',
          border: '1px solid rgba(198,244,50,0.3)',
          whiteSpace: 'nowrap',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
        }}>
          <Flame size={12} /> LE PLUS POPULAIRE
        </div>
      )}

      {/* Title */}
      <h3 style={{
        fontFamily: "'Anton', sans-serif",
        fontSize: '1.6rem',
        color: program.textColor,
        textTransform: 'uppercase',
        letterSpacing: '0.03em',
        lineHeight: 1.1,
      }}>{program.title}</h3>

      {/* Desc */}
      <p style={{
        fontSize: '0.9rem',
        color: program.popular ? 'rgba(10,10,10,0.75)' : 'rgba(245,244,240,0.65)',
        lineHeight: 1.6,
      }}>{program.desc}</p>

      {/* Duration */}
      <p style={{
        fontSize: '0.72rem',
        fontWeight: 700,
        letterSpacing: '0.12em',
        textTransform: 'uppercase',
        color: program.durationColor,
      }}>{program.duration}</p>

      {/* Features */}
      <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
        {program.features.map((f) => (
          <li key={f} style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '0.88rem',
            color: program.popular ? 'rgba(10,10,10,0.8)' : 'rgba(245,244,240,0.75)',
          }}>
            <Check size={15} color={program.popular ? '#0A0A0A' : '#C6F432'} strokeWidth={2.5} />
            {f}
          </li>
        ))}
      </ul>

      {/* Price */}
      <p style={{
        fontFamily: "'Anton', sans-serif",
        fontSize: '1.4rem',
        color: program.textColor,
        letterSpacing: '0.02em',
        marginTop: 'auto',
      }}>{program.price}</p>

      {/* CTA */}
      <button
        onClick={scrollToContact}
        className="btn-press"
        style={{
          background: program.btnBg,
          color: program.btnText,
          border: `2px solid ${program.btnBorder}`,
          padding: '14px 20px',
          fontWeight: 700,
          fontSize: '0.85rem',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          borderRadius: '4px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
        }}
      >
        DEMANDER CE PROGRAMME →
      </button>
    </div>
  );
}

export default function Programs() {
  const titleRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) titleRef.current?.classList.add('visible'); },
      { threshold: 0.2 }
    );
    if (titleRef.current) observer.observe(titleRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="programmes"
      style={{
        background: '#0A0A0A',
        padding: '7rem 1.5rem',
        clipPath: 'polygon(0 4%, 100% 0, 100% 96%, 0 100%)',
        marginTop: '-3rem',
        marginBottom: '-3rem',
        paddingTop: '9rem',
        paddingBottom: '9rem',
      }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        {/* Label */}
        <p style={{
          fontSize: '0.7rem',
          letterSpacing: '0.25em',
          color: '#FF6B35',
          textTransform: 'uppercase',
          fontWeight: 700,
          marginBottom: '0.75rem',
        }}>
          PROGRAMMES
        </p>

        {/* Title */}
        <div ref={titleRef} className="reveal" style={{ marginBottom: '4rem' }}>
          <h2 style={{
            fontFamily: "'Anton', sans-serif",
            fontSize: 'clamp(2.5rem, 6vw, 5rem)',
            textTransform: 'uppercase',
            color: '#F5F4F0',
            lineHeight: 1,
          }}>
            CHOISIS TON <span style={{ color: '#C6F432' }}>PROGRAMME</span>
          </h2>
        </div>

        {/* Cards */}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '1.5rem',
          alignItems: 'flex-start',
          paddingTop: '1rem',
        }}>
          {programs.map((p, i) => (
            <ProgramCard key={p.id} program={p} delay={i * 100} />
          ))}
        </div>

        {/* Note */}
        <p style={{
          textAlign: 'center',
          marginTop: '3rem',
          fontSize: '0.9rem',
          color: 'rgba(245,244,240,0.5)',
        }}>
          Tous les programmes incluent un{' '}
          <strong style={{ color: '#C6F432' }}>bilan initial offert</strong>.
        </p>
      </div>
    </section>
  );
}
