import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { values } from "../lib/content";
import { Overline } from "./Reveal";

export default function ValuesSection() {
  const [active, setActive] = useState(0);
  const v = values[active];
  return (
    <section id="values" data-testid="values-section" className="relative bg-navy text-white grain overflow-hidden py-24 md:py-36">
      <div className="relative z-[2] mx-auto max-w-[1400px] px-5 md:px-10">
        <Overline className="text-sky">What guides us</Overline>
        <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight mt-4 max-w-2xl">
          Our values are the standard we ship by.
        </h2>

        <div className="mt-14 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 relative h-[220px] md:h-[300px] flex items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={v.num}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 0.12, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.5 }}
                className="font-display font-extrabold leading-none text-[180px] md:text-[280px] text-sky select-none"
              >
                {v.num}
              </motion.div>
            </AnimatePresence>
            <div className="absolute inset-0 flex flex-col justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={v.title}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.4 }}
                >
                  <h3 className="font-display text-3xl md:text-4xl font-medium">{v.title}</h3>
                  <p className="mt-4 text-white/70 max-w-md leading-relaxed">{v.desc}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="lg:col-span-7 lg:pl-10 lg:border-l border-white/10">
            {values.map((item, i) => (
              <button
                key={item.num}
                data-testid={`value-item-${item.num}`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                className={`group w-full flex items-baseline gap-6 py-5 border-b border-white/10 text-left transition-colors ${
                  active === i ? "text-white" : "text-white/40 hover:text-white/70"
                }`}
              >
                <span className="font-mono-x text-sm tracking-widest">{item.num}</span>
                <span className="font-display text-2xl md:text-4xl font-medium tracking-tight">{item.title}</span>
                <span className={`ml-auto text-sky transition-opacity ${active === i ? "opacity-100" : "opacity-0"}`}>—</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
