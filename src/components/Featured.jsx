import { useRef, useState } from "react";
import { motion } from "framer-motion";
import SITE from "../content.js";
import { FadeIn, WordReveal, useSectionScroll, TEXT_SHADOW, GOLD } from "./motion.jsx";

// The embed card tilts toward the mouse and shows a soft glare.
function TiltCard() {
  const f = SITE.featured;
  const [hovered, setHovered] = useState(false);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [glare, setGlare] = useState({ x: 0, y: 0 });

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    setRotate({ x: -((y - r.height / 2) / 30), y: (x - r.width / 2) / 30 });
    setGlare({ x: (x / r.width) * 100, y: (y / r.height) * 100 });
  };
  const onLeave = () => {
    setHovered(false);
    setRotate({ x: 0, y: 0 });
    setGlare({ x: 0, y: 0 });
  };

  return (
    <motion.div
      onMouseEnter={() => setHovered(true)}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX: rotate.x, rotateY: rotate.y, perspective: 1000 }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
      whileHover={{ y: -8, scale: 1.02 }}
    >
      <div className="relative overflow-hidden rounded-3xl">
        <div className="absolute inset-0 bg-black/40 backdrop-blur-md border border-white/10" />
        <div className="absolute inset-0 bg-gradient-to-br from-black/20 to-black/30" />
        {hovered && (
          <motion.div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255,255,255,0.15) 0%, transparent 80%)`,
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
        )}
        <div className="absolute inset-0 rounded-3xl shadow-2xl shadow-black/10 pointer-events-none" />
        <div className="relative z-10 aspect-video bg-black/20">
          {f.embed ? (
            <iframe src={f.embed} title={f.title} loading="lazy" allowFullScreen className="w-full h-full rounded-3xl" />
          ) : (
            <img src={f.image} alt={f.title} className="w-full h-full object-cover rounded-3xl" />
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function Featured() {
  const ref = useRef(null);
  const { opacity, y } = useSectionScroll(ref);
  const f = SITE.featured;
  const body = { fontFamily: "var(--font-body)", textShadow: TEXT_SHADOW };

  return (
    <section ref={ref} id="featured" className="py-32 relative overflow-hidden">
      <div className="absolute top-0 right-1/3 w-96 h-96 bg-gradient-to-br from-white/5 to-white/3 rounded-full opacity-10 blur-3xl -translate-y-1/2" />
      <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-gradient-to-br from-white/5 to-white/3 rounded-full opacity-10 blur-3xl translate-y-1/2" />
      <motion.div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" style={{ opacity, y }}>
        <FadeIn>
          <div className="backdrop-blur-xl bg-black/50 p-10 rounded-[32px] border border-white/15 shadow-2xl grid lg:grid-cols-[1.15fr_1fr] gap-10 items-center">
            <FadeIn delay={0.3} direction="right">
              <TiltCard />
            </FadeIn>
            <div className="space-y-4">
              <div
                className="font-semibold text-sm"
                style={{ fontFamily: "var(--font-display-primary)", letterSpacing: "0.32em", color: GOLD }}
              >
                {f.eyebrow || "FEATURED"}
              </div>
              <h3
                className="text-4xl md:text-5xl font-bold text-white leading-tight"
                style={{
                  fontFamily: "var(--font-display-secondary)",
                  letterSpacing: "0.02em",
                  textShadow: "0 4px 12px rgba(0,0,0,0.45)",
                }}
              >
                <WordReveal text={f.title} delay={0.5} />
              </h3>
              {(f.paragraphs || []).map((p, i) => (
                <p key={i} className="text-lg text-white/85 font-medium leading-relaxed" style={body}>
                  {p}
                </p>
              ))}
              {f.link && (
                <a
                  href={f.link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block font-semibold text-lg"
                  style={{ fontFamily: "var(--font-body)", color: GOLD }}
                >
                  {f.link.label}
                </a>
              )}
            </div>
          </div>
        </FadeIn>
      </motion.div>
    </section>
  );
}
