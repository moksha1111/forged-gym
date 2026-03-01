const links = {
  Train: ['Programs', 'Schedule', 'Personal Training', 'Nutrition'],
  Members: ['Pricing', 'App Access', 'Guest Passes', 'Refer a Friend'],
  Company: ['About', 'Trainers', 'Careers', 'Press'],
};

const socials = [
  {
    label: 'Instagram',
    href: '#',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
        <circle cx="12" cy="12" r="4"/>
        <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/>
      </svg>
    ),
  },
  {
    label: 'YouTube',
    href: '#',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 001.46 6.42 29 29 0 001 12a29 29 0 00.46 5.58 2.78 2.78 0 001.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 001.95-1.96A29 29 0 0023 12a29 29 0 00-.46-5.58z"/>
        <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="currentColor" stroke="none"/>
      </svg>
    ),
  },
  {
    label: 'TikTok',
    href: '#',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.3 6.3 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V9.18a8.18 8.18 0 004.78 1.52V7.26a4.85 4.85 0 01-1.01-.57z"/>
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="bg-black border-t border-smoke">
      <div className="px-6 md:px-12 lg:px-24 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-16">

          {/* Brand column */}
          <div className="col-span-2 md:col-span-1">
            {/* Barbell Logo */}
            <div className="flex items-center gap-2 mb-5">
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                <rect x="12" y="3" width="4" height="22" rx="2" fill="#F5C518"/>
                <rect x="2" y="10" width="8" height="8" rx="1.5" fill="#F5C518" opacity=".7"/>
                <rect x="18" y="10" width="8" height="8" rx="1.5" fill="#F5C518" opacity=".7"/>
                <rect x="0" y="12" width="4" height="4" rx="1" fill="#F5C518"/>
                <rect x="24" y="12" width="4" height="4" rx="1" fill="#F5C518"/>
              </svg>
              <span className="font-display text-white tracking-widest" style={{ fontSize: '22px' }}>FORGED</span>
            </div>
            <p className="font-body text-chalk text-sm leading-relaxed max-w-[200px] mb-6">
              Train without limits. Brooklyn's hardest gym since 2014.
            </p>
            {/* Social icons */}
            <div className="flex gap-4">
              {socials.map(s => (
                <a key={s.label} href={s.href} aria-label={s.label}
                   className="text-chalk hover:text-yellow transition-colors">
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(links).map(([heading, items]) => (
            <div key={heading}>
              <p className="font-body text-white text-[10px] font-bold tracking-[0.35em] uppercase mb-5">{heading}</p>
              <ul className="space-y-3">
                {items.map(item => (
                  <li key={item}>
                    <a href="#"
                       className="font-body text-chalk text-sm hover:text-yellow transition-colors hover-line">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-smoke pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-chalk/40 text-xs">
            © {new Date().getFullYear()} Forged Gym LLC. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="font-body text-chalk/40 text-xs hover:text-yellow transition-colors">Privacy Policy</a>
            <a href="#" className="font-body text-chalk/40 text-xs hover:text-yellow transition-colors">Terms of Use</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
