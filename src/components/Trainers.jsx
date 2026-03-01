import { useInView } from '../hooks/useInView';

const trainers = [
  {
    name: 'Marcus Cole',
    role: 'Head Strength Coach',
    exp: '12 yrs',
    certs: 'CSCS · USAW L2',
    img: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'Leila Santos',
    role: 'Conditioning & HIIT',
    exp: '8 yrs',
    certs: 'CrossFit L3 · NASM',
    img: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'Darius Webb',
    role: 'Boxing & Combat',
    exp: '15 yrs',
    certs: 'USA Boxing · FightCamp',
    img: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'Nina Park',
    role: 'Mobility & Recovery',
    exp: '6 yrs',
    certs: 'FRC · PRI Certified',
    img: 'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?auto=format&fit=crop&w=600&q=80',
  },
];

export default function Trainers() {
  const [ref, visible] = useInView(0.1);

  return (
    <section id="trainers" className="bg-iron py-24 overflow-hidden">
      <div className="px-6 md:px-12 lg:px-24 mb-14">
        <p className="font-body text-yellow text-xs font-semibold tracking-[0.4em] uppercase mb-3">The Team</p>
        <div className="flex items-end justify-between flex-wrap gap-4">
          <h2 className="font-display text-white leading-none"
              style={{ fontSize: 'clamp(48px, 9vw, 120px)' }}>
            MEET YOUR<br />
            <span className="text-outline">COACHES</span>
          </h2>
          <p className="font-body text-chalk text-sm max-w-xs leading-relaxed">
            Every Forged coach is hand-picked for expertise, communication, and an obsessive commitment to your results.
          </p>
        </div>
      </div>

      {/* Trainer cards — horizontal scroll on mobile, 4-col on desktop */}
      <div ref={ref} className="flex md:grid md:grid-cols-4 overflow-x-auto md:overflow-visible gap-0 pl-6 md:pl-0">
        {trainers.map((t, i) => (
          <div key={t.name}
               className="group relative shrink-0 w-72 md:w-auto overflow-hidden cursor-pointer"
               style={{
                 height: '480px',
                 opacity: visible ? 1 : 0,
                 transform: visible ? 'none' : 'translateY(40px)',
                 transition: `opacity .6s ${i * 100}ms ease, transform .6s ${i * 100}ms ease`
               }}>
            <img src={t.img} alt={t.name}
                 className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />

            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

            {/* Hover overlay — slides up */}
            <div className="absolute inset-0 bg-yellow/90 flex flex-col justify-center px-7
                            translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out">
              <p className="font-body text-black text-xs font-bold tracking-[0.3em] uppercase mb-2">{t.role}</p>
              <h3 className="font-display text-black mb-4" style={{ fontSize: '38px' }}>{t.name}</h3>
              <div className="w-8 h-0.5 bg-black mb-4" />
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  {/* Clock SVG */}
                  <svg className="w-4 h-4 text-black shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10"/><path strokeLinecap="round" d="M12 6v6l4 2"/>
                  </svg>
                  <span className="font-body text-black text-sm font-medium">{t.exp} experience</span>
                </div>
                <div className="flex items-start gap-3">
                  {/* Badge SVG */}
                  <svg className="w-4 h-4 text-black shrink-0 mt-0.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"/>
                  </svg>
                  <span className="font-body text-black text-sm font-medium">{t.certs}</span>
                </div>
              </div>
              <a href="#contact"
                 className="mt-6 self-start font-body font-bold text-xs text-black border-2 border-black px-5 py-2.5 uppercase tracking-widest hover:bg-black hover:text-yellow transition-colors">
                Book Session
              </a>
            </div>

            {/* Default bottom info */}
            <div className="absolute bottom-0 left-0 right-0 p-6 group-hover:opacity-0 transition-opacity duration-300">
              <p className="font-body text-yellow text-[10px] font-semibold tracking-[0.3em] uppercase">{t.role}</p>
              <h3 className="font-display text-white mt-1" style={{ fontSize: '30px' }}>{t.name}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
