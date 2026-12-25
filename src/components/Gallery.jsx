import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';

import studioImg from '../assets/studio (1).jpg';
import coachingImg from '../assets/coaching (1).jpg';
import kettlebellImg from '../assets/kettlebell (1).jpg';
import stretchImg from '../assets/stretch (1).jpg';
import exteriorImg from '../assets/exterior (1).jpg';
import coachImg from '../assets/coach (1).jpg';

const images = [
  { src: studioImg, alt: 'Studio FORGE — espace d\'entraînement', span: 'large' },
  { src: coachingImg, alt: 'Séance coaching personnalisé', span: 'medium' },
  { src: kettlebellImg, alt: 'Entraînement kettlebell', span: 'small' },
  { src: stretchImg, alt: 'Mobilité et étirements', span: 'small' },
  { src: exteriorImg, alt: 'Extérieur du studio', span: 'medium' },
  { src: coachImg, alt: 'Alex Rivière — Coach FORGE', span: 'medium' },
];

export default function Gallery() {
  const titleRef = useRef(null);
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) titleRef.current?.classList.add('visible'); },
      { threshold: 0.2 }
    );
    if (titleRef.current) observer.observe(titleRef.current);
    return () => observer.disconnect();
  }, []);

  // Close lightbox on Escape
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') setLightbox(null); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  return (
    <section
      style={{
        background: '#0A0A0A',
        padding: '7rem 1.5rem',
      }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        {/* Label */}
        <p style={{
          fontSize: '0.7rem',
          letterSpacing: '0.25em',
          color: '#FF6B35',
          textTransform: 'uppercase',
          fontWeight: 700,
          marginBottom: '0.75rem',
        }}>
          AMBIANCE
        </p>

        {/* Title */}
        <div ref={titleRef} className="reveal" style={{ marginBottom: '3rem' }}>
          <h2 style={{
            fontFamily: "'Anton', sans-serif",
            fontSize: 'clamp(2.5rem, 6vw, 5rem)',
            textTransform: 'uppercase',
            color: '#F5F4F0',
            lineHeight: 1,
          }}>
            LE <span style={{ color: '#C6F432' }}>STUDIO</span>
          </h2>
        </div>

        {/* Masonry-like grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gridTemplateRows: 'auto',
          gap: '1rem',
        }}>
          {/* Large image spanning 2 rows */}
          <div
            style={{
              gridColumn: '1',
              gridRow: '1 / 3',
              overflow: 'hidden',
              borderRadius: '8px',
              cursor: 'zoom-in',
              position: 'relative',
            }}
            onClick={() => setLightbox(images[0])}
          >
            <img
              src={images[0].src}
              alt={images[0].alt}
              loading="lazy"
              className="gallery-img"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', minHeight: '300px' }}
            />
          </div>

          {/* Top right — coach with client */}
          <div
            style={{ gridColumn: '2', gridRow: '1', overflow: 'hidden', borderRadius: '8px', cursor: 'zoom-in', aspectRatio: '4/3' }}
            onClick={() => setLightbox(images[1])}
          >
            <img src={images[1].src} alt={images[1].alt} loading="lazy" className="gallery-img"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
          </div>

          {/* Kettlebell */}
          <div
            style={{ gridColumn: '3', gridRow: '1', overflow: 'hidden', borderRadius: '8px', cursor: 'zoom-in', aspectRatio: '4/3' }}
            onClick={() => setLightbox(images[2])}
          >
            <img src={images[2].src} alt={images[2].alt} loading="lazy" className="gallery-img"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
          </div>

          {/* Stretch */}
          <div
            style={{ gridColumn: '2', gridRow: '2', overflow: 'hidden', borderRadius: '8px', cursor: 'zoom-in', aspectRatio: '4/3' }}
            onClick={() => setLightbox(images[3])}
          >
            <img src={images[3].src} alt={images[3].alt} loading="lazy" className="gallery-img"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
          </div>

          {/* Exterior */}
          <div
            style={{ gridColumn: '3', gridRow: '2', overflow: 'hidden', borderRadius: '8px', cursor: 'zoom-in', aspectRatio: '4/3' }}
            onClick={() => setLightbox(images[4])}
          >
            <img src={images[4].src} alt={images[4].alt} loading="lazy" className="gallery-img"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          onClick={() => setLightbox(null)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.93)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem',
          }}
        >
          <button
            onClick={() => setLightbox(null)}
            aria-label="Fermer"
            style={{
              position: 'absolute',
              top: '1.5rem',
              right: '1.5rem',
              background: 'transparent',
              border: 'none',
              color: '#F5F4F0',
            }}
          >
            <X size={36} />
          </button>
          <img
            src={lightbox.src}
            alt={lightbox.alt}
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: '90vw',
              maxHeight: '85vh',
              objectFit: 'contain',
              borderRadius: '8px',
              boxShadow: '0 0 80px rgba(0,0,0,0.8)',
            }}
          />
        </div>
      )}

      <style>{`
        @media (max-width: 680px) {
          .gallery-grid { grid-template-columns: 1fr 1fr !important; }
        }
      `}</style>
    </section>
  );
}
