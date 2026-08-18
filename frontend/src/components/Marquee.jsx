export default function Marquee({ items, className = "" }) {
  const content = [...items, ...items];
  return (
    <div className={`relative overflow-hidden select-none ${className}`}>
      <div className="marquee-track">
        {content.map((t, i) => (
          <span key={i} className="inline-flex items-center">
            <span className="font-display text-4xl sm:text-6xl lg:text-7xl font-medium tracking-tight px-8">
              {t}
            </span>
            <span className="text-sky text-3xl">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
