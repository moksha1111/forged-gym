import { useInView } from '../hooks/useInView';

export default function JoinCTA() {
  const [ref, visible] = useInView(0.2);

  return (
    <section className="relative overflow-hidden grain" style={{ minHeight: '520px' }}>
      {/* BG image */}
      <img
        src="https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&w=1400&q=80"
        alt="Train at Forged"
        className="absolute inset-0 w-full h-full object-cover"
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/75" />

      {/* Yellow left-bar accent */}
      <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-yellow" />

      <div
        ref={ref}
        className="relative z-10 flex flex-col items-center justify-center text-center px-6 py-24"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? 'none' : 'translateY(30px)',
          transition: 'opacity .8s ease, transform .8s ease',
        }}>

        <p className="font-body text-yellow text-xs font-semibold tracking-[0.5em] uppercase mb-6">
          The Next Step
        </p>

        <h2 className="font-display text-white mb-4"
            style={{ fontSize: 'clamp(56px, 11vw, 140px)', lineHeight: 0.9 }}>
          STOP
        </h2>
        <h2 className="font-display text-outline mb-4"
            style={{ fontSize: 'clamp(56px, 11vw, 140px)', lineHeight: 0.9 }}>
          WAITING
        </h2>
        <h2 className="font-display text-yellow mb-10"
            style={{ fontSize: 'clamp(56px, 11vw, 140px)', lineHeight: 0.9 }}>
          START NOW
        </h2>

        <p className="font-body text-chalk text-sm max-w-md leading-relaxed mb-10">
          Every day you delay is a day someone else is getting stronger. Your first class is on us.
          No contract. No risk. Just results.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <a href="#contact"
             className="font-body font-bold text-sm uppercase tracking-[0.2em] px-10 py-5 bg-yellow text-black hover:bg-white transition-colors">
            Claim Free Class
          </a>
          <a href="#pricing"
             className="font-body font-bold text-sm uppercase tracking-[0.2em] px-10 py-5 border border-white/30 text-white hover:border-yellow hover:text-yellow transition-colors">
            View Pricing
          </a>
        </div>
      </div>
    </section>
  );
}
