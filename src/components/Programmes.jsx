import { Check, Star, ArrowRight } from 'lucide-react';

const programmes = [
  {
    id: 'remise-forme',
    title: 'Remise en forme',
    subtitle: 'Reprendre le sport en douceur et durablement.',
    duration: '8 semaines · 2 séances/semaine',
    features: [
      'Bilan initial complet',
      'Programme personnalisé',
      'Accès au studio',
      'Conseils nutrition',
    ],
    price: 'Dès 240€/mois',
    popular: false,
  },
  {
    id: 'force-performance',
    title: 'Force & performance',
    subtitle: 'Gagner en force, en puissance, en technique.',
    duration: '12 semaines · 2-3 séances/semaine',
    features: [
      'Suivi hebdomadaire',
      'Programme périodisé',
      'Accès au studio illimité',
      'Plan nutrition sportive',
    ],
    price: 'Dès 320€/mois',
    popular: true,
  },
  {
    id: 'mobilite-posture',
    title: 'Mobilité & posture',
    subtitle: 'Soulager les tensions, bouger mieux, prévenir les blessures.',
    duration: '6 semaines · 2 séances/semaine',
    features: [
      'Bilan postural FMS',
      'Routines mobilité',
      'Accès au studio',
      'Suivi des progrès',
    ],
    price: 'Tarif sur demande',
    popular: false,
  },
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

export default function Programmes() {
  return (
    <section
      id="programmes"
      className="py-20 lg:py-32"
      style={{ backgroundColor: 'var(--color-black)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-12 lg:mb-16">
          <p className="section-label">Programmes</p>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 900,
              textTransform: 'uppercase',
              lineHeight: 0.9,
              fontSize: 'clamp(2.5rem, 8vw, 6.5rem)',
            }}
          >
            <span style={{ color: 'var(--color-white)' }}>Choisis ton </span>
            <span
              style={{
                color: 'transparent',
                WebkitTextStroke: '2px rgba(255,255,255,0.25)',
              }}
            >
              programme
            </span>
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch">
          {programmes.map((prog) => (
            <div
              key={prog.id}
              className="relative flex flex-col transition-transform duration-300 hover:-translate-y-1"
              style={{
                backgroundColor: prog.popular ? 'var(--color-lime)' : 'var(--color-card)',
                border: prog.popular ? 'none' : '1px solid #222',
                padding: '2rem 2rem 2rem 2rem',
              }}
            >
              {/* Badge populaire */}
              {prog.popular && (
                <div className="flex items-center gap-2 mb-4">
                  <Star size={13} style={{ color: 'var(--color-black)' }} />
                  <span
                    style={{
                      fontSize: '0.7rem',
                      fontWeight: 800,
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      color: 'var(--color-black)',
                    }}
                  >
                    Le plus populaire
                  </span>
                </div>
              )}

              {/* Title */}
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 900,
                  textTransform: 'uppercase',
                  fontSize: 'clamp(1.4rem, 2.5vw, 2rem)',
                  lineHeight: 1,
                  color: prog.popular ? 'var(--color-black)' : 'var(--color-white)',
                  marginBottom: '0.6rem',
                }}
              >
                {prog.title}
              </h3>

              {/* Subtitle */}
              <p
                className="text-sm leading-relaxed mb-4"
                style={{ color: prog.popular ? 'rgba(10,10,10,0.7)' : 'var(--color-gray)' }}
              >
                {prog.subtitle}
              </p>

              {/* Duration */}
              <p
                className="text-xs font-bold uppercase tracking-wider mb-5 pb-5"
                style={{
                  color: prog.popular ? 'var(--color-black)' : 'var(--color-lime)',
                  borderBottom: `1px solid ${prog.popular ? 'rgba(10,10,10,0.2)' : '#2a2a2a'}`,
                }}
              >
                {prog.duration}
              </p>

              {/* Features */}
              <ul className="flex flex-col gap-2.5 mb-6 flex-1">
                {prog.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <Check
                      size={14}
                      strokeWidth={2.5}
                      style={{
                        color: prog.popular ? 'var(--color-black)' : 'var(--color-lime)',
                        flexShrink: 0,
                        marginTop: '2px',
                      }}
                    />
                    <span style={{ color: prog.popular ? 'var(--color-black)' : 'var(--color-white)' }}>
                      {f}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Price */}
              <div
                className="mb-5"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 900,
                  fontSize: 'clamp(1.4rem, 3vw, 2rem)',
                  textTransform: 'uppercase',
                  color: prog.popular ? 'var(--color-black)' : 'var(--color-white)',
                }}
              >
                {prog.price}
              </div>

              {/* CTA */}
              <a
                href="#contact"
                onClick={(e) => handleAnchorClick(e, '#contact')}
                className="flex items-center justify-center gap-2 py-3 px-6 transition-all duration-200 hover:gap-3 active:scale-95"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  fontSize: '0.85rem',
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  /* Cards sombres → CTA lime plein / Card lime → CTA noir */
                  backgroundColor: prog.popular ? 'var(--color-black)' : 'var(--color-lime)',
                  color: prog.popular ? 'var(--color-white)' : 'var(--color-black)',
                }}
              >
                Demander ce programme
                <ArrowRight size={15} />
              </a>
            </div>
          ))}
        </div>

        {/* Note bas de page */}
        <p
          className="text-center text-sm mt-10"
          style={{ color: 'var(--color-gray)' }}
        >
          Tous les programmes incluent un bilan initial offert.
        </p>
      </div>
    </section>
  );
}
