const items = [
  'Strength', 'Conditioning', 'HIIT', 'Powerlifting', 'Olympic Lifting',
  'Boxing', 'Mobility', 'Nutrition', 'Recovery', 'Mental Toughness',
  'Strength', 'Conditioning', 'HIIT', 'Powerlifting', 'Olympic Lifting',
  'Boxing', 'Mobility', 'Nutrition', 'Recovery', 'Mental Toughness',
];

export default function Marquee() {
  return (
    <div className="bg-yellow overflow-hidden py-4 relative z-10">
      <div className="marquee-track">
        {items.map((item, i) => (
          <span key={i} className="flex items-center gap-4 px-4 shrink-0">
            <span className="font-display text-black text-xl tracking-widest uppercase">{item}</span>
            {/* SVG diamond separator */}
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <rect x="5" y="0" width="7" height="7" transform="rotate(45 5 0)" fill="#0A0A0A" opacity="0.4"/>
            </svg>
          </span>
        ))}
      </div>
    </div>
  );
}
