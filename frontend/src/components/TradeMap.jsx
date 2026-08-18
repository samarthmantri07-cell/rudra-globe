import { motion } from "framer-motion";

// Abstract, India-centric trade routes. No country labels / no fabricated markets.
const CX = 640; // India origin (approx)
const CY = 250;

const nodes = [
  { x: 250, y: 150 },
  { x: 360, y: 320 },
  { x: 520, y: 110 },
  { x: 820, y: 175 },
  { x: 880, y: 330 },
  { x: 470, y: 400 },
  { x: 160, y: 300 },
];

function arc(from, to, i) {
  const mx = (from.x + to.x) / 2;
  const my = (from.y + to.y) / 2 - 70 - i * 6;
  return `M ${from.x} ${from.y} Q ${mx} ${my} ${to.x} ${to.y}`;
}

export default function TradeMap() {
  return (
    <svg viewBox="0 0 1000 500" className="w-full h-auto" role="img" aria-label="Abstract international trade routes centred on India">
      <defs>
        <radialGradient id="glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#8DB5E5" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#8DB5E5" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* dotted world field */}
      {Array.from({ length: 22 }).map((_, r) =>
        Array.from({ length: 44 }).map((_, c) => {
          const x = 30 + c * 22;
          const y = 30 + r * 20;
          return <circle key={`${r}-${c}`} cx={x} cy={y} r="1.1" fill="#ffffff" opacity="0.08" />;
        })
      )}

      {/* arcs */}
      {nodes.map((n, i) => (
        <g key={i}>
          <motion.path
            d={arc({ x: CX, y: CY }, n, i)}
            fill="none"
            stroke="#8DB5E5"
            strokeWidth="1.4"
            strokeOpacity="0.6"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.6, delay: 0.3 + i * 0.18, ease: "easeInOut" }}
          />
          <motion.circle
            cx={n.x}
            cy={n.y}
            r="3.5"
            fill="#8DB5E5"
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 1 + i * 0.18, duration: 0.5 }}
          />
        </g>
      ))}

      {/* India origin */}
      <circle cx={CX} cy={CY} r="46" fill="url(#glow)" />
      <motion.circle
        cx={CX} cy={CY} r="6" fill="#fff"
        initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }}
        transition={{ duration: 0.6, ease: "backOut" }}
      />
      <circle cx={CX} cy={CY} r="6" fill="none" stroke="#8DB5E5" strokeWidth="1.5">
        <animate attributeName="r" values="6;34" dur="2.4s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.7;0" dur="2.4s" repeatCount="indefinite" />
      </circle>
      <text x={CX + 14} y={CY + 4} fill="#ffffff" fontSize="13" opacity="0.7" fontFamily="'General Sans', sans-serif">India</text>
    </svg>
  );
}
