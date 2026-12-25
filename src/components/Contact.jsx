import { useState } from 'react';
import { ArrowRight, Mail, Globe, Play, Users } from 'lucide-react';

const objectives = [
  'Perdre du poids',
  'Gagner en force',
  'Mobilité & posture',
  'Remise en forme',
  'Autre',
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    prenom: '',
    telephone: '',
    email: '',
    objectif: '',
    disponibilites: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="py-20 lg:py-32"
      style={{ backgroundColor: '#f5f4f0' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">

          {/* Left — accroche */}
          <div className="flex flex-col justify-center">

            {/* Badge dispo */}
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 text-sm font-semibold w-fit"
              style={{
                backgroundColor: 'var(--color-black)',
                color: 'var(--color-white)',
              }}
            >
              <span
                className="w-2 h-2 rounded-full animate-pulse-dot"
                style={{ backgroundColor: 'var(--color-lime)' }}
              />
              3 places disponibles ce mois-ci
            </div>

            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 900,
                textTransform: 'uppercase',
                fontSize: 'clamp(2.5rem, 6vw, 5rem)',
                lineHeight: 0.9,
                color: 'var(--color-black)',
                marginBottom: '1.5rem',
              }}
            >
              Prêt à passer<br />
              <em style={{ fontStyle: 'italic' }}>à l&apos;action ?</em>
            </h2>

            <p className="text-base leading-relaxed mb-8" style={{ color: '#555' }}>
              Réserve ton bilan offert — 45 minutes, zéro engagement, 100% utile.
            </p>

            {/* Contact direct */}
            <div className="mb-8">
              <p className="text-sm mb-3" style={{ color: '#888' }}>
                Ou écris-moi direct :
              </p>
              <a
                href="mailto:hello@forge-lille.fr"
                className="flex items-center gap-2 text-sm font-semibold underline transition-colors hover:opacity-70"
                style={{ color: 'var(--color-black)' }}
              >
                <Mail size={15} />
                hello@forge-lille.fr
              </a>
            </div>

            {/* Réseaux sociaux */}
            <div className="flex gap-3">
              {[
                { icon: Globe, label: 'Instagram' },
                { icon: Play, label: 'YouTube' },
                { icon: Users, label: 'LinkedIn' },
              ].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-10 h-10 flex items-center justify-center border transition-all duration-200 hover:bg-black hover:text-white"
                  style={{
                    border: '1px solid rgba(10,10,10,0.25)',
                    color: 'var(--color-black)',
                  }}
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>
          </div>

          {/* Right — formulaire */}
          <div
            className="p-8 lg:p-10"
            style={{ backgroundColor: 'var(--color-black)' }}
          >
            {submitted ? (
              <div className="flex flex-col items-center justify-center text-center gap-4 py-16">
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: 'var(--color-lime)' }}
                >
                  <ArrowRight size={28} style={{ color: 'var(--color-black)' }} />
                </div>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 900,
                    fontSize: '1.8rem',
                    textTransform: 'uppercase',
                    color: 'var(--color-white)',
                  }}
                >
                  C&apos;est noté !
                </h3>
                <p className="text-sm" style={{ color: 'var(--color-gray)' }}>
                  Je te recontacte sous 24h. Prépare-toi.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>

                {/* Prénom + Téléphone */}
                <div className="grid grid-cols-2 gap-3 mb-3">
                  <div>
                    <label
                      htmlFor="prenom"
                      className="block text-xs font-bold uppercase tracking-widest mb-2"
                      style={{ color: 'var(--color-gray)' }}
                    >
                      Prénom
                    </label>
                    <input
                      id="prenom"
                      name="prenom"
                      type="text"
                      required
                      value={form.prenom}
                      onChange={handleChange}
                      className="w-full px-4 py-3 text-sm outline-none"
                      style={{
                        backgroundColor: 'var(--color-white)',
                        border: 'none',
                        color: 'var(--color-black)',
                      }}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="telephone"
                      className="block text-xs font-bold uppercase tracking-widest mb-2"
                      style={{ color: 'var(--color-gray)' }}
                    >
                      Téléphone
                    </label>
                    <input
                      id="telephone"
                      name="telephone"
                      type="tel"
                      value={form.telephone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 text-sm outline-none"
                      style={{
                        backgroundColor: 'var(--color-white)',
                        border: 'none',
                        color: 'var(--color-black)',
                      }}
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="mb-3">
                  <label
                    htmlFor="email"
                    className="block text-xs font-bold uppercase tracking-widest mb-2"
                    style={{ color: 'var(--color-gray)' }}
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 text-sm outline-none"
                    style={{
                      backgroundColor: 'var(--color-white)',
                      border: 'none',
                      color: 'var(--color-black)',
                    }}
                  />
                </div>

                {/* Objectif */}
                <div className="mb-3">
                  <label
                    htmlFor="objectif"
                    className="block text-xs font-bold uppercase tracking-widest mb-2"
                    style={{ color: 'var(--color-gray)' }}
                  >
                    Objectif principal
                  </label>
                  <select
                    id="objectif"
                    name="objectif"
                    value={form.objectif}
                    onChange={handleChange}
                    className="w-full px-4 py-3 text-sm outline-none appearance-none"
                    style={{
                      backgroundColor: 'var(--color-white)',
                      border: 'none',
                      color: form.objectif ? 'var(--color-black)' : '#888',
                    }}
                  >
                    <option value="">Choisis ton objectif</option>
                    {objectives.map((o) => (
                      <option key={o} value={o}>{o}</option>
                    ))}
                  </select>
                </div>

                {/* Disponibilités */}
                <div className="mb-6">
                  <label
                    htmlFor="disponibilites"
                    className="block text-xs font-bold uppercase tracking-widest mb-2"
                    style={{ color: 'var(--color-gray)' }}
                  >
                    Disponibilités
                  </label>
                  <textarea
                    id="disponibilites"
                    name="disponibilites"
                    rows={3}
                    value={form.disponibilites}
                    onChange={handleChange}
                    className="w-full px-4 py-3 text-sm outline-none resize-none"
                    style={{
                      backgroundColor: 'var(--color-white)',
                      border: 'none',
                      color: 'var(--color-black)',
                    }}
                    placeholder="Ex : mardi et jeudi soir, samedi matin"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 py-4 px-6 transition-all duration-200 active:scale-95 hover:opacity-90"
                  style={{
                    backgroundColor: 'var(--color-lime)',
                    color: 'var(--color-black)',
                    fontFamily: 'var(--font-display)',
                    fontWeight: 700,
                    fontSize: '0.9rem',
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                  }}
                >
                  Je réserve mon bilan offert
                  <ArrowRight size={16} />
                </button>

                <p className="text-xs text-center mt-3" style={{ color: 'var(--color-gray)' }}>
                  Réponse sous 24h. Aucune carte bancaire demandée.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
