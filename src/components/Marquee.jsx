import { useState } from "react";
import SITE from "../content.js";

function PillMark({ logo, name }) {
  const [failed, setFailed] = useState(false);
  if (failed || !logo) {
    return <span className="w-2 h-2 rounded-full bg-gradient-to-r from-[#ffd98e] to-[#ff9de2]" />;
  }
  return (
    <img
      src={logo}
      alt={`${name} logo`}
      loading="lazy"
      className="w-5 h-5 rounded-full object-contain bg-white/10"
      onError={() => setFailed(true)}
    />
  );
}

function Pill({ name, logo }) {
  return (
    <div className="flex items-center gap-3 px-6 py-2.5 mx-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors flex-shrink-0">
      <PillMark logo={logo} name={name} />
      <span
        className="text-white/80 font-semibold text-sm whitespace-nowrap"
        style={{ fontFamily: "var(--font-display-secondary)", letterSpacing: "0.05em" }}
      >
        {name}
      </span>
    </div>
  );
}

// The endlessly scrolling strip under the hero.
// Note: the two edge shades are positioned against the page wrapper, as in the original.
export default function Marquee() {
  const items = (SITE.marquee?.items || []).map((k) => (typeof k === "string" ? { name: k } : k));
  const row = [...items, ...items];
  return (
    <div className="w-full overflow-hidden backdrop-blur-lg bg-[rgba(10,22,46,0.82)] border-y border-white/10 py-6">
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-black/80 to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-black/80 to-transparent z-10 pointer-events-none" />
      <div className="text-center mb-3 -mt-1">
        <p
          className="text-white/50 text-xs font-semibold uppercase tracking-widest"
          style={{ fontFamily: "var(--font-display-secondary)" }}
        >
          {SITE.marquee?.title}
        </p>
      </div>
      <div className="flex overflow-hidden relative">
        <div className="flex animate-marquee-left">
          {row.map((item, i) => (
            <Pill key={`a-${i}`} {...item} />
          ))}
        </div>
        <div className="flex animate-marquee-left" aria-hidden="true">
          {row.map((item, i) => (
            <Pill key={`b-${i}`} {...item} />
          ))}
        </div>
      </div>
    </div>
  );
}
