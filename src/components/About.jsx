import { useEffect, useRef } from 'react';
import { ShieldCheck } from 'lucide-react';
import coachImg from '../assets/coach (1).jpg';

const certifications = [
  'BPJEPS AF',
  'Certifié FMS (Functional Movement Screen)',
  'Préparation physique — Certif. CQP',
  'Nutrition sportive — DU',
];

export default function About() {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) ref.current?.classList.add('visible'); },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="apropos"
      style={{
        background: '#F5F4F0',
        padding: '7rem 1.5rem',
      }}
    >
      <div style={{
        maxWidth: '1280px',
        margin: '0 auto',
        display: 'flex',
        flexWrap: 'wrap',
        gap: '4rem',
        alignItems: 'flex-start',
      }}>
        {/* Photo */}
        <div style={{
          flex: '0 0 auto',
          width: 'clamp(280px, 40%, 440px)',
          position: 'relative',
        }}>
          <div style={{
            borderRadius: '8px',
            overflow: 'hidden',
            aspectRatio: '3/4',
          }}>
            <img
              src={coachImg}
              alt="Alex Rivière — Coach FORGE"
              loading="lazy"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center top',
                display: 'block',
                filter: 'grayscale(20%)',
                transition: 'filter 0.4s ease',
              }}
              onMouseEnter={(e) => e.target.style.filter = 'grayscale(0%)'}
              onMouseLeave={(e) => e.target.style.filter = 'grayscale(20%)'}
            />
          </div>
          {/* Coach badge */}
          <div style={{
            position: 'absolute',
            bottom: '1.5rem',
            left: '50%',
            transform: 'translateX(-50%)',
            background: 'rgba(10,10,10,0.9)',
            color: '#F5F4F0',
            fontSize: '0.75rem',
            fontWeight: 700,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            padding: '8px 18px',
            borderRadius: '4px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            whiteSpace: 'nowrap',
            border: '1px solid rgba(198,244,50,0.3)',
          }}>
            <ShieldCheck size={16} color="#C6F432" />
            COACH CERTIFIÉ
          </div>
        </div>

        {/* Text */}
        <div ref={ref} className="reveal" style={{ flex: '1 1 320px' }}>
          {/* Label */}
          <p style={{
            fontSize: '0.7rem',
            letterSpacing: '0.25em',
            color: '#FF6B35',
            textTransform: 'uppercase',
            fontWeight: 700,
            marginBottom: '1rem',
          }}>
            À PROPOS
          </p>

          <h2 style={{
            fontFamily: "'Anton', sans-serif",
            fontSize: 'clamp(2.5rem, 5vw, 4rem)',
            textTransform: 'uppercase',
            color: '#0A0A0A',
            lineHeight: 1.05,
            marginBottom: '1.5rem',
          }}>
            SALUT, MOI<br />C'EST <em style={{ fontStyle: 'italic' }}>ALEX.</em>
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
            <p style={{ fontSize: '0.95rem', color: 'rgba(10,10,10,0.75)', lineHeight: 1.8 }}>
              Je suis coach sportif depuis 10 ans. J'ai accompagné des cadres surmenés, des parents débordés,
              des entrepreneurs pressés, des gens qui pensaient que le sport n'était pas pour eux.
            </p>
            <p style={{ fontSize: '0.95rem', color: 'rgba(10,10,10,0.75)', lineHeight: 1.8 }}>
              Ma conviction : tout le monde peut progresser, à condition d'avoir la bonne méthode et le bon
              accompagnement. Pas de programme miracle, pas de régime à la mode. Juste du travail intelligent,
              adapté à <strong style={{ color: '#0A0A0A' }}>TON</strong> corps et à{' '}
              <strong style={{ color: '#0A0A0A' }}>TA</strong> vie.
            </p>
            <p style={{ fontSize: '0.95rem', color: 'rgba(10,10,10,0.75)', lineHeight: 1.8 }}>
              Mon objectif avec FORGE : que tu repartes plus fort, plus confiant, et que ça tienne dans le temps.
            </p>
          </div>

          {/* Certifications */}
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.6rem',
            marginBottom: '2rem',
          }}>
            {certifications.map((cert) => (
              <span
                key={cert}
                style={{
                  background: 'rgba(10,10,10,0.06)',
                  border: '1px solid rgba(10,10,10,0.15)',
                  color: '#0A0A0A',
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  padding: '6px 12px',
                  borderRadius: '4px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <ShieldCheck size={12} color="#FF6B35" />
                {cert}
              </span>
            ))}
          </div>

          {/* Signature */}
          <p style={{
            fontFamily: "'Anton', sans-serif",
            fontSize: '2rem',
            color: '#0A0A0A',
            letterSpacing: '0.02em',
            marginBottom: '0.5rem',
            fontStyle: 'italic',
            fontWeight: 400,
          }}>
            Alex Rivière
          </p>
          <p style={{
            fontSize: '0.82rem',
            color: 'rgba(10,10,10,0.5)',
          }}>
            Ancien compétiteur de{' '}
            <span style={{ color: '#FF6B35', fontStyle: 'italic' }}>force athlétique</span>,
            {' '}passionné de{' '}
            <span style={{ color: '#FF6B35', fontStyle: 'italic' }}>sports de pleine nature</span>.
          </p>
        </div>
      </div>
    </section>
  );
}
