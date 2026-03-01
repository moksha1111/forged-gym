import { useInView } from '../hooks/useInView';

const programs = [
  {
    num: '01',
    name: 'POWERLIFTING',
    tag: '3× / week',
    desc: 'Built around the squat, bench, and deadlift. Progressive overload, periodisation, and competition prep for serious lifters.',
    img: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=80',
  },
  {
    num: '02',
    name: 'CONDITIONING',
    tag: '5× / week',
    desc: 'MetCon workouts designed to build an engine that never quits. High intensity. Short rest. Measurable results.',
    img: 'https://images.unsplash.com/photo-1549060279-7e168fcee0c2?auto=format&fit=crop&w=900&q=80',
  },
  {
    num: '03',
    name: 'BOXING',
    tag: '4× / week',
    desc: 'Technique-first boxing coaching. Footwork, combinations, bag work, and sparring for all skill levels.',
    img: 'https://images.unsplash.com/photo-1554284126-aa88f22d8b74?auto=format&fit=crop&w=900&q=80',
  },
];

export default function Programs() {
  return (
    <section id="programs" className="bg-black py-24">
      <div className="px-6 md:px-12 lg:px-24 mb-16">
        <div className="flex items-end justify-between">
          <div>
            <p className="font-body text-yellow text-xs font-semibold tracking-[0.4em] uppercase mb-3">What We Offer</p>
            {/* Huge display heading */}
            <h2 className="font-display leading-none" style={{ fontSize: 'clamp(48px, 9vw, 120px)' }}>
              <span className="text-white">OUR </span>
              <span className="text-outline">PROGRAMS</span>
            </h2>
          </div>
          <a href="#contact"
             className="hidden md:flex items-center gap-3 font-body text-chalk text-sm font-semibold uppercase tracking-widest hover:text-yellow transition-colors group">
            All Programs
            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
            </svg>
          </a>
        </div>
      </div>

      {/* Alternating full-bleed rows */}
      {programs.map((p, i) => {
        const [ref, visible] = useInView(0.1);
        const isEven = i % 2 === 0;
        return (
          <div key={p.num} ref={ref}
               className={`grid grid-cols-1 md:grid-cols-2 transition-all duration-700 ${visible ? 'opacity-100' : 'opacity-0'}`}
               style={{ transform: visible ? 'none' : `translateY(40px)` }}>
            {/* Image */}
            <div className={`relative overflow-hidden ${isEven ? 'md:order-1' : 'md:order-2'}`}
                 style={{ height: '420px' }}>
              <img src={p.img} alt={p.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
              {/* Large number watermark */}
              <div className={`absolute top-1/2 -translate-y-1/2 font-display text-outline-white pointer-events-none select-none
                               ${isEven ? '-right-4' : '-left-4'}`}
                   style={{ fontSize: 'clamp(80px, 12vw, 160px)', lineHeight: 1 }}>
                {p.num}
              </div>
            </div>

            {/* Text */}
            <div className={`flex flex-col justify-center px-8 md:px-14 py-12 bg-iron ${isEven ? 'md:order-2' : 'md:order-1'}`}>
              <span className="font-body text-yellow text-xs font-semibold tracking-[0.4em] uppercase mb-4">{p.tag}</span>
              <h3 className="font-display text-white mb-5"
                  style={{ fontSize: 'clamp(36px, 5vw, 72px)', lineHeight: 1 }}>
                {p.name}
              </h3>
              <div className="w-10 h-0.5 bg-yellow mb-5" />
              <p className="font-body text-chalk text-sm leading-relaxed mb-8 max-w-sm">{p.desc}</p>
              <a href="#contact"
                 className="self-start font-body font-semibold text-sm text-yellow border border-yellow/30 px-7 py-3 uppercase tracking-widest hover:bg-yellow hover:text-black transition-all">
                Learn More
              </a>
            </div>
          </div>
        );
      })}
    </section>
  );
}
