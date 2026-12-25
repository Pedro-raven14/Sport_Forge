import { useEffect, useRef, useState } from 'react';

const stats = [
  { value: 150, suffix: '+', label: 'Clients accompagnés' },
  { value: 10, suffix: '', label: "Ans d'expérience" },
  { value: 4.9, suffix: '/5', label: 'Note moyenne', decimal: true },
  { value: 92, suffix: '%', label: 'Objectifs atteints' },
];

function AnimatedNumber({ target, suffix, decimal }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 1600;
          const steps = 60;
          const increment = target / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              setCount(target);
              clearInterval(timer);
            } else {
              setCount(decimal ? Math.round(current * 10) / 10 : Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, decimal]);

  const display = decimal ? count.toFixed(1).replace('.', ',') : count;

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section
      id="stats"
      className="py-16 lg:py-24"
      style={{ backgroundColor: 'var(--color-black)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x"
          style={{ borderColor: 'rgba(255,255,255,0.08)' }}
        >
          {stats.map((stat, i) => (
            <div
              key={i}
              className="flex flex-col items-center lg:items-center text-center px-4 lg:px-8 py-4"
            >
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 900,
                  fontSize: 'clamp(3.5rem, 8vw, 6.5rem)',
                  color: 'var(--color-lime)',
                  lineHeight: 1,
                  marginBottom: '0.5rem',
                }}
              >
                <AnimatedNumber
                  target={stat.value}
                  suffix={stat.suffix}
                  decimal={stat.decimal}
                />
              </div>
              <p
                className="text-xs font-bold uppercase tracking-widest"
                style={{ color: 'var(--color-gray)' }}
              >
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
