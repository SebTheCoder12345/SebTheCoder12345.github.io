import { useEffect, useRef, useState } from "react";

const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const mix = (a, b, p) => a + (b - a) * p;
const put = (el, o) => { if (el) for (const k in o) el.setAttribute(k, o[k]); };

function useNarrow(px) {
  const q = window.matchMedia(`(max-width: ${px}px)`);
  const [phone, set] = useState(q.matches);
  useEffect(() => {
    const f = () => set(q.matches);
    q.addEventListener("change", f);
    return () => q.removeEventListener("change", f);
  }, []);
  return phone;
}

// Perspective: u across the court, v away from us, z height. SHORE is where lake meets mountains.
const SHORE = 135, NEAR = 430;
const P = (u, v, z = 0) => {
  const s = 1 / (1 + 2.07 * v);
  return [564 + (u - 0.5) * 1008 * s, SHORE + (NEAR - SHORE) * s - z * 1008 * s, s];
};
const L = (...pts) => "M" + pts.map(([u, v]) => P(u, v).slice(0, 2).map((n) => n.toFixed(1)).join(" ")).join(" L");

// A jagged ridge through a few hand-placed peaks. Always the same shape.
function ridge(keys, rough, seed) {
  let d = `M-20 ${SHORE}`;
  for (let x = -20; x <= 1148; x += 11) {
    const i = Math.max(0, keys.findIndex((k, n) => n && k[0] >= x) - 1);
    const [a, b] = [keys[i], keys[i + 1]];
    const n = Math.sin(x * 0.11 + seed) + Math.sin(x * 0.271 + seed * 2.3) * 0.7 + Math.sin(x * 0.63 + seed * 5) * 0.45;
    d += ` L${x} ${Math.min(SHORE, mix(a[1], b[1], (x - a[0]) / (b[0] - a[0])) + n * rough).toFixed(1)}`;
  }
  return d + ` L1148 ${SHORE}Z`;
}
const FAR = ridge([[-20, 66], [90, 52], [210, 84], [330, 106], [430, 122], [520, 108], [640, 80], [760, 92], [870, 58], [1000, 74], [1160, 48]], 3.6, 1);
const MID = ridge([[-20, 52], [70, 40], [170, 80], [300, 116], [420, 136], [560, 136], [700, 124], [830, 100], [950, 62], [1050, 46], [1160, 70]], 3.2, 4);
const TREES = Array.from({ length: 64 }, (_, i) => {
  const left = i < 32, k = (i % 32) / 31;
  return { x: left ? -14 + k * 270 : 1142 - k * 270, h: (30 - k * 17) * (0.72 + ((i * 37) % 10) / 18), y: 208 - k * 1.5 };
});
const pine = ({ x, h, y }) => `M${x} ${y - h}l${h * 0.17} ${h * 0.4}h${-h * 0.07}l${h * 0.15} ${h * 0.34}h${-h * 0.08}l${h * 0.13} ${h * 0.3}h${-h * 0.6}l${h * 0.13} ${-h * 0.3}h${-h * 0.08}l${h * 0.15} ${-h * 0.34}h${-h * 0.07}Z`;
const STARS = Array.from({ length: 90 }, (_, i) => [(i * 397.3) % 1128, ((i * 71.7) % 200) - 96, 0.6 + ((i * 7) % 5) * 0.24]);
const MOON = 430;
const GLINTS = Array.from({ length: 13 }, (_, i) => {
  const y = SHORE + 4 + i * 5.4, w = 5 + i * 1.7 + ((i * 5) % 4) * 3, x = MOON + (((i * 7) % 5) - 2) * (1 + i * 0.5);
  return `M${x - w} ${y}H${x + w}`;
});

// One exchange: over the net to a spot on our side, up off the bounce, back over, bounce, their hit.
const SPOTS = [0.1, 0.5, 0.9], NEARV = 0.285, FARU = [0.62, 0.4, 0.36];
const plan = (i, next) => [
  [[FARU[i], 1.02, 0.09], [SPOTS[i], NEARV, 0], 0.13, 1000],
  [[SPOTS[i], NEARV, 0], [mix(SPOTS[i], 0.5, 0.06), 0.17, 0.12], 0.035, 400],
  [[mix(SPOTS[i], 0.5, 0.06), 0.17, 0.12], [FARU[next], 0.82, 0], 0.13, 1000],
  [[FARU[next], 0.82, 0], [FARU[next], 1.02, 0.09], 0.04, 380],
];

// The Tennis section: a rally by the lake at night. Each bounce lights up one card.
export default function Tennis({ section: T }) {
  const phone = useNarrow(820), stacked = useNarrow(1120), size = useRef(1);
  size.current = phone ? 1.45 : 1;
  const [on, setOn] = useState(still ? 0 : -1);
  const ball = useRef(), shade = useRef(), trail = useRef([]);
  const call = useRef(null), held = useRef(false), panel = useRef();

  useEffect(() => {
    const place = ([a, b, arc], p) => {
      const u = mix(a[0], b[0], p), v = mix(a[1], b[1], p), z = mix(a[2], b[2], p) + 4 * arc * p * (1 - p);
      const [x, y, s] = P(u, v, z), [, gy] = P(u, v), r = 19 * s * size.current;
      put(ball.current, { cx: x, cy: y - r * 0.8, r });
      put(shade.current, { cx: x, cy: gy, rx: r * (1 + z * 3), ry: r * 0.3, opacity: Math.max(0.12, 0.55 - z * 2.6) });
      return [x, y - r * 0.8, r];
    };
    if (still) { place(plan(0, 1)[1], 0); return; }
    const order = [0, 1, 2, 1];
    let n = 0, cur = 0, next = 1, leg = 0, legs = plan(0, 1), start = performance.now(), id = 0, past = [], stoppedAt = start;
    const tick = (now) => {
      let p = (now - start) / legs[leg][3];
      if (p >= 1) {
        start = now; p = 0; leg++;
        if (leg === 1) setOn(cur);
        if (leg === 4) { leg = 0; cur = next; n++; next = order[(n + 1) % 4]; legs = plan(cur, next); }
        if (call.current !== null && leg === 2) { next = call.current; legs = plan(cur, next); if (!held.current) call.current = null; }
      }
      past.unshift(place(legs[leg], p));
      past.length = Math.min(past.length, 16);
      trail.current.forEach((t, i) => { const q = past[(i + 1) * 3]; if (q) put(t, { cx: q[0], cy: q[1], r: q[2] * (0.8 - i * 0.13) }); });
      id = requestAnimationFrame(tick);
    };
    // Everything stops while the section is off screen, and picks up where it left off.
    const watch = new IntersectionObserver(([e]) => {
      panel.current?.classList.toggle("paused", !e.isIntersecting);
      if (e.isIntersecting && !id) { start += performance.now() - stoppedAt; id = requestAnimationFrame(tick); }
      if (!e.isIntersecting && id) { cancelAnimationFrame(id); id = 0; stoppedAt = performance.now(); }
    });
    watch.observe(panel.current);
    return () => { watch.disconnect(); cancelAnimationFrame(id); };
  }, []);

  const bind = (i) => ({
    onPointerEnter: () => { call.current = i; held.current = true; if (still) setOn(i); },
    onPointerLeave: () => { held.current = false; },
  });
  const [nl, ny] = P(-0.06, 0.5), [nr] = P(1.06, 0.5), nh = 48;

  return (
    <section id={T.id} className="f-section night-section">
      <div ref={panel} className="n-panel">
        <div className="f-head"><h2>{T.title}</h2><p>{T.intro}</p></div>
        <svg className="scene" viewBox="0 0 1128 470" aria-hidden="true">
          <defs>
            <radialGradient id="court-ball" cx=".35" cy=".3" r=".75"><stop offset="0" stopColor="#f8ffb5" /><stop offset=".6" stopColor="#d9ee3a" /><stop offset="1" stopColor="#a9bf17" /></radialGradient>
            <radialGradient id="court-halo"><stop offset="0" stopColor="#fdf6d8" stopOpacity=".55" /><stop offset=".3" stopColor="#c9d6ff" stopOpacity=".2" /><stop offset="1" stopColor="#9db4ff" stopOpacity="0" /></radialGradient>
            <radialGradient id="court-glow"><stop offset="0" stopColor="#eaf77a" stopOpacity=".8" /><stop offset="1" stopColor="#eaf77a" stopOpacity="0" /></radialGradient>
            <radialGradient id="court-pool"><stop offset="0" stopColor="#e8f0ff" stopOpacity=".34" /><stop offset="1" stopColor="#e8f0ff" stopOpacity="0" /></radialGradient>
            <linearGradient id="court-far" gradientUnits="userSpaceOnUse" x1="0" y1="44" x2="0" y2={SHORE}><stop offset="0" stopColor="#8fa5d8" /><stop offset=".45" stopColor="#4a629e" /><stop offset="1" stopColor="#2a3f75" /></linearGradient>
            <linearGradient id="court-mid" gradientUnits="userSpaceOnUse" x1="0" y1="36" x2="0" y2={SHORE}><stop offset="0" stopColor="#2b4076" /><stop offset="1" stopColor="#101e42" /></linearGradient>
            <linearGradient id="court-lake" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3c5795" /><stop offset="1" stopColor="#12234c" /></linearGradient>
            <linearGradient id="court-grass" gradientUnits="userSpaceOnUse" x1="0" y1="205" x2="0" y2="470"><stop offset="0" stopColor="#1d5647" /><stop offset="1" stopColor="#10352f" /></linearGradient>
            <linearGradient id="court-apron" gradientUnits="userSpaceOnUse" x1="0" y1="205" x2="0" y2="500"><stop offset="0" stopColor="#2f7560" /><stop offset=".45" stopColor="#2a6b58" /><stop offset="1" stopColor="#10352f" /></linearGradient>
            <linearGradient id="court-surf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a86df" /><stop offset="1" stopColor="#23509f" /></linearGradient>
            <pattern id="court-mesh" width="7" height="7" patternUnits="userSpaceOnUse"><path d="M0 0H7M0 0V7" stroke="#fff" strokeOpacity=".38" /></pattern>
            <clipPath id="court-water"><rect x="-20" y={SHORE} width="1168" height="80" /></clipPath>
          </defs>

          {STARS.filter(([x, y]) => (stacked ? y > 8 : y > 22 || (x > 290 && x < 520))).map(([x, y, r], i) => (
            <circle key={i} cx={x} cy={y} r={phone ? r * 1.5 : r} fill="#fff" className={i % 3 ? undefined : "tw"} style={{ animationDelay: `${-(i % 7) * 0.6}s` }} />
          ))}
          <circle cx={MOON} cy="30" r="125" fill="url(#court-halo)" />
          <circle cx={MOON} cy="30" r="22" fill="#fdf8e1" />
          <g fill="#e6dfc0" opacity=".7"><circle cx={MOON - 7} cy="25" r="4.5" /><circle cx={MOON + 7} cy="35" r="3.4" /><circle cx={MOON + 5} cy="20" r="2.2" /></g>
          <path d={FAR} fill="url(#court-far)" />
          <path d={MID} fill="url(#court-mid)" />

          <rect x="-20" y={SHORE} width="1168" height="80" fill="url(#court-lake)" />
          <g clipPath="url(#court-water)"><g transform={`translate(0 ${SHORE * 1.7}) scale(1 -.7)`} opacity=".5"><path d={FAR} fill="url(#court-far)" opacity=".6" /><path d={MID} fill="url(#court-mid)" /></g></g>
          <g className="glit" stroke="#fdf6d8" strokeWidth="1.8" strokeLinecap="round">{GLINTS.map((d, i) => <path key={i} d={d} opacity=".75" style={{ animationDelay: `${-i * 0.37}s` }} />)}</g>

          <path d="M-20 208 Q564 198 1148 208V3000H-20Z" fill="url(#court-grass)" />
          <path d={TREES.map(pine).join("")} fill="#07162a" />

          <path d={L([-0.13, -0.32], [-0.13, 1.1], [1.13, 1.1], [1.13, -0.32]) + "Z"} fill="url(#court-apron)" />
          <path d={L([0, 0], [0, 1], [1, 1], [1, 0]) + "Z"} fill="url(#court-surf)" />
          <ellipse cx="564" cy="285" rx="330" ry="70" fill="url(#court-pool)" />
          <g fill="none" stroke="#fff" strokeLinejoin="round">
            <path strokeWidth="2.6" d={L([0, 0.5], [0, 1], [1, 1], [1, 0.5]) + L([0.125, 0.5], [0.125, 1]) + L([0.875, 0.5], [0.875, 1]) + L([0.125, 0.769], [0.875, 0.769]) + L([0.5, 0.5], [0.5, 0.769])} />
            <path strokeWidth="4" d={L([0, 0.5], [0, 0], [1, 0], [1, 0.5]) + L([0.125, 0.5], [0.125, 0]) + L([0.875, 0.5], [0.875, 0]) + L([0.125, 0.231], [0.875, 0.231]) + L([0.5, 0.231], [0.5, 0.5])} />
          </g>
          {SPOTS.map((u, i) => { const [x, y] = P(u, NEARV); return <ellipse key={i} cx={x} cy={y} rx="86" ry="22" fill="url(#court-glow)" style={{ opacity: on === i ? 1 : 0, transition: "opacity .4s" }} />; })}

          {[196, 932].map((x) => (
            <g key={x}>
              <path d={`M${x} 82V262`} stroke="#5a6b8f" strokeWidth="5" strokeLinecap="round" />
              <circle cx={x} cy="78" r="92" fill="url(#court-halo)" />
              <path d={`M${x - 27} 84H${x + 27}`} stroke="#5a6b8f" strokeWidth="4" />
              {[-20, 0, 20].map((o) => <rect key={o} x={x + o - 8} y="70" width="16" height="11" rx="3" fill="#fffdf0" />)}
            </g>
          ))}

          <path d={`M${nl} ${ny}H${nr}L${nr - 14} ${ny + 9}H${nl + 14}Z`} fill="#0a1c44" opacity=".4" />
          <rect x={nl} y={ny - nh} width={nr - nl} height={nh} fill="url(#court-mesh)" />
          <path d={`M${nl} ${ny - nh}Q564 ${ny - nh + 7} ${nr} ${ny - nh}`} fill="none" stroke="#fff" strokeWidth="6" />
          <path d={`M564 ${ny - nh + 4}V${ny}`} stroke="#fff" strokeWidth="4" />
          <path d={`M${nl} ${ny - nh - 4}V${ny + 3}M${nr} ${ny - nh - 4}V${ny + 3}`} stroke="#d5deef" strokeWidth="5" strokeLinecap="round" />

          <ellipse ref={shade} fill="#030a1c" />
          {[0.34, 0.24, 0.16, 0.1, 0.06].map((o, i) => <circle key={i} ref={(e) => (trail.current[i] = e)} fill="#e6f56a" opacity={o} />)}
          <circle ref={ball} fill="url(#court-ball)" />
        </svg>
        <div className="pts over">
          {T.cards.map((c, i) => (
            <div key={i} className={"pt" + (on === i ? " on" : "")} {...bind(i)}>
              <div className={"f-eye" + (i ? " pink" : "")}>{c.eyebrow}</div><h3>{c.title}</h3><p>{c.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
