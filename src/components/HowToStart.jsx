import { useEffect, useRef } from 'react';

const steps = [
  {
    num: '01',
    title: 'TU REMPLIS LE FORMULAIRE',
    desc: '2 minutes, on apprend à se connaître.',
  },
  {
    num: '02',
    title: 'BILAN OFFERT',
    desc: '45 min en visio ou au studio pour évaluer ton niveau et tes objectifs.',
  },
  {
    num: '03',
    title: 'ON CONSTRUIT TON PLAN',
    desc: 'Un programme sur mesure, un rythme adapté à ta vie.',
  },
  {
    num: '04',
    title: 'TU T\'Y METS',
    desc: 'Et je suis là à chaque étape.',
  },
];

export default function HowToStart() {
  const titleRef = useRef(null);
  const stepsRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          titleRef.current?.classList.add('visible');
          stepsRef.current?.classList.add('visible');
        }
      },
      { threshold: 0.2 }
    );
    if (titleRef.current) observer.observe(titleRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      style={{
        background: '#0A0A0A',
        padding: '7rem 1.5rem',
        clipPath: 'polygon(0 4%, 100% 0, 100% 96%, 0 100%)',
        paddingTop: '9rem',
        paddingBottom: '9rem',
      }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        {/* Label */}
        <p style={{
          fontSize: '0.7rem',
          letterSpacing: '0.25em',
          color: '#C6F432',
          textTransform: 'uppercase',
          fontWeight: 700,
          marginBottom: '0.75rem',
        }}>
          SIMPLE ET RAPIDE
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
            COMMENT <span style={{ color: '#C6F432' }}>DÉMARRER</span>
          </h2>
        </div>

        {/* Steps */}
        <div
          ref={stepsRef}
          className="reveal"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0',
            position: 'relative',
          }}
        >
          {/* Connecting line */}
          <div style={{
            position: 'absolute',
            top: '1.5rem',
            left: '2rem',
            right: '2rem',
            height: '1px',
            background: 'rgba(198,244,50,0.15)',
            zIndex: 0,
          }} className="steps-line" />

          {steps.map((step, i) => (
            <div
              key={step.num}
              style={{
                flex: '1 1 200px',
                position: 'relative',
                zIndex: 1,
                paddingTop: '1rem',
                paddingRight: '2rem',
              }}
            >
              {/* Number circle */}
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: '50%',
                border: '2px solid #C6F432',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1.25rem',
                background: '#0A0A0A',
              }}>
                <span style={{
                  fontFamily: "'Anton', sans-serif",
                  fontSize: '0.95rem',
                  color: '#C6F432',
                  letterSpacing: '0.05em',
                }}>
                  {step.num}
                </span>
              </div>

              <h3 style={{
                fontFamily: "'Anton', sans-serif",
                fontSize: '1.1rem',
                color: '#F5F4F0',
                textTransform: 'uppercase',
                letterSpacing: '0.04em',
                marginBottom: '0.6rem',
                lineHeight: 1.2,
              }}>
                {step.title}
              </h3>

              <p style={{
                fontSize: '0.88rem',
                color: 'rgba(245,244,240,0.5)',
                lineHeight: 1.7,
              }}>
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 700px) {
          .steps-line { display: none; }
        }
      `}</style>
    </section>
  );
}
