import { BarChart2, Target, Handshake, TrendingUp } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: BarChart2,
    title: 'Bilan complet',
    description:
      "Test de force, mobilité, posturologie. On part de là où tu es, pas d'où tu devrais être.",
  },
  {
    number: '02',
    icon: Target,
    title: 'Programme sur mesure',
    description:
      "Un plan d'entraînement adapté à ton corps, ton emploi du temps, tes objectifs. Rien de générique.",
  },
  {
    number: '03',
    icon: Handshake,
    title: 'Accompagnement',
    description:
      "Suivi hebdomadaire, ajustements, conseils nutrition. Tu n'es jamais seul.",
  },
  {
    number: '04',
    icon: TrendingUp,
    title: 'Résultats durables',
    description:
      "On construit des habitudes qui tiennent. Pas juste un été.",
  },
];

export default function Methode() {
  return (
    <section
      id="methode"
      className="py-20 lg:py-32"
      style={{ backgroundColor: '#f5f4f0' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-12 lg:mb-16">
          <p className="section-label" style={{ color: 'var(--color-gray)' }}>La méthode</p>
          <h2
            className="heading-xl mb-4"
            style={{
              fontSize: 'clamp(2.5rem, 6vw, 5rem)',
              color: 'var(--color-black)',
            }}
          >
            La méthode{' '}
            <span
              className="inline-block px-3 py-1"
              style={{
                backgroundColor: 'var(--color-black)',
                color: 'var(--color-lime)',
              }}
            >
              FORGE
            </span>
          </h2>
          <p
            className="text-base max-w-xl"
            style={{ color: '#444444' }}
          >
            Pas de programme copié-collé. Pas de slogans. Juste un plan construit pour{' '}
            <strong style={{ color: 'var(--color-black)', fontStyle: 'italic' }}>TOI.</strong>
          </p>
        </div>

        {/* Grid des étapes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="card-dark relative overflow-hidden p-8 lg:p-10 group hover:border-lime-400 transition-colors duration-300"
                style={{
                  backgroundColor: 'var(--color-dark)',
                  border: '1px solid #222',
                }}
              >
                {/* Numéro en filigrane */}
                <span
                  className="absolute right-4 top-1/2 -translate-y-1/2 select-none pointer-events-none font-display font-900"
                  style={{
                    fontSize: 'clamp(5rem, 12vw, 9rem)',
                    fontWeight: 900,
                    fontFamily: 'var(--font-display)',
                    color: 'rgba(255,255,255,0.04)',
                    lineHeight: 1,
                  }}
                >
                  {step.number}
                </span>

                {/* Icon + numéro */}
                <div className="flex items-center gap-3 mb-5">
                  <div
                    className="w-10 h-10 flex items-center justify-center rounded"
                    style={{ backgroundColor: 'rgba(200,244,0,0.12)' }}
                  >
                    <Icon size={20} style={{ color: 'var(--color-lime)' }} />
                  </div>
                  <span
                    className="text-xs font-semibold tracking-widest uppercase"
                    style={{ color: 'var(--color-gray)' }}
                  >
                    {step.number}
                  </span>
                </div>

                {/* Title */}
                <h3
                  className="heading-xl mb-3"
                  style={{
                    fontSize: 'clamp(1.4rem, 3vw, 2rem)',
                    color: 'var(--color-white)',
                  }}
                >
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-sm leading-relaxed" style={{ color: 'var(--color-gray)' }}>
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
