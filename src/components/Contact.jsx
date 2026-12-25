import { useState, useRef, useEffect } from 'react';
import { Mail } from 'lucide-react';

// Icônes sociales SVG inline
const InstagramIcon = ({ size = 17 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
);

const YoutubeIcon = ({ size = 17 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/>
    <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"/>
  </svg>
);

const LinkedinIcon = ({ size = 17 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect x="2" y="9" width="4" height="12"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
);

export default function Contact() {
  const [form, setForm] = useState({
    prenom: '',
    email: '',
    telephone: '',
    objectif: '',
    disponibilites: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});
  const titleRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) titleRef.current?.classList.add('visible'); },
      { threshold: 0.15 }
    );
    if (titleRef.current) observer.observe(titleRef.current);
    return () => observer.disconnect();
  }, []);

  const validate = () => {
    const e = {};
    if (!form.prenom.trim()) e.prenom = 'Requis';
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Email invalide';
    if (!form.objectif) e.objectif = 'Requis';
    return e;
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    const e = validate();
    if (Object.keys(e).length > 0) {
      setErrors(e);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const inputStyle = (hasError) => ({
    width: '100%',
    background: '#111111',
    border: `1px solid ${hasError ? '#FF6B35' : 'rgba(245,244,240,0.12)'}`,
    borderRadius: '4px',
    padding: '14px 16px',
    color: '#F5F4F0',
    fontSize: '0.95rem',
    outline: 'none',
    transition: 'border-color 0.2s',
    fontFamily: "'Inter', sans-serif",
  });

  const labelStyle = {
    display: 'block',
    fontSize: '0.8rem',
    fontWeight: 600,
    color: 'rgba(245,244,240,0.6)',
    marginBottom: '6px',
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
  };

  return (
    <section
      id="contact"
      style={{
        background: '#0A0A0A',
        padding: '7rem 1.5rem',
        borderTop: '1px solid rgba(245,244,240,0.06)',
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
        {/* Left — text */}
        <div ref={titleRef} className="reveal" style={{ flex: '0 0 auto', maxWidth: '400px' }}>
          {/* Availability badge */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '7px',
            border: '1px solid rgba(198,244,50,0.25)',
            borderRadius: '20px',
            padding: '5px 14px',
            fontSize: '0.75rem',
            color: 'rgba(245,244,240,0.7)',
            marginBottom: '1.5rem',
          }}>
            <span style={{ width: '7px', height: '7px', background: '#C6F432', borderRadius: '50%' }} className="animate-pulse-dot" />
            3 places disponibles en novembre
          </div>

          <h2 style={{
            fontFamily: "'Anton', sans-serif",
            fontSize: 'clamp(2.5rem, 5vw, 4rem)',
            textTransform: 'uppercase',
            color: '#F5F4F0',
            lineHeight: 1.05,
            marginBottom: '1rem',
          }}>
            PRÊT À PASSER<br />À L'<em style={{ color: '#C6F432' }}>ACTION ?</em>
          </h2>

          <p style={{
            fontSize: '0.95rem',
            color: 'rgba(245,244,240,0.6)',
            lineHeight: 1.7,
            marginBottom: '2rem',
          }}>
            Réserve ton bilan offert — 45 minutes, zéro engagement, 100% utile.
          </p>

          <p style={{
            fontSize: '0.65rem',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: 'rgba(245,244,240,0.35)',
            marginBottom: '0.75rem',
            fontWeight: 600,
          }}>
            OU ÉCRIS-MOI DIRECT
          </p>

          <a
            href="mailto:hello@forge-cotonou.bj"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              color: '#F5F4F0',
              textDecoration: 'none',
              fontSize: '0.95rem',
              marginBottom: '2rem',
              transition: 'color 0.2s',
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = '#C6F432'}
            onMouseLeave={(e) => e.currentTarget.style.color = '#F5F4F0'}
          >
            <Mail size={18} />
            hello@forge-cotonou.bj
          </a>

          {/* Social */}
          <div style={{ display: 'flex', gap: '12px' }}>
            {[
              { icon: InstagramIcon, label: 'Instagram' },
              { icon: YoutubeIcon, label: 'YouTube' },
              { icon: LinkedinIcon, label: 'LinkedIn' },
            ].map(({ icon: Icon, label }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                style={{
                  width: '40px',
                  height: '40px',
                  border: '1px solid rgba(245,244,240,0.2)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#F5F4F0',
                  textDecoration: 'none',
                  transition: 'border-color 0.2s, color 0.2s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = '#C6F432';
                  e.currentTarget.style.color = '#C6F432';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(245,244,240,0.2)';
                  e.currentTarget.style.color = '#F5F4F0';
                }}
              >
                <Icon size={17} />
              </a>
            ))}
          </div>
        </div>

        {/* Right — form */}
        <div style={{ flex: '1 1 340px' }}>
          {submitted ? (
            <div style={{
              background: '#111111',
              border: '1px solid rgba(198,244,50,0.25)',
              borderRadius: '8px',
              padding: '3rem 2rem',
              textAlign: 'center',
            }}>
              <div style={{
                fontFamily: "'Anton', sans-serif",
                fontSize: '1.8rem',
                color: '#C6F432',
                marginBottom: '1rem',
                textTransform: 'uppercase',
              }}>
                C'est noté !
              </div>
              <p style={{ color: 'rgba(245,244,240,0.7)', lineHeight: 1.7 }}>
                Je te recontacte sous 24h. Prépare-toi. 🔥
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '1.25rem',
                marginBottom: '1.25rem',
              }}>
                {/* Prénom */}
                <div>
                  <label style={labelStyle} htmlFor="prenom">Prénom</label>
                  <input
                    id="prenom"
                    type="text"
                    placeholder="Ton prénom"
                    value={form.prenom}
                    onChange={(e) => setForm({ ...form, prenom: e.target.value })}
                    style={inputStyle(errors.prenom)}
                    onFocus={(e) => e.target.style.borderColor = '#C6F432'}
                    onBlur={(e) => e.target.style.borderColor = errors.prenom ? '#FF6B35' : 'rgba(245,244,240,0.12)'}
                  />
                  {errors.prenom && <p style={{ color: '#FF6B35', fontSize: '0.75rem', marginTop: '4px' }}>{errors.prenom}</p>}
                </div>

                {/* Téléphone */}
                <div>
                  <label style={labelStyle} htmlFor="telephone">Téléphone</label>
                  <input
                    id="telephone"
                    type="tel"
                    placeholder="+229 01 00 00 00 00"
                    value={form.telephone}
                    onChange={(e) => setForm({ ...form, telephone: e.target.value })}
                    style={inputStyle(false)}
                    onFocus={(e) => e.target.style.borderColor = '#C6F432'}
                    onBlur={(e) => e.target.style.borderColor = 'rgba(245,244,240,0.12)'}
                  />
                </div>
              </div>

              {/* Email */}
              <div style={{ marginBottom: '1.25rem' }}>
                <label style={labelStyle} htmlFor="email">Email</label>
                <input
                  id="email"
                  type="email"
                  placeholder="toi@email.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  style={inputStyle(errors.email)}
                  onFocus={(e) => e.target.style.borderColor = '#C6F432'}
                  onBlur={(e) => e.target.style.borderColor = errors.email ? '#FF6B35' : 'rgba(245,244,240,0.12)'}
                />
                {errors.email && <p style={{ color: '#FF6B35', fontSize: '0.75rem', marginTop: '4px' }}>{errors.email}</p>}
              </div>

              {/* Objectif */}
              <div style={{ marginBottom: '1.25rem' }}>
                <label style={labelStyle} htmlFor="objectif">Objectif principal</label>
                <select
                  id="objectif"
                  value={form.objectif}
                  onChange={(e) => setForm({ ...form, objectif: e.target.value })}
                  style={{
                    ...inputStyle(errors.objectif),
                    appearance: 'none',
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23C6F432' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E")`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'right 16px center',
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#C6F432'}
                  onBlur={(e) => e.target.style.borderColor = errors.objectif ? '#FF6B35' : 'rgba(245,244,240,0.12)'}
                >
                  <option value="" style={{ background: '#111' }}>Choisis ton objectif</option>
                  <option value="poids" style={{ background: '#111' }}>Perdre du poids</option>
                  <option value="force" style={{ background: '#111' }}>Gagner en force</option>
                  <option value="mobilite" style={{ background: '#111' }}>Mobilité & posture</option>
                  <option value="remise" style={{ background: '#111' }}>Remise en forme</option>
                  <option value="autre" style={{ background: '#111' }}>Autre</option>
                </select>
                {errors.objectif && <p style={{ color: '#FF6B35', fontSize: '0.75rem', marginTop: '4px' }}>{errors.objectif}</p>}
              </div>

              {/* Disponibilités */}
              <div style={{ marginBottom: '1.75rem' }}>
                <label style={labelStyle} htmlFor="disponibilites">Disponibilités</label>
                <textarea
                  id="disponibilites"
                  placeholder="Ex : mardi et jeudi soir, samedi matin"
                  value={form.disponibilites}
                  onChange={(e) => setForm({ ...form, disponibilites: e.target.value })}
                  rows={3}
                  style={{
                    ...inputStyle(false),
                    resize: 'vertical',
                    minHeight: '90px',
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#C6F432'}
                  onBlur={(e) => e.target.style.borderColor = 'rgba(245,244,240,0.12)'}
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="btn-press"
                style={{
                  width: '100%',
                  background: '#C6F432',
                  color: '#0A0A0A',
                  fontWeight: 700,
                  fontSize: '1rem',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  padding: '18px',
                  border: 'none',
                  borderRadius: '4px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  marginBottom: '1rem',
                }}
              >
                JE RÉSERVE MON BILAN OFFERT →
              </button>

              <p style={{
                textAlign: 'center',
                fontSize: '0.78rem',
                color: 'rgba(245,244,240,0.35)',
              }}>
                Réponse sous 24h. Aucune carte bancaire demandée.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
