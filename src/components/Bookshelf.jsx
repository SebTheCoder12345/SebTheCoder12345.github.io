import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { FadeIn, GOLD } from "./motion.jsx";

function Arrow({ label, path, onClick }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={path} />
      </svg>
    </button>
  );
}

// The Books section: a 3D shelf with the picked book's details next to it.
// The 3D part loads when the section gets close. If it can't run, `fallback` (plain cards) shows instead.
export default function Bookshelf({ books, credit, fallback }) {
  const stage = useRef(null);
  const shelf = useRef(null);
  const [current, setCurrent] = useState(() => Math.max(0, books.findIndex((b) => b.open)));
  const latest = useRef(current);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    let cancelled = false;
    const nearby = new IntersectionObserver(async ([entry]) => {
      if (!entry.isIntersecting) return;
      nearby.disconnect();
      try {
        const [{ createShelf }] = await Promise.all([
          import("./shelfScene.js"),
          document.fonts.load('700 40px "Sora"').catch(() => {}), // the spines are drawn in this font
        ]);
        if (!cancelled) shelf.current = createShelf(el, books, latest.current, setCurrent);
      } catch (error) {
        console.warn("3D bookshelf unavailable, showing cards instead.", error);
        if (!cancelled) setFailed(true);
      }
    }, { rootMargin: "800px" });
    nearby.observe(el);
    return () => {
      cancelled = true;
      nearby.disconnect();
      shelf.current?.dispose();
      shelf.current = null;
    };
  }, [books]);

  useEffect(() => {
    latest.current = current;
    shelf.current?.show(current);
  }, [current]);

  if (failed) return fallback;

  const book = books[current];
  const step = (by) => setCurrent((i) => (i + by + books.length) % books.length);

  return (
    <FadeIn delay={0.1} className="max-w-4xl mx-auto">
      <div className="relative grid items-center overflow-hidden rounded-3xl border border-white/10 bg-black/45 backdrop-blur-lg md:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
        <div ref={stage} className="h-[300px] min-w-0 md:h-[400px]" style={{ touchAction: "pan-y" }} />
        <div className="relative flex min-h-[208px] flex-col px-7 pb-12 pt-2 md:min-h-[320px] md:py-10 md:pl-2 md:pr-10">
          <motion.div key={current} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }} aria-live="polite">
            <div className="text-xs font-semibold leading-relaxed" style={{ fontFamily: "var(--font-display-primary)", letterSpacing: "0.24em", color: GOLD }}>
              {book.status}
            </div>
            <h3 className="my-3 text-2xl font-extrabold leading-tight text-white md:text-[1.75rem]" style={{ fontFamily: "var(--font-display-primary)" }}>
              {book.title}
            </h3>
            <p className="leading-relaxed text-white/70" style={{ fontFamily: "var(--font-body)" }}>
              {book.text}
            </p>
            {book.opinion && (
              <p className="mt-4 text-lg font-medium leading-snug text-white" style={{ fontFamily: "var(--font-body)" }}>
                “{book.opinion}”
              </p>
            )}
          </motion.div>
          <div className="absolute -top-2 right-5 flex gap-2 md:static md:mt-auto md:pt-6">
            <Arrow label="Previous book" path="M15 5l-7 7 7 7" onClick={() => step(-1)} />
            <Arrow label="Next book" path="M9 5l7 7-7 7" onClick={() => step(1)} />
          </div>
        </div>
        {credit && (
          <a
            href={credit.href}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute bottom-3 right-5 text-xs text-white/60 underline-offset-2 hover:text-white hover:underline"
            style={{ fontFamily: "var(--font-body)" }}
          >
            {credit.text}
          </a>
        )}
      </div>
    </FadeIn>
  );
}
