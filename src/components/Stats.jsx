import { useEffect, useState } from 'react';
import { useInView } from '../hooks/useInView';

const numbers = [
  { value: 2400, suffix: '+', label: 'Active Members'    },
  { value: 34,   suffix: '',  label: 'Expert Coaches'    },
  { value: 98,   suffix: '%', label: 'Retention Rate'    },
  { value: 10,   suffix: '+', label: 'Years in Business' },
];

function AnimatedNum({ value, suffix, label, trigger }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!trigger) return;
    let raf;
    const start = performance.now();
    const duration = 1600;
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      setCount(Math.floor(ease * value));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setCount(value);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [trigger, value]);

  return (
    <div className="flex flex-col items-center">
      <p className="font-display text-black leading-none" style={{ fontSize: 'clamp(52px, 8vw, 96px)' }}>
        {count.toLocaleString()}{suffix}
      </p>
      <p className="font-body text-black/60 text-xs font-semibold tracking-[0.3em] uppercase mt-2">{label}</p>
    </div>
  );
}

export default function Stats() {
  const [ref, visible] = useInView(0.2);

  return (
    /* Full yellow background section — completely breaks the dark monotony */
    <section className="bg-yellow clip-diagonal-both relative overflow-hidden py-32">
      {/* Giant ghost text behind numbers */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <span className="font-display text-black/5 whitespace-nowrap"
              style={{ fontSize: 'clamp(100px, 25vw, 320px)' }}>FORGED</span>
      </div>

      <div ref={ref} className="relative z-10 max-w-5xl mx-auto px-6 md:px-12">
        <p className="font-body text-black/50 text-xs font-semibold tracking-[0.5em] uppercase text-center mb-4">By the Numbers</p>
        <h2 className="font-display text-black text-center mb-16"
            style={{ fontSize: 'clamp(40px, 7vw, 88px)' }}>THE PROOF IS HERE</h2>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-4">
          {numbers.map((n, i) => (
            <div key={n.label}
                 className="transition-all duration-700"
                 style={{
                   opacity: visible ? 1 : 0,
                   transform: visible ? 'none' : 'translateY(30px)',
                   transitionDelay: `${i * 120}ms`
                 }}>
              <AnimatedNum {...n} trigger={visible} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
