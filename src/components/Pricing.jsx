import { useInView } from '../hooks/useInView';

const plans = [
  {
    name: 'DROP-IN',
    price: '$25',
    per: 'per visit',
    desc: 'No commitment. Walk in, train hard, walk out.',
    features: ['Full gym access', 'Group class access', 'Locker room', 'No contract'],
    highlight: false,
  },
  {
    name: 'MEMBER',
    price: '$89',
    per: 'per month',
    desc: 'The full Forged experience, every day of the week.',
    features: ['Unlimited gym access', 'All group classes', 'Guest passes (2/mo)', 'Nutrition check-in', 'App tracking access'],
    highlight: true,
  },
  {
    name: 'ELITE',
    price: '$199',
    per: 'per month',
    desc: 'Personal coaching + everything in Member.',
    features: ['Everything in Member', '4× personal training', 'Custom program', 'Priority class booking', 'Recovery sessions'],
    highlight: false,
  },
];

export default function Pricing() {
  const [ref, visible] = useInView(0.1);

  return (
    <section id="pricing" className="bg-black py-24 overflow-hidden">
      <div className="px-6 md:px-12 lg:px-24">
        <p className="font-body text-yellow text-xs font-semibold tracking-[0.4em] uppercase mb-3">Membership</p>
        <h2 className="font-display text-white leading-none mb-16"
            style={{ fontSize: 'clamp(48px, 9vw, 120px)' }}>
          SIMPLE<br /><span className="text-outline">PRICING</span>
        </h2>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-smoke">
          {plans.map((p, i) => (
            <div key={p.name}
                 className={`relative flex flex-col p-8 md:p-10 border-b md:border-b-0 md:border-r border-smoke last:border-r-0 last:border-b-0
                             transition-all duration-700 ${p.highlight ? 'bg-yellow' : 'bg-iron hover:bg-steel'}`}
                 style={{
                   opacity: visible ? 1 : 0,
                   transform: visible ? 'none' : 'translateY(30px)',
                   transitionDelay: `${i * 120}ms`
                 }}>

              {p.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-black text-yellow font-body font-bold text-[10px] tracking-[0.3em] uppercase px-4 py-1.5">
                  Most Popular
                </div>
              )}

              <p className={`font-display tracking-widest mb-2 ${p.highlight ? 'text-black' : 'text-yellow'}`}
                 style={{ fontSize: '28px' }}>{p.name}</p>
              <p className={`font-body text-xs font-semibold tracking-widest uppercase mb-6 ${p.highlight ? 'text-black/50' : 'text-chalk/50'}`}>
                {p.desc}
              </p>

              <div className="mb-8">
                <span className={`font-display leading-none ${p.highlight ? 'text-black' : 'text-white'}`}
                      style={{ fontSize: 'clamp(52px, 6vw, 72px)' }}>{p.price}</span>
                <span className={`font-body text-sm ml-2 ${p.highlight ? 'text-black/60' : 'text-chalk/60'}`}>/{p.per.split(' ')[1]}</span>
              </div>

              <ul className="space-y-3 mb-10 flex-1">
                {p.features.map(f => (
                  <li key={f} className="flex items-center gap-3">
                    {/* checkmark SVG */}
                    <svg className={`w-4 h-4 shrink-0 ${p.highlight ? 'text-black' : 'text-yellow'}`}
                         fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/>
                    </svg>
                    <span className={`font-body text-sm ${p.highlight ? 'text-black/80' : 'text-chalk'}`}>{f}</span>
                  </li>
                ))}
              </ul>

              <a href="#contact"
                 className={`font-body font-bold text-sm uppercase tracking-widest px-6 py-4 text-center transition-all
                             ${p.highlight
                               ? 'bg-black text-yellow hover:bg-iron'
                               : 'border border-yellow/40 text-yellow hover:bg-yellow hover:text-black'}`}>
                Get Started
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
