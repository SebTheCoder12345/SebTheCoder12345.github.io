import { useEffect, useRef } from "react";
import SITE from "../content.js";

const matches = (query) => window.matchMedia(query).matches;

// Looping video fixed behind the whole page. A still picture of it shows until it can play.
// It rests while a section covers (nearly) the whole screen, so the 3D scenes get the computer to themselves.
export default function Background({ fallbackColor }) {
  const video = useRef(null);
  const { background } = SITE;
  const small = matches("(max-width: 820px)");

  useEffect(() => {
    const v = video.current;
    if (!v || matches("(prefers-reduced-motion: reduce)")) return;
    let queued = 0, rest = 0;
    const update = () => {
      queued = 0;
      const vh = window.innerHeight;
      const covered = [...document.querySelectorAll(".f-section > *")].some((panel) => {
        const { top, bottom, width } = panel.getBoundingClientRect();
        return top < vh * 0.12 && bottom > vh * 0.9 && width > window.innerWidth * 0.88;
      });
      if (!covered) {
        clearTimeout(rest);
        rest = 0;
        if (v.paused) v.play().catch(() => {}); // some phones block it (battery saver): the still picture stays
      } else if (!rest) rest = setTimeout(() => v.pause(), 500);
    };
    const ask = () => { if (!queued) queued = requestAnimationFrame(update); };
    v.muted = true;
    update();
    window.addEventListener("scroll", ask, { passive: true });
    document.addEventListener("visibilitychange", ask);
    return () => {
      cancelAnimationFrame(queued);
      clearTimeout(rest);
      window.removeEventListener("scroll", ask);
      document.removeEventListener("visibilitychange", ask);
    };
  }, []);

  return (
    <div className="fixed inset-0 w-full h-full overflow-hidden -z-10" style={{ backgroundColor: fallbackColor }}>
      {background && (
        <video
          ref={video}
          loop
          muted
          playsInline
          preload="auto"
          poster={background.still}
          src={small ? background.phone : background.video}
          className="absolute w-full h-full object-cover"
          style={{ filter: "brightness(1.05) saturate(1.1)" }}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#FFF5E6]/15" />
    </div>
  );
}
