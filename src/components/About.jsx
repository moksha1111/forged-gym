import { useInView } from '../hooks/useInView';

export default function About() {
  const [refLeft, visibleLeft] = useInView(0.15);
  const [refRight, visibleRight] = useInView(0.15);

  return (
    <section id="about" className="bg-iron overflow-hidden">
      {/* Top half — dark with big story text */}
      <div className="grid grid-cols-1 lg:grid-cols-2">

        {/* Left — giant quote block */}
        <div
          ref={refLeft}
          className="flex flex-col justify-center px-8 md:px-16 lg:px-20 py-20 lg:py-28 bg-black"
          style={{
            opacity: visibleLeft ? 1 : 0,
            transform: visibleLeft ? 'none' : 'translateX(-40px)',
            transition: 'opacity .8s ease, transform .8s ease',
          }}>
          <p className="font-body text-yellow text-xs font-semibold tracking-[0.4em] uppercase mb-6">Our Story</p>

          {/* Pull-quote style */}
          <div className="relative">
            <span className="absolute -top-6 -left-2 font-display text-yellow/10 select-none"
                  style={{ fontSize: '120px', lineHeight: 1 }}>"</span>
            <p className="font-display text-white relative z-10"
               style={{ fontSize: 'clamp(28px, 3.5vw, 48px)', lineHeight: 1.15 }}>
              WE DIDN'T BUILD<br />
              <span className="text-yellow">A GYM.</span><br />
              WE BUILT A<br />
              <span className="text-outline">STANDARD.</span>
            </p>
          </div>

          <div className="w-12 h-0.5 bg-yellow mt-8 mb-6" />

          <p className="font-body text-chalk text-sm leading-relaxed max-w-md">
            Founded in 2014 by competitive powerlifters who were tired of commercial gyms
            with broken equipment and zero coaching culture. Forged was built on one rule:
            if it doesn't make you better, it doesn't belong here.
          </p>
        </div>

        {/* Right — image with grain overlay */}
        <div
          ref={refRight}
          className="relative overflow-hidden"
          style={{
            height: 'clamp(400px, 55vw, 680px)',
            opacity: visibleRight ? 1 : 0,
            transform: visibleRight ? 'none' : 'translateX(40px)',
            transition: 'opacity .8s .15s ease, transform .8s .15s ease',
          }}>
          <img
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=900&q=80"
            alt="Forged Gym interior"
            className="w-full h-full object-cover"
          />
          {/* Diagonal mask on left edge */}
          <div className="absolute inset-0"
               style={{ background: 'linear-gradient(to right, #0A0A0A 0%, transparent 35%)' }} />

          {/* Floating stat badge */}
          <div className="absolute bottom-8 right-8 bg-yellow p-6 text-center">
            <p className="font-display text-black" style={{ fontSize: '52px', lineHeight: 1 }}>10</p>
            <p className="font-body text-black/60 text-[10px] font-bold tracking-[0.35em] uppercase mt-1">Years Strong</p>
          </div>
        </div>
      </div>

      {/* Values strip */}
      <ValuesStrip />
    </section>
  );
}

const values = [
  {
    num: '01',
    title: 'No Fluff',
    body: 'Every piece of equipment earns its place. Every program is built by coaches, not algorithms.',
  },
  {
    num: '02',
    title: 'Real Coaching',
    body: 'Our trainers are on the floor — not behind a desk. They watch, correct, and push.',
  },
  {
    num: '03',
    title: 'Community First',
    body: 'The person next to you isn\'t competition. They\'re the reason you come back tomorrow.',
  },
];

function ValuesStrip() {
  const [ref, visible] = useInView(0.1);

  return (
    <div ref={ref} className="grid grid-cols-1 md:grid-cols-3 border-t border-smoke">
      {values.map((v, i) => (
        <div key={v.num}
             className="px-10 py-12 border-b md:border-b-0 md:border-r border-smoke last:border-r-0 bg-iron hover:bg-steel transition-colors"
             style={{
               opacity: visible ? 1 : 0,
               transform: visible ? 'none' : 'translateY(25px)',
               transition: `opacity .6s ${i * 100}ms ease, transform .6s ${i * 100}ms ease`,
             }}>
          <p className="font-display text-yellow/30 mb-4" style={{ fontSize: '56px', lineHeight: 1 }}>{v.num}</p>
          <h3 className="font-display text-white mb-3" style={{ fontSize: '28px' }}>{v.title}</h3>
          <div className="w-8 h-0.5 bg-yellow mb-4" />
          <p className="font-body text-chalk text-sm leading-relaxed">{v.body}</p>
        </div>
      ))}
    </div>
  );
}
