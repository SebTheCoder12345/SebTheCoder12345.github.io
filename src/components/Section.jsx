import { useRef } from "react";
import { motion } from "framer-motion";
import Bookshelf from "./Bookshelf.jsx";
import PovertyTrap from "./PovertyTrap.jsx";
import { FadeIn, WordReveal, useSectionScroll, HEADING_STYLE, TEXT_SHADOW, GOLD } from "./motion.jsx";

function Card({ card, index }) {
  const color = card.color || GOLD;
  const external = card.href && /^https?:/.test(card.href);
  const Tag = card.href ? motion.a : motion.div;
  return (
    <FadeIn delay={0.1 + index * 0.08} className={card.wide ? "h-full md:col-span-full" : "h-full"}>
      <Tag
        href={card.href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className="h-full flex flex-col gap-3 backdrop-blur-lg bg-black/45 p-10 rounded-3xl border border-white/10 transition-colors"
        whileHover={{ y: -6, borderColor: color + "80" }}
        transition={{ type: "spring", stiffness: 300 }}
      >
        {card.eyebrow && (
          <div
            className="text-sm font-semibold"
            style={{ fontFamily: "var(--font-display-primary)", letterSpacing: "0.32em", color }}
          >
            {card.eyebrow}
          </div>
        )}
        <div className="text-3xl md:text-4xl font-extrabold text-white" style={{ fontFamily: "var(--font-display-primary)" }}>
          {card.title}
        </div>
        {card.text && (
          <p className="text-white/70 leading-relaxed" style={{ fontFamily: "var(--font-body)" }}>
            {card.text}
          </p>
        )}
        {card.list && (
          <ul
            className="space-y-2 text-white/80"
            style={{ fontFamily: "var(--font-body)", listStyle: "none", padding: 0, margin: 0 }}
          >
            {card.list.map((item, i) => (
              <li key={i} style={{ display: "flex", gap: "10px" }}>
                <span style={{ color }}>•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}
        {card.linkLabel && (
          <span className="mt-auto font-semibold" style={{ fontFamily: "var(--font-body)", color }}>
            {card.linkLabel}
          </span>
        )}
      </Tag>
    </FadeIn>
  );
}

// One home-page section (Tennis, Economics, ...): big title, intro box, grid of cards or a bookshelf.
export default function Section({ section }) {
  const ref = useRef(null);
  const { opacity, y } = useSectionScroll(ref);
  const grid =
    section.columns === 3
      ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      : section.columns === 1
        ? "grid grid-cols-1 gap-6 max-w-4xl mx-auto"
        : "grid grid-cols-1 md:grid-cols-2 gap-6";
  const cards = section.cards || (section.books || []).map((b) => ({ eyebrow: b.status, title: b.title, text: b.text }));
  const cardGrid = (
    <div className={grid}>
      {cards.map((card, i) => (
        <Card key={i} card={card} index={i} />
      ))}
    </div>
  );

  return (
    <section ref={ref} id={section.id} className="py-32 relative overflow-hidden" style={{ scrollMarginTop: "64px" }}>
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-gradient-to-br from-white/5 to-white/3 rounded-full opacity-15 blur-3xl translate-x-1/2 -translate-y-1/2" />
      <motion.div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" style={{ opacity, y }}>
        <FadeIn>
          <div className="text-center mb-12">
            <div className="backdrop-blur-lg bg-black/45 p-6 rounded-3xl border border-white/10 inline-block">
              <h2 className="text-[clamp(2rem,9.5vw,3.75rem)] md:text-7xl font-extrabold text-white leading-tight" style={HEADING_STYLE}>
                <WordReveal text={section.title} />
              </h2>
            </div>
          </div>
        </FadeIn>
        {section.intro && (
          <FadeIn delay={0.1}>
            <p
              className="max-w-4xl mx-auto mb-12 text-center text-lg text-white/85 font-medium leading-relaxed backdrop-blur-lg bg-black/45 p-8 rounded-3xl border border-white/10"
              style={{ fontFamily: "var(--font-body)", textShadow: TEXT_SHADOW }}
            >
              {section.intro}
            </p>
          </FadeIn>
        )}
        {section.books ? <Bookshelf books={section.books} credit={section.credit} fallback={cardGrid} /> : cardGrid}
        {section.explainer && (
          <div className="mt-6">
            <PovertyTrap explainer={section.explainer} />
          </div>
        )}
      </motion.div>
    </section>
  );
}
