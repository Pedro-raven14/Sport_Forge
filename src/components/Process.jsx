const steps = [
  {
    num: '01',
    title: 'Tu remplis le formulaire',
    description: '2 minutes, on apprend à se connaître.',
  },
  {
    num: '02',
    title: 'Bilan offert',
    description: '45 min en visio ou au studio pour évaluer ton niveau et tes objectifs.',
  },
  {
    num: '03',
    title: 'On construit ton plan',
    description: 'Un programme sur mesure, un rythme adapté à ta vie.',
  },
  {
    num: '04',
    title: "Tu t'y mets",
    description: 'Et je suis là à chaque étape.',
  },
];

export default function Process() {
  return (
    <section
      className="py-20 lg:py-32"
      style={{ backgroundColor: '#f5f4f0' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-14 lg:mb-20">
          <p className="section-label" style={{ color: 'var(--color-gray)' }}>Le process</p>
          <h2
            className="heading-xl"
            style={{ fontSize: 'clamp(2.5rem, 7vw, 5.5rem)', color: 'var(--color-black)' }}
          >
            Comment démarrer
          </h2>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 relative">

          {/* Ligne de connexion desktop */}
          <div
            className="absolute top-10 left-0 right-0 h-px hidden lg:block"
            style={{ backgroundColor: 'rgba(10,10,10,0.12)', zIndex: 0 }}
          />

          {steps.map((step, i) => (
            <div key={step.num} className="relative flex flex-col gap-4">
              {/* Circle */}
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center relative z-10 shrink-0"
                style={{ backgroundColor: 'var(--color-black)' }}
              >
                <span
                  className="font-display font-900 text-lg"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 900,
                    color: 'var(--color-lime)',
                  }}
                >
                  {step.num}
                </span>
              </div>

              {/* Content */}
              <div>
                <h3
                  className="text-base font-semibold mb-1"
                  style={{ color: 'var(--color-black)' }}
                >
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: '#666666' }}>
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
