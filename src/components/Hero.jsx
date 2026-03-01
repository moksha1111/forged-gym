export default function Hero() {
  return (
    <section className="relative min-h-screen bg-black overflow-hidden flex flex-col">

      {/* Full-bleed background image */}
      <img
        src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1600&q=85"
        alt="Athlete training"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Layered overlays */}
      <div className="absolute inset-0 bg-black/60" />
      <div className="absolute inset-0"
           style={{ background: 'linear-gradient(to top, #0A0A0A 0%, transparent 50%)' }} />
      <div className="absolute inset-0"
           style={{ background: 'linear-gradient(to right, #0A0A0A 0%, transparent 60%)' }} />

      {/* Yellow left border accent */}
      <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-yellow z-10" />

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-center flex-1 px-10 md:px-20 lg:px-28 pt-32 pb-28">

        {/* Label */}
        <div className="flex items-center gap-3 mb-8"
             style={{ animation: 'revealLeft .5s ease both' }}>
          <div className="w-8 h-px bg-yellow" />
          <span className="font-body text-yellow text-xs font-semibold tracking-[0.4em] uppercase">
            Est. 2014 · Brooklyn, NY
          </span>
        </div>

        {/* Headline */}
        <div className="mb-8" style={{ animation: 'revealLeft .6s .1s ease both' }}>
          <h1 className="font-display leading-none">
            <span className="block text-white"
                  style={{ fontSize: 'clamp(80px, 13vw, 172px)' }}>TRAIN</span>
            <span className="block text-outline"
                  style={{ fontSize: 'clamp(80px, 13vw, 172px)' }}>WITHOUT</span>
            <span className="block text-yellow"
                  style={{ fontSize: 'clamp(80px, 13vw, 172px)' }}>LIMITS</span>
          </h1>
        </div>

        {/* Sub-copy */}
        <p className="font-body text-chalk/80 text-base md:text-lg leading-relaxed max-w-sm mb-12"
           style={{ animation: 'revealLeft .6s .2s ease both' }}>
          No machines. No excuses. Just iron, sweat, and the kind of training that actually changes you.
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap gap-4"
             style={{ animation: 'revealLeft .6s .3s ease both' }}>
          <a href="#programs"
             className="font-body font-bold text-sm text-black bg-yellow px-10 py-4 uppercase tracking-widest hover:bg-white transition-colors">
            See Programs
          </a>
          <a href="#contact"
             className="font-body font-semibold text-sm text-white border border-white/30 px-10 py-4 uppercase tracking-widest hover:border-yellow hover:text-yellow transition-colors">
            Free Trial Class
          </a>
        </div>
      </div>

      {/* Bottom stats bar */}
      <div className="relative z-10 border-t border-white/10 grid grid-cols-3"
           style={{ animation: 'revealUp .6s .45s ease both' }}>
        {[['10+', 'Years Running'], ['2,400+', 'Active Members'], ['34', 'Expert Coaches']].map(([v, l], i) => (
          <div key={l}
               className={`flex flex-col items-center py-6 ${i < 2 ? 'border-r border-white/10' : ''}`}
               style={{ background: 'rgba(10,10,10,0.7)', backdropFilter: 'blur(8px)' }}>
            <p className="font-display text-yellow leading-none" style={{ fontSize: 'clamp(28px, 4vw, 48px)' }}>{v}</p>
            <p className="font-body text-chalk/60 text-[10px] uppercase tracking-[0.3em] mt-1">{l}</p>
          </div>
        ))}
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-20 right-10 hidden md:flex flex-col items-center gap-2 z-10"
           style={{ animation: 'revealUp .6s .55s ease both' }}>
        <span className="font-body text-chalk/30 text-[9px] tracking-[0.4em] uppercase"
              style={{ writingMode: 'vertical-rl' }}>Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-yellow/50 to-transparent" />
      </div>
    </section>
  );
}
