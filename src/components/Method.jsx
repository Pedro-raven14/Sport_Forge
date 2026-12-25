import { useEffect, useRef } from 'react';
import { Activity, Target, Handshake, TrendingUp } from 'lucide-react';

const pillars = [
  {
    num: '01',
    icon: Activity,
    title: 'BILAN COMPLET',
    desc: 'Test de force, mobilité, posturologie. On part de là où tu es, pas d\'où tu devrais être.',
  },
  {
    num: '02',
    icon: Target,
    title: 'PROGRAMME SUR MESURE',
    desc: 'Un plan d\'entraînement adapté à ton corps, ton emploi du temps, tes objectifs. Rien de générique.',
  },
  {
    num: '03',
    icon: Handshake,
    title: 'ACCOMPAGNEMENT',
    desc: 'Suivi hebdomadaire, ajustements, conseils nutrition. Tu n\'es jamais seul.',
  },
  {
    num: '04',
    icon: TrendingUp,
    title: 'RÉSULTATS DURABLES',
    desc: 'On construit des habitudes qui tiennent. Pas juste un été.',
  },
];

function PillarCard({ num, icon: Icon, title, desc, delay }) {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            if (ref.current) ref.current.classList.add('visible');
          }, delay);
        }
      },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div
      ref={ref}
      className="card-hover reveal"
      style={{
        background: '#111111',
        borderRadius: '8px',
        padding: '2rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
        minHeight: '220px',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <span style={{
          fontFamily: "'Anton', sans-serif",
          fontSize: '3rem',
          color: 'rgba(245,244,240,0.12)',
          lineHeight: 1,
        }}>{num}</span>
        <Icon size={24} color="#C6F432" strokeWidth={1.5} />
      </div>
      <div>
        <h3 style={{
          fontFamily: "'Anton', sans-serif",
          fontSize: '1.3rem',
          color: '#F5F4F0',
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
          marginBottom: '0.5rem',
        }}>{title}</h3>
        <p style={{
          fontSize: '0.9rem',
          color: 'rgba(245,244,240,0.6)',
          lineHeight: 1.7,
        }}>{desc}</p>
      </div>
    </div>
  );
}

export default function Method() {
  const titleRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) titleRef.current?.classList.add('visible');
      },
      { threshold: 0.2 }
    );
    if (titleRef.current) observer.observe(titleRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="methode"
      style={{
        background: '#F5F4F0',
        padding: '7rem 1.5rem',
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
          LA MÉTHODE
        </p>

        {/* Title */}
        <div ref={titleRef} className="reveal" style={{ marginBottom: '1rem' }}>
          <h2 style={{
            fontFamily: "'Anton', sans-serif",
            fontSize: 'clamp(2.5rem, 6vw, 5rem)',
            textTransform: 'uppercase',
            color: '#0A0A0A',
            lineHeight: 1,
            display: 'inline',
          }}>
            LA MÉTHODE{' '}
          </h2>
          <span style={{
            fontFamily: "'Anton', sans-serif",
            fontSize: 'clamp(2.5rem, 6vw, 5rem)',
            textTransform: 'uppercase',
            background: '#C6F432',
            color: '#0A0A0A',
            padding: '0 12px',
            lineHeight: 1,
            display: 'inline',
          }}>
            FORGE
          </span>
        </div>

        {/* Subtitle */}
        <p style={{
          fontSize: '1rem',
          color: 'rgba(10,10,10,0.65)',
          marginBottom: '3.5rem',
          maxWidth: '520px',
        }}>
          Pas de programme copié-collé. Pas de slogans. Juste un plan construit pour{' '}
          <strong style={{ color: '#0A0A0A' }}>TOI</strong>.
        </p>

        {/* Grid 2x2 */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1.5rem',
        }}>
          {pillars.map((pillar, i) => (
            <PillarCard key={pillar.num} {...pillar} delay={i * 120} />
          ))}
        </div>
      </div>
    </section>
  );
}
