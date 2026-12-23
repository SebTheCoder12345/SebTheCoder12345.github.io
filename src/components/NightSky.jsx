import { useEffect, useRef } from "react";

// Day turns to night while the section is in the middle of the screen, then back to day.
export default function NightSky({ target }) {
  const ref = useRef();
  useEffect(() => {
    let queued = 0;
    const ease = (t) => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); };
    const update = () => {
      queued = 0;
      const el = document.getElementById(target);
      if (!el || !ref.current) return;
      const { top, bottom } = el.getBoundingClientRect(), vh = window.innerHeight;
      const night = Math.min(ease((vh * 0.9 - top) / (vh * 0.65)), ease((bottom - vh * 0.1) / (vh * 0.65)));
      ref.current.style.opacity = night.toFixed(3);
    };
    const ask = () => { if (!queued) queued = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", ask, { passive: true });
    window.addEventListener("resize", ask);
    return () => { cancelAnimationFrame(queued); window.removeEventListener("scroll", ask); window.removeEventListener("resize", ask); };
  }, [target]);
  return <div ref={ref} className="night-sky" aria-hidden="true" />;
}
