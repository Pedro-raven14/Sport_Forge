import studioImg from '../assets/studio.jpg';
import coachingImg from '../assets/coaching.jpg';
import kettlebellImg from '../assets/kettlebell.jpg';
import stretchImg from '../assets/stretch.jpg';
import exteriorImg from '../assets/exterior.jpg';

export default function Studio() {
  return (
    <section
      id="resultats"
      className="py-20 lg:py-28"
      style={{ backgroundColor: 'var(--color-black)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-10 lg:mb-12">
          <p className="section-label">Ambiance</p>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 900,
              textTransform: 'uppercase',
              fontSize: 'clamp(2.5rem, 7vw, 5.5rem)',
              lineHeight: 0.9,
              color: 'var(--color-white)',
            }}
          >
            Le studio
          </h2>
        </div>

        {/*
          Grille maquette :
          ┌───────────────┬────────────┬────────────┐
          │               │  coaching  │ kettlebell │
          │    studio     │  (grand)   ├────────────┤
          │   (grand)     │            │  stretch   │
          └───────────────┴────────────┴────────────┘
          └──────── exterior (pleine largeur) ────────┘
        */}
        <div className="flex flex-col gap-3 lg:gap-4">

          {/* Rangée principale */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 lg:gap-4" style={{ height: '420px' }}>

            {/* Studio — colonne gauche large */}
            <div
              className="relative overflow-hidden group lg:col-span-1"
              style={{ height: '100%' }}
            >
              <img
                src={studioImg}
                alt="Espace d'entraînement baigné de lumière naturelle"
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                style={{ filter: 'grayscale(100%)', height: '100%' }}
              />
              <div
                className="absolute bottom-0 left-0 right-0 px-4 py-3"
                style={{
                  background: 'linear-gradient(to top, rgba(10,10,10,0.9) 0%, transparent 100%)',
                }}
              >
                <p className="text-xs font-medium" style={{ color: 'rgba(245,245,240,0.85)' }}>
                  Espace d&apos;entraînement baigné de lumière naturelle
                </p>
              </div>
            </div>

            {/* Colonne centrale — coaching grand */}
            <div
              className="relative overflow-hidden group lg:col-span-1"
              style={{ height: '100%' }}
            >
              <img
                src={coachingImg}
                alt="Coach accompagnant une cliente"
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                style={{ filter: 'grayscale(100%)', height: '100%' }}
              />
            </div>

            {/* Colonne droite — 2 petites empilées */}
            <div className="flex flex-col gap-3 lg:gap-4 lg:col-span-1" style={{ height: '100%' }}>

              {/* Kettlebell */}
              <div
                className="relative overflow-hidden group flex-1"
              >
                <img
                  src={kettlebellImg}
                  alt="Détail kettlebell et chalk"
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  style={{ filter: 'grayscale(100%)' }}
                />
              </div>

              {/* Stretch */}
              <div
                className="relative overflow-hidden group flex-1"
              >
                <img
                  src={stretchImg}
                  alt="Moment de calme, étirement et respiration"
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  style={{ filter: 'grayscale(100%)' }}
                />
                <div
                  className="absolute bottom-0 left-0 right-0 px-3 py-2"
                  style={{
                    background: 'linear-gradient(to top, rgba(10,10,10,0.9) 0%, transparent 100%)',
                  }}
                >
                  <p className="text-xs" style={{ color: 'rgba(245,245,240,0.8)' }}>
                    Moment de calme · étirement et respiration
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Exterior — pleine largeur */}
          <div
            className="relative overflow-hidden group"
            style={{ height: '200px' }}
          >
            <img
              src={exteriorImg}
              alt="Façade extérieure du studio FORGE à Lille"
              className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              style={{ filter: 'grayscale(100%)' }}
            />
            {/* Logo watermark */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 900,
                  fontSize: 'clamp(2.5rem, 8vw, 5rem)',
                  letterSpacing: '0.35em',
                  color: 'rgba(245,245,240,0.12)',
                  textTransform: 'uppercase',
                }}
              >
                FORGE
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
