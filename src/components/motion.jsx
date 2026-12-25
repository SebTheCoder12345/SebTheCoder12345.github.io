import { motion, useScroll, useTransform } from "framer-motion";

const EASE = [0.25, 0.1, 0.25, 1];

const OFFSETS = {
  up: { y: 24, x: 0 },
  down: { y: -24, x: 0 },
  left: { x: 24, y: 0 },
  right: { x: -24, y: 0 },
};

// Fades its children in (and slides them a little) the first time they scroll into view.
export function FadeIn({ children, delay = 0, direction = "up", className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, ...OFFSETS[direction] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Reveals a title word by word.
export function WordReveal({ text, className = "", delay = 0 }) {
  const words = String(text ?? "").split(" ");
  return (
    <motion.span
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      className={className}
    >
      {words.map((word, i) => (
        <motion.span
          key={i}
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.4, delay: delay + i * 0.08, ease: EASE } },
          }}
          className={"inline-block" + (i < words.length - 1 ? " mr-[0.25em]" : "")}
        >
          {word}
        </motion.span>
      ))}
    </motion.span>
  );
}

// The fade-in / fade-out that sections get as they pass through the viewport.
export function useSectionScroll(ref) {
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const opacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [60, 0, 0, -60]);
  return { opacity, y };
}

export const TEXT_SHADOW = "0 2px 6px rgba(0,0,0,0.35)";
export const HEADING_STYLE = {
  fontFamily: "var(--font-display-primary)",
  letterSpacing: "0.02em",
  textShadow: "0 4px 12px rgba(0,0,0,0.45)",
};
export const GOLD = "#ffd98e";
