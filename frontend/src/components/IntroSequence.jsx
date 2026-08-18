import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { company } from "../lib/content";

const ease = [0.22, 1, 0.36, 1];

export default function IntroSequence({ onFinish }) {
  const [phase, setPhase] = useState("preloader"); // preloader | video | brand | done
  const videoRef = useRef(null);

  const reduced =
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const finish = () => {
    setPhase("done");
    try { localStorage.setItem("rg_intro_seen", "1"); } catch (e) {}
    setTimeout(onFinish, 700);
  };

  useEffect(() => {
    if (reduced) {
      const t = setTimeout(finish, 900);
      return () => clearTimeout(t);
    }
    const t1 = setTimeout(() => setPhase("video"), 1100);
    return () => clearTimeout(t1);
    // eslint-disable-next-line
  }, []);

  useEffect(() => {
    if (phase !== "video") return;
    const v = videoRef.current;
    if (v) {
      v.play().catch(() => {});
    }
    const toBrand = setTimeout(() => setPhase("brand"), 3400);
    return () => clearTimeout(toBrand);
    // eslint-disable-next-line
  }, [phase]);

  useEffect(() => {
    if (phase !== "brand") return;
    const t = setTimeout(finish, 3600);
    return () => clearTimeout(t);
    // eslint-disable-next-line
  }, [phase]);

  return (
    <AnimatePresence>
      {phase !== "done" && (
        <motion.div
          data-testid="intro-sequence"
          className="fixed inset-0 z-[100] bg-navy overflow-hidden grain"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.85, ease }}
        >
          {/* Video layer */}
          {(phase === "video" || phase === "brand") && (
            <video
              ref={videoRef}
              className="absolute inset-0 w-full h-full object-cover"
              src={company.video}
              muted
              playsInline
              autoPlay
              preload="auto"
              style={{ opacity: phase === "brand" ? 0.28 : 0.8, transition: "opacity 1.2s ease" }}
            />
          )}
          <div className="absolute inset-0 bg-navy/40" />

          {/* Preloader */}
          <AnimatePresence>
            {phase === "preloader" && (
              <motion.div
                className="absolute inset-0 flex flex-col items-center justify-center"
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6 }}
              >
                <motion.img
                  src={company.logo}
                  alt="Rudra Globe"
                  className="w-20 h-20 rounded-full object-cover bg-white p-1"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, ease }}
                />
                <motion.div
                  className="mt-6 h-[2px] w-40 bg-white/20 overflow-hidden"
                >
                  <motion.div
                    className="h-full bg-sky"
                    initial={{ x: "-100%" }}
                    animate={{ x: "0%" }}
                    transition={{ duration: 1, ease }}
                  />
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Brand reveal */}
          <AnimatePresence>
            {phase === "brand" && (
              <motion.div
                className="absolute inset-0 flex flex-col items-center justify-center text-center px-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6 }}
              >
                <motion.img
                  src={company.logo}
                  alt="Rudra Globe"
                  className="w-24 h-24 rounded-full object-cover bg-white p-1 mb-8"
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 1, ease }}
                />
                <div className="overflow-hidden">
                  <motion.h1
                    className="font-display text-white text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight"
                    initial={{ y: "110%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 0.9, ease, delay: 0.35 }}
                  >
                    RUDRA GLOBE
                  </motion.h1>
                </div>
                <motion.p
                  className="mt-4 text-sky text-xs sm:text-sm tracking-[0.4em] uppercase"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: 1.1 }}
                >
                  Export &amp; Import Services
                </motion.p>
                <motion.p
                  className="mt-6 text-white/70 text-base sm:text-lg font-display italic"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.9, delay: 1.7 }}
                >
                  “Universal Trade Partner”
                </motion.p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Skip */}
          {phase !== "done" && (
            <button
              data-testid="skip-intro-btn"
              onClick={finish}
              className="absolute bottom-6 right-6 z-10 text-white/60 hover:text-white text-xs tracking-[0.2em] uppercase transition-colors"
            >
              Skip Intro →
            </button>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
