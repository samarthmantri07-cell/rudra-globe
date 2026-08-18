import { motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1];

export function Reveal({ children, delay = 0, y = 28, className = "", ...rest }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, ease, delay }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

// Masked line-by-line reveal. immediate=true animates on mount (above-the-fold hero).
export function MaskedHeading({ lines, className = "", delay = 0, lineDelay = 0.12, immediate = false }) {
  const viewProps = immediate
    ? { animate: { y: "0%" } }
    : { whileInView: { y: "0%" }, viewport: { once: true, amount: 0 } };
  return (
    <span className={className} aria-label={lines.join(" ")}>
      {lines.map((line, i) => (
        <span key={i} className="reveal-line" aria-hidden="true">
          <motion.span
            className="block"
            initial={{ y: "110%" }}
            {...viewProps}
            transition={{ duration: 1, ease, delay: delay + i * lineDelay }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export function Overline({ children, className = "" }) {
  return (
    <span className={`text-xs tracking-[0.28em] uppercase font-semibold ${className}`}>{children}</span>
  );
}
