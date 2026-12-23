import { useEffect, useRef, useState } from "react";
import { FadeIn } from "./motion.jsx";

// The Side-Projects section: a 3D gaming setup at night, with the first card's text next to it.
// The 3D part loads when the section gets close. If it can't run, the text shows on its own.
export default function Projects({ section }) {
  const card = section.cards[0];
  const stage = useRef(null);
  const [state, setState] = useState("");

  useEffect(() => {
    const el = stage.current;
    let cancelled = false, dispose;
    const nearby = new IntersectionObserver(async ([entry]) => {
      if (!entry.isIntersecting) return;
      nearby.disconnect();
      try {
        const { createSetup } = await import("./setupScene.js");
        if (cancelled) return;
        dispose = createSetup(el);
        setState(" ready");
      } catch (error) {
        console.warn("3D setup unavailable, showing the text only.", error);
        if (!cancelled) setState(" flat");
      }
    }, { rootMargin: "800px" });
    nearby.observe(el);
    return () => {
      cancelled = true;
      nearby.disconnect();
      dispose?.();
    };
  }, []);

  return (
    <section id={section.id} className="f-section">
      <FadeIn>
        <div className={"g-panel" + state}>
          <div ref={stage} className="g-stage" aria-hidden="true" />
          <div className="g-txt">
            <h2>{section.title}</h2>
            <p>{section.intro}</p>
            <div className="f-eye">{card.eyebrow}</div>
            <h3>{card.title}</h3>
            <p>{card.text}</p>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
