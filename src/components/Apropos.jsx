import { ShieldCheck } from 'lucide-react';
import coachImg from '../assets/coach.jpg';

const certifications = [
  'BPJEPS AF',
  'Certifié FMS (Functional Movement Screen)',
  'Préparation physique – Certif. CQP',
  'Nutrition sportive',
];

export default function Apropos() {
  return (
    <section
      id="apropos"
      className="py-20 lg:py-32"
      style={{ backgroundColor: '#f5f4f0' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">

          {/* Image côté gauche */}
          <div className="relative">
            <div
              className="overflow-hidden"
              style={{ aspectRatio: '3/4', maxHeight: '680px' }}
            >
              <img
                src={coachImg}
                alt="Alex Rivière, coach sportif certifié"
                className="w-full h-full object-cover object-top"
                style={{ filter: 'grayscale(100%)' }}
              />
            </div>

            {/* Badge coach certifié */}
            <div
              className="absolute bottom-6 left-6 flex items-center gap-2 px-5 py-3"
              style={{ backgroundColor: 'var(--color-lime)' }}
            >
              <ShieldCheck size={18} style={{ color: 'var(--color-black)' }} />
              <span
                className="font-display font-700 text-sm uppercase tracking-wide"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  color: 'var(--color-black)',
                }}
              >
                Coach certifié
              </span>
            </div>
          </div>

          {/* Contenu côté droit */}
          <div className="flex flex-col justify-center">
            <p className="section-label" style={{ color: 'var(--color-gray)' }}>À propos</p>

            <h2
              className="heading-xl mb-6"
              style={{
                fontSize: 'clamp(2rem, 5vw, 4rem)',
                color: 'var(--color-black)',
              }}
            >
              Salut, moi<br />
              c&apos;est{' '}
              <em style={{ color: 'var(--color-black)', fontStyle: 'italic' }}>Alex.</em>
            </h2>

            <div className="flex flex-col gap-4 mb-8">
              <p className="text-base leading-relaxed" style={{ color: '#333333' }}>
                Je suis coach sportif depuis 10 ans. J&apos;ai accompagné des cadres surmenés, des
                parents débordés, des entrepreneurs pressés, des gens qui pensaient que le sport
                n&apos;était pas pour eux.
              </p>
              <p className="text-base leading-relaxed" style={{ color: '#333333' }}>
                Ma conviction : tout le monde peut progresser, à condition d&apos;avoir la bonne
                méthode et le bon accompagnement. Pas de programme miracle, pas de régime à la mode.
                Juste du travail intelligent, adapté à{' '}
                <strong style={{ color: 'var(--color-black)' }}>TON</strong> corps et à{' '}
                <strong style={{ color: 'var(--color-black)' }}>TA</strong> vie.
              </p>
              <p className="text-base leading-relaxed" style={{ color: '#333333' }}>
                Mon objectif avec FORGE : que tu repartes plus fort, plus confiant, et que ça tienne
                dans le temps.
              </p>
            </div>

            {/* Certifications */}
            <div className="flex flex-wrap gap-2 mb-8">
              {certifications.map((cert) => (
                <span
                  key={cert}
                  className="px-3 py-1.5 text-xs font-semibold uppercase tracking-wide"
                  style={{
                    backgroundColor: 'rgba(10,10,10,0.08)',
                    color: 'var(--color-black)',
                    border: '1px solid rgba(10,10,10,0.15)',
                  }}
                >
                  {cert}
                </span>
              ))}
            </div>

            {/* Note italique */}
            <p className="text-sm italic mb-8" style={{ color: '#666666' }}>
              Ancien compétiteur de force athlétique, passionné de sports de pleine nature.
            </p>

            {/* Signature */}
            <div
              className="font-display"
              style={{
                fontFamily: 'Georgia, serif',
                fontStyle: 'italic',
                fontSize: '2rem',
                color: 'var(--color-black)',
                fontWeight: 400,
              }}
            >
              Alex Rivière
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
