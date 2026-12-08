import { useRef } from "react";
import { motion } from "framer-motion";
import SITE from "../content.js";
import { FadeIn, WordReveal, useSectionScroll, HEADING_STYLE, TEXT_SHADOW } from "./motion.jsx";

export default function About({ showPhoto = false }) {
  const ref = useRef(null);
  const { opacity, y } = useSectionScroll(ref);
  const photo = showPhoto && SITE.photo;

  return (
    <section ref={ref} id="about" className="py-32 relative overflow-hidden">
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-gradient-to-br from-white/5 to-white/3 rounded-full opacity-15 blur-3xl translate-x-1/2 -translate-y-1/2" />
      <motion.div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" style={{ opacity, y }}>
        <FadeIn>
          <div className="backdrop-blur-lg bg-black/45 p-6 rounded-3xl border border-white/10 inline-block mb-8">
            <h2 className="text-[clamp(2rem,9.5vw,3.75rem)] md:text-7xl font-extrabold text-white leading-tight" style={HEADING_STYLE}>
              <WordReveal text={SITE.aboutTitle || "ABOUT ME"} />
            </h2>
          </div>
        </FadeIn>
        <FadeIn delay={0.2}>
          <div
            className={`relative space-y-6 text-white/85 font-medium leading-relaxed text-lg backdrop-blur-lg bg-black/45 p-8 rounded-3xl border border-white/10 ${photo ? "md:pr-56 lg:pr-64" : ""}`}
            style={{ fontFamily: "var(--font-body)", textShadow: TEXT_SHADOW }}
          >
            {photo && (
              <motion.figure
                className="hidden md:block absolute -top-10 right-5 w-40 lg:w-48 bg-white p-2.5 pb-3 rounded-lg shadow-2xl z-20 !mt-0"
                style={{ rotate: 6 }}
                whileHover={{ rotate: 0, scale: 1.06 }}
                transition={{ type: "spring", stiffness: 200, damping: 15 }}
              >
                <img src={photo.src} alt={photo.alt || ""} className="w-full rounded-sm object-cover aspect-[3/4]" loading="lazy" />
                <figcaption className="mt-2 text-center text-neutral-800 text-xs font-semibold" style={{ fontFamily: "var(--font-body)" }}>
                  {photo.caption}
                </figcaption>
              </motion.figure>
            )}
            {(SITE.about || []).map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </FadeIn>
      </motion.div>
    </section>
  );
}
