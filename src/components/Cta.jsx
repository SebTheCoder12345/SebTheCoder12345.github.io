import { useRef } from "react";
import { motion } from "framer-motion";
import SITE from "../content.js";
import { FadeIn, useSectionScroll } from "./motion.jsx";

// The two big link cards near the bottom of the home page.
export default function Cta() {
  const ref = useRef(null);
  const { opacity, y } = useSectionScroll(ref);
  const cards = (SITE.cta || []).map((c) => ({
    eyebrowColor: "#ffd98e",
    hoverBorder: "rgba(255,217,142,0.5)",
    ...c,
  }));

  return (
    <section ref={ref} className="py-16 relative overflow-hidden">
      <motion.div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" style={{ opacity, y }}>
        <FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {cards.map((c) => (
              <motion.a
                key={c.title}
                href={c.href}
                target={/^https?:/.test(c.href) ? "_blank" : undefined}
                rel={/^https?:/.test(c.href) ? "noopener noreferrer" : undefined}
                className="flex flex-col gap-3 backdrop-blur-lg bg-black/45 p-10 rounded-3xl border border-white/10 transition-colors"
                whileHover={{ y: -6, borderColor: c.hoverBorder }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div
                  className="text-sm font-semibold"
                  style={{ fontFamily: "var(--font-display-primary)", letterSpacing: "0.32em", color: c.eyebrowColor }}
                >
                  {c.eyebrow}
                </div>
                <div className="text-3xl md:text-4xl font-extrabold text-white" style={{ fontFamily: "var(--font-display-primary)" }}>
                  {c.title}
                </div>
                <p className="text-white/70 leading-relaxed" style={{ fontFamily: "var(--font-body)" }}>
                  {c.text}
                </p>
              </motion.a>
            ))}
          </div>
        </FadeIn>
      </motion.div>
    </section>
  );
}
