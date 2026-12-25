import { useEffect, useRef, useState } from 'react';

const stats = [
  { value: 150, suffix: '+', label: 'CLIENTS ACCOMPAGNÉS' },
  { value: 10, suffix: '', label: 'ANS D\'EXPÉRIENCE' },
  { value: '4,9', suffix: '/5', label: 'NOTE MOYENNE' },
  { value: 92, suffix: '%', label: 'OBJECTIFS ATTEINTS' },
];

function useCountUp(target, duration = 1800, start = false) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start || typeof target !== 'number') return;
    let startTime = null;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);

  return count;
}

function StatItem({ value, suffix, label, animate }) {
  const numericValue = typeof value === 'number' ? value : null;
  const count = useCountUp(numericValue ?? 0, 1800, animate && numericValue !== null);
  const displayValue = numericValue !== null ? count : value;

  return (
    <div style={{
      flex: '1 1 180px',
      textAlign: 'center',
      padding: '2.5rem 1rem',
    }}>
      <div style={{
        fontFamily: "'Anton', sans-serif",
        fontSize: 'clamp(3rem, 7vw, 5.5rem)',
        color: '#C6F432',
        lineHeight: 1,
        letterSpacing: '-0.01em',
      }}>
        {displayValue}{suffix}
      </div>
      <div style={{
        fontSize: '0.7rem',
        letterSpacing: '0.2em',
        color: 'rgba(245,244,240,0.6)',
        marginTop: '0.75rem',
        textTransform: 'uppercase',
        fontWeight: 600,
      }}>
        {label}
      </div>
    </div>
  );
}

export default function Stats() {
  const ref = useRef(null);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setAnimate(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      style={{
        background: '#0A0A0A',
        borderTop: '1px solid rgba(198,244,50,0.1)',
        borderBottom: '1px solid rgba(198,244,50,0.1)',
      }}
    >
      <div style={{
        maxWidth: '1280px',
        margin: '0 auto',
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'stretch',
      }}>
        {stats.map((stat, i) => (
          <div key={stat.label} style={{
            flex: '1 1 200px',
            display: 'flex',
            alignItems: 'center',
            borderRight: i < stats.length - 1 ? '1px solid rgba(245,244,240,0.08)' : 'none',
          }}>
            <StatItem {...stat} animate={animate} />
          </div>
        ))}
      </div>
    </section>
  );
}
