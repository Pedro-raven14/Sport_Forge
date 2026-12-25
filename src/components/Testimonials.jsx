import { useEffect, useRef } from 'react';
import { Star } from 'lucide-react';

const testimonials = [
  {
    initials: 'CM',
    name: 'Camille M.',
    age: '34 ans',
    goal: 'Perte de poids & énergie',
    quote: 'En 3 mois j\'ai retrouvé confiance en moi. Alex ne m\'a jamais lâché, même les jours où j\'avais envie de tout arrêter. C\'est un vrai accompagnement humain.',
    stat: '−8kg en 4 mois',
    color: '#C6F432',
  },
  {
    initials: 'KD',
    name: 'Kofi D.',
    age: '29 ans',
    goal: 'Force & tractions',
    quote: 'Je ne savais même pas que mon corps pouvait faire ça. Le programme est vraiment sur mesure, chaque séance a un sens. Les résultats sont là et ils tiennent.',
    stat: 'Tractions : 0 → 10 en 6 mois',
    color: '#FF6B35',
  },
  {
    initials: 'SB',
    name: 'Sophie B.',
    age: '41 ans',
    goal: 'Mobilité & dos',
    quote: 'Plus de 2 ans de douleurs dorsales. En 8 semaines avec Alex, mes douleurs ont presque disparu. Je n\'aurais jamais cru ça possible. Je recommande à 100%.',
    stat: 'Dos sans douleur en 8 semaines',
    color: '#C6F432',
  },
];

function TestimonialCard({ testimonial, delay }) {
  const ref = useRef(null);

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
        background: '#111111',
        borderRadius: '8px',
        padding: '2rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.25rem',
        border: '1px solid transparent',
        transition: 'border-color 0.25s ease, transform 0.25s ease, box-shadow 0.25s ease',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = testimonial.color;
        e.currentTarget.style.transform = 'translateY(-6px)';
        e.currentTarget.style.boxShadow = `0 12px 40px rgba(198,244,50,0.08)`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'transparent';
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = 'none';
      }}
    >
      {/* Stars */}
      <div style={{ display: 'flex', gap: '3px' }}>
        {[...Array(5)].map((_, i) => (
          <Star key={i} size={14} fill="#C6F432" color="#C6F432" />
        ))}
      </div>

      {/* Quote */}
      <p style={{
        fontSize: '0.95rem',
        color: 'rgba(245,244,240,0.8)',
        lineHeight: 1.75,
        fontStyle: 'italic',
        flexGrow: 1,
      }}>
        "{testimonial.quote}"
      </p>

      {/* Stat highlight */}
      <div style={{
        background: 'rgba(198,244,50,0.07)',
        border: `1px solid ${testimonial.color}30`,
        borderRadius: '4px',
        padding: '8px 14px',
        fontSize: '0.8rem',
        fontWeight: 700,
        color: testimonial.color,
        letterSpacing: '0.05em',
        textTransform: 'uppercase',
      }}>
        {testimonial.stat}
      </div>

      {/* Author */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{
          width: '42px',
          height: '42px',
          borderRadius: '50%',
          background: `${testimonial.color}20`,
          border: `2px solid ${testimonial.color}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '0.75rem',
          fontWeight: 700,
          color: testimonial.color,
          flexShrink: 0,
        }}>
          {testimonial.initials}
        </div>
        <div>
          <p style={{ fontSize: '0.9rem', fontWeight: 700, color: '#F5F4F0' }}>{testimonial.name}</p>
          <p style={{ fontSize: '0.75rem', color: 'rgba(245,244,240,0.45)' }}>
            {testimonial.age} — {testimonial.goal}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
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
      id="resultats"
      style={{
        background: '#F5F4F0',
        padding: '7rem 1.5rem',
      }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        {/* Title */}
        <div ref={titleRef} className="reveal" style={{ marginBottom: '1rem' }}>
          <h2 style={{
            fontFamily: "'Anton', sans-serif",
            fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
            textTransform: 'uppercase',
            color: '#0A0A0A',
            lineHeight: 1,
            marginBottom: '0.75rem',
          }}>
            ILS ONT CHANGÉ DE NIVEAU
          </h2>
          <p style={{ fontSize: '1rem', color: 'rgba(10,10,10,0.55)', marginBottom: '0.5rem' }}>
            Des personnes comme toi. Des résultats concrets.
          </p>
          {/* Google rating */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            background: '#0A0A0A',
            color: '#F5F4F0',
            padding: '8px 16px',
            borderRadius: '20px',
            fontSize: '0.8rem',
            fontWeight: 600,
            marginTop: '0.5rem',
          }}>
            <div style={{ display: 'flex', gap: '2px' }}>
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={12} fill="#C6F432" color="#C6F432" />
              ))}
            </div>
            4.9/5 sur 47 avis Google
          </div>
        </div>

        {/* Cards */}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '1.5rem',
          marginTop: '3rem',
        }}>
          {testimonials.map((t, i) => (
            <TestimonialCard key={t.name} testimonial={t} delay={i * 120} />
          ))}
        </div>
      </div>
    </section>
  );
}
