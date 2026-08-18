import { useMemo } from "react";
import { motion } from "framer-motion";
import { geoEqualEarth } from "d3-geo";
import { ComposableMap, Geographies, Geography, Graticule, Sphere } from "react-simple-maps";

const GEO_URL = "/assets/world-110m.json";
const W = 980;
const H = 520;

// Shared projection so custom overlays (routes, nodes, labels) align with the map.
const projection = geoEqualEarth().scale(178).center([12, 8]).translate([W / 2, H / 2]);

const INDIA = [78.9, 22];
const CHINA = [104, 36];
const REGIONS = [
  { name: "EUROPE", coord: [12, 50] },
  { name: "NORTH AMERICA", coord: [-96, 44] },
  { name: "SOUTH AMERICA", coord: [-58, -14] },
  { name: "AFRICA", coord: [22, 2] },
  { name: "MIDDLE EAST", coord: [46, 27] },
  { name: "ASIA-PACIFIC", coord: [141, -26] },
];

function arcPath(a, b, lift = 0.28) {
  const mx = (a[0] + b[0]) / 2;
  const my = (a[1] + b[1]) / 2;
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const dist = Math.sqrt(dx * dx + dy * dy);
  const cx = mx;
  const cy = my - dist * lift - 24;
  return `M ${a[0]} ${a[1]} Q ${cx} ${cy} ${b[0]} ${b[1]}`;
}

export default function TradeMap() {
  const io = projection(INDIA);
  const routes = useMemo(
    () =>
      REGIONS.map((r) => {
        const p = projection(r.coord);
        return { ...r, p, d: arcPath(io, p) };
      }),
    [io]
  );

  return (
    <motion.div
      className="relative w-full"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 1 }}
    >
      <ComposableMap
        projection={projection}
        width={W}
        height={H}
        style={{ width: "100%", height: "auto" }}
        aria-label="Animated world map showing trade routes originating from India"
      >
        <Sphere stroke="#1b3557" strokeWidth={0.6} fill="transparent" />
        <Graticule stroke="#173052" strokeWidth={0.4} />
        <Geographies geography={GEO_URL}>
          {({ geographies }) =>
            geographies.map((geo) => {
              const isIndia = geo.id === "356";
              const isChina = geo.id === "156";
              return (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  style={{
                    default: {
                      fill: isIndia ? "#2C6BB0" : isChina ? "#1E4E86" : "#122A4B",
                      stroke: "#25467A",
                      strokeWidth: 0.5,
                      outline: "none",
                    },
                    hover: { fill: isIndia ? "#3277c0" : isChina ? "#255a97" : "#173458", outline: "none" },
                    pressed: { outline: "none" },
                  }}
                />
              );
            })
          }
        </Geographies>

        {/* Routes + moving particles */}
        <g>
          {routes.map((r, i) => (
            <g key={r.name}>
              <path
                d={r.d}
                fill="none"
                stroke="#8DB5E5"
                strokeWidth={1.5}
                strokeOpacity={0.4}
                strokeLinecap="round"
              />
              <path
                d={r.d}
                fill="none"
                stroke="#CFE3F7"
                strokeWidth={1.6}
                strokeLinecap="round"
                strokeDasharray="4 10"
              >
                <animate attributeName="stroke-dashoffset" from="0" to="-140" dur={`${5 + i * 0.6}s`} repeatCount="indefinite" />
              </path>
              {/* destination node */}
              <motion.circle
                cx={r.p[0]}
                cy={r.p[1]}
                r={3.4}
                fill="#CFE3F7"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 1.4 + i * 0.22, duration: 0.5 }}
              />
              <circle cx={r.p[0]} cy={r.p[1]} r={3.4} fill="none" stroke="#CFE3F7" strokeWidth={1}>
                <animate attributeName="r" values="3.4;9;3.4" dur="3s" repeatCount="indefinite" begin={`${1.6 + i * 0.2}s`} />
                <animate attributeName="opacity" values="0.7;0;0.7" dur="3s" repeatCount="indefinite" begin={`${1.6 + i * 0.2}s`} />
              </circle>
              {/* moving particle (SMIL, no extra libs) */}
              <circle r={2.6} fill="#ffffff">
                <animateMotion dur={`${4 + i * 0.4}s`} repeatCount="indefinite" path={r.d} begin={`${1.6 + i * 0.2}s`} />
                <animate attributeName="opacity" values="0;1;1;0" dur={`${4 + i * 0.4}s`} repeatCount="indefinite" begin={`${1.6 + i * 0.2}s`} />
              </circle>
              {/* region label */}
              <motion.text
                x={r.p[0]}
                y={r.p[1] - 13}
                textAnchor="middle"
                fill="#E4EDF8"
                fontSize="11"
                letterSpacing="0.14em"
                style={{ fontFamily: "'General Sans', sans-serif", fontWeight: 600, paintOrder: "stroke" }}
                stroke="#0B1B3D"
                strokeWidth="2.4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.7 + i * 0.22, duration: 0.6 }}
              >
                {r.name}
              </motion.text>
            </g>
          ))}

          {/* China: secondary node connected to India origin */}
          {(() => {
            const cp = projection(CHINA);
            const d = arcPath(io, cp, 0.5);
            return (
              <g>
                <path d={d} fill="none" stroke="#8DB5E5" strokeWidth={1.4} strokeOpacity={0.4} strokeLinecap="round" />
                <path d={d} fill="none" stroke="#CFE3F7" strokeWidth={1.5} strokeLinecap="round" strokeDasharray="4 10">
                  <animate attributeName="stroke-dashoffset" from="0" to="-140" dur="5.4s" repeatCount="indefinite" />
                </path>
                <circle cx={cp[0]} cy={cp[1]} r={3.8} fill="#CFE3F7" />
                <circle cx={cp[0]} cy={cp[1]} r={3.8} fill="none" stroke="#CFE3F7" strokeWidth={1}>
                  <animate attributeName="r" values="3.8;10;3.8" dur="2.8s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0.7;0;0.7" dur="2.8s" repeatCount="indefinite" />
                </circle>
                <text x={cp[0] + 8} y={cp[1] - 6} fill="#E4EDF8" fontSize="11" letterSpacing="0.14em"
                  style={{ fontFamily: "'General Sans', sans-serif", fontWeight: 600, paintOrder: "stroke" }}
                  stroke="#0B1B3D" strokeWidth="2.4">
                  CHINA
                </text>
              </g>
            );
          })()}

          {/* India origin: radial glow + pulse + core */}
          <circle cx={io[0]} cy={io[1]} r={26} fill="#8DB5E5" opacity={0.16} style={{ filter: "blur(6px)" }} />
          <circle cx={io[0]} cy={io[1]} fill="none" stroke="#8DB5E5" strokeWidth={1.2}>
            <animate attributeName="r" values="5;28;5" dur="2.6s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.6;0;0.6" dur="2.6s" repeatCount="indefinite" />
          </circle>
          <motion.circle
            cx={io[0]} cy={io[1]} r={5} fill="#ffffff"
            initial={{ scale: 0 }} animate={{ scale: 1 }}
            transition={{ delay: 0.5, duration: 0.6, ease: "backOut" }}
          />
          <motion.text
            x={io[0] + 11} y={io[1] + 4} fill="#ffffff" fontSize="12" letterSpacing="0.16em"
            style={{ fontFamily: "'General Sans', sans-serif", fontWeight: 700 }}
            initial={{ opacity: 0 }} animate={{ opacity: 0.96 }}
            transition={{ delay: 0.7, duration: 0.6 }}
          >
            INDIA
          </motion.text>
        </g>
      </ComposableMap>
    </motion.div>
  );
}
