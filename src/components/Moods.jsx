import { useEffect, useRef } from "react";

// The lake changes with the section you are in: one colour layer per section, on top of the video.
// Section id → its look in look.css. The first screen has none: plain daylight.
const MOODS = { tennis: "night", economics: "mist", projects: "dusk", books: "dim", about: "sunset" };
const LAST = "about"; // nothing comes after it, so it never fades out again
const ease = (t) => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); };

export default function Moods() {
  const box = useRef(null);
  useEffect(() => {
    let queued = 0;
    const layers = Object.keys(MOODS).map((id, i) => [id, box.current.children[i]]);
    // Only the opacity changes while scrolling, which costs the browser very little.
    const update = () => {
      queued = 0;
      const vh = window.innerHeight;
      for (const [id, layer] of layers) {
        const el = document.getElementById(id);
        if (!el) continue;
        const { top, bottom } = el.getBoundingClientRect();
        const come = ease((vh * 0.9 - top) / (vh * 0.65)), go = id === LAST ? 1 : ease((bottom - vh * 0.1) / (vh * 0.65));
        const shown = Math.min(come, go);
        layer.style.opacity = shown.toFixed(3);
        layer.style.visibility = shown ? "visible" : "hidden";
      }
    };
    const ask = () => { if (!queued) queued = requestAnimationFrame(update); };
    update();
    const resized = new ResizeObserver(ask);
    resized.observe(document.body);
    window.addEventListener("scroll", ask, { passive: true });
    window.addEventListener("resize", ask);
    return () => {
      cancelAnimationFrame(queued);
      resized.disconnect();
      window.removeEventListener("scroll", ask);
      window.removeEventListener("resize", ask);
    };
  }, []);
  return <div ref={box} aria-hidden="true">{Object.values(MOODS).map((look) => <div key={look} className={"mood " + look} />)}</div>;
}
