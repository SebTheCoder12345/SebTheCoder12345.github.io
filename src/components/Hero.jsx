import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import SITE from "../content.js";
import { LINKS } from "./icons.js";
import { FadeIn, WordReveal, GOLD, TEXT_SHADOW } from "./motion.jsx";

const PILL =
  "flex items-center gap-2 px-5 py-2.5 rounded-full bg-black/40 backdrop-blur-md border border-white/15 " +
  "hover:border-[#ffd98e]/60 hover:-translate-y-0.5 transition-all";

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const photo = SITE.photo;

  return (
    <section ref={ref} className="relative min-h-screen overflow-hidden pt-24 pb-12">
      <motion.div style={{ y, opacity }} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center min-h-[75vh] text-center">
          <div className="space-y-7 max-w-3xl">
            <div className="relative backdrop-blur-xl bg-black/50 px-10 py-12 rounded-[32px] border border-white/15 shadow-2xl">
              {photo && (
                <motion.figure
                  className="hidden lg:block absolute -right-44 -bottom-10 w-36 bg-white p-2 pb-2.5 rounded-lg shadow-2xl z-20"
                  style={{ rotate: 8 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{ rotate: 2, scale: 1.08 }}
                  transition={{ delay: 1.2, type: "spring", stiffness: 200, damping: 15 }}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt || ""}
                    className="w-full rounded-sm object-cover aspect-[3/4]"
                    loading="lazy"
                  />
                  <figcaption
                    className="mt-1.5 text-center text-neutral-800 text-[11px] font-semibold"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    {photo.caption}
                  </figcaption>
                </motion.figure>
              )}

              <FadeIn delay={0.2}>
                <div
                  className="font-semibold text-sm mb-4"
                  style={{ fontFamily: "var(--font-display-primary)", letterSpacing: "0.35em", color: GOLD }}
                >
                  {SITE.tagline}
                </div>
              </FadeIn>

              <motion.h1
                // Scales with the screen so a long name (SÉBASTIEN) always fits inside the card.
                className="text-[clamp(2.25rem,10.5vw,6.5rem)] font-extrabold text-white leading-none"
                style={{
                  fontFamily: "var(--font-display-primary)",
                  letterSpacing: "-0.02em",
                  textShadow: "0 8px 30px rgba(0,0,0,0.5)",
                }}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                <WordReveal text={SITE.name} delay={0.3} />
              </motion.h1>

              <FadeIn delay={0.5}>
                <p
                  className="text-lg text-white/85 leading-relaxed font-medium mt-6 mx-auto max-w-xl"
                  style={{ fontFamily: "var(--font-body)", textShadow: TEXT_SHADOW }}
                >
                  {SITE.intro}
                </p>
              </FadeIn>
            </div>

            {(SITE.stats || []).length > 0 && (
            <FadeIn delay={0.7}>
              <div className="flex flex-wrap gap-3 justify-center">
                {SITE.stats.map((stat, i) => (
                  <a key={i} href={stat.href} className={PILL}>
                    <span
                      className="font-bold text-sm"
                      style={{ fontFamily: "var(--font-display-primary)", color: GOLD }}
                    >
                      {stat.value}
                    </span>
                    <span className="text-white/60 text-sm font-medium">{stat.label}</span>
                  </a>
                ))}
              </div>
            </FadeIn>
            )}

            <FadeIn delay={0.9}>
              <div className="flex items-center gap-3 justify-center flex-wrap">
                {LINKS.map(({ name, href, Icon }, i) => (
                  <motion.a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={name}
                    className="p-3 bg-black/30 backdrop-blur-md text-white/70 hover:text-white rounded-full border border-white/10 hover:border-[#ffd98e]/60 transition-all"
                    whileHover={{ scale: 1.15, y: -3 }}
                    whileTap={{ scale: 0.9 }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1 + i * 0.1 }}
                  >
                    <Icon className="w-5 h-5" />
                  </motion.a>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
