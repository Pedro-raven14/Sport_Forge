import { useState, useEffect, useRef } from 'react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    q: 'Je suis débutant complet, c\'est fait pour moi ?',
    a: 'Oui. 60% des personnes que j\'accompagne n\'avaient jamais mis les pieds dans une salle. On part de zéro, sans jugement, avec un programme adapté à ton niveau actuel.',
  },
  {
    q: 'Combien de temps par semaine ?',
    a: '2 séances de 1h minimum. C\'est le seuil pour progresser durablement. Au-delà, on s\'adapte à ton emploi du temps.',
  },
  {
    q: 'Où se déroulent les séances ?',
    a: 'Au studio FORGE à Cotonou (Quartier Haie Vive) ou en extérieur selon la saison. Possibilité de coaching à distance pour certains programmes.',
  },
  {
    q: 'Quels sont les tarifs ?',
    a: 'Les programmes démarrent à 160 000 FCFA/mois. Chaque formule est détaillée après le bilan offert. Aucune surprise, tout est transparent.',
  },
  {
    q: 'Et si je dois annuler une séance ?',
    a: 'Annulation gratuite 24h à l\'avance. La vie est imprévisible — on reste flexibles tout en maintenant le cap.',
  },
];

function FAQItem({ item, isOpen, onToggle }) {
  const contentRef = useRef(null);

  return (
    <div style={{
      borderBottom: '1px solid rgba(245,244,240,0.08)',
    }}>
      <button
        onClick={onToggle}
        aria-expanded={isOpen}
        style={{
          width: '100%',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '1.5rem 0',
          background: 'transparent',
          border: 'none',
          textAlign: 'left',
          gap: '1rem',
        }}
      >
        <span style={{
          fontSize: 'clamp(0.95rem, 2vw, 1.05rem)',
          fontWeight: 600,
          color: '#F5F4F0',
          lineHeight: 1.4,
        }}>
          {item.q}
        </span>
        <div style={{
          flexShrink: 0,
          width: '28px',
          height: '28px',
          border: '1px solid rgba(198,244,50,0.4)',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#C6F432',
          transition: 'background 0.2s',
          background: isOpen ? 'rgba(198,244,50,0.1)' : 'transparent',
        }}>
          {isOpen ? <Minus size={14} /> : <Plus size={14} />}
        </div>
      </button>

      <div
        ref={contentRef}
        style={{
          maxHeight: isOpen ? '300px' : '0',
          overflow: 'hidden',
          transition: 'max-height 0.35s ease',
        }}
      >
        <p style={{
          fontSize: '0.92rem',
          color: 'rgba(245,244,240,0.6)',
          lineHeight: 1.8,
          paddingBottom: '1.5rem',
        }}>
          {item.a}
        </p>
      </div>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);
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
      style={{
        background: '#0A0A0A',
        padding: '7rem 1.5rem',
      }}
    >
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        {/* Title */}
        <div ref={titleRef} className="reveal" style={{ marginBottom: '3rem', textAlign: 'center' }}>
          <h2 style={{
            fontFamily: "'Anton', sans-serif",
            fontSize: 'clamp(2.5rem, 6vw, 4rem)',
            textTransform: 'uppercase',
            color: '#F5F4F0',
            lineHeight: 1,
            marginBottom: '0.75rem',
          }}>
            VOS <span style={{ color: '#C6F432' }}>QUESTIONS</span>
          </h2>
          <p style={{ fontSize: '0.95rem', color: 'rgba(245,244,240,0.45)' }}>
            Tout ce que tu veux savoir avant de te lancer.
          </p>
        </div>

        {/* Accordion */}
        <div>
          {faqs.map((item, i) => (
            <FAQItem
              key={i}
              item={item}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
