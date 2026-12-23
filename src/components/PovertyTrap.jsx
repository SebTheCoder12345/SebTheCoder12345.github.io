import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { FadeIn, GOLD } from "./motion.jsx";

// "Economics in 60 seconds": an S-shaped curve like the one in Poor Economics.
// Across: income today. Up: income in the future. On the dashed diagonal the two are equal.
// Letting go of the ball plays time forward: the future income becomes today's, again and again.
// These are the points N, P and Q in the book, where the S-curve crosses the diagonal.
// The book has P further left; here there is more room to drag the ball on a phone.
const STUCK = 0.09, TIPPING = 0.33, WELL = 0.86;
const POOR = 0.05; // where the ball starts on the curve without a trap
const R = 14; // ball radius in pixels
const PAD = { left: 36, right: 14, top: 14, bottom: 34 };

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

// Like the book's curve: slow at first, very steep around the tipping point, then a long flat top.
// Two curves that meet at the tipping point with the same slope.
const TOP_BEND = 5;
const TOP_SIZE = (WELL - TIPPING) / (1 - Math.exp(-TOP_BEND * (WELL - TIPPING)));
const STEEPEST = TOP_SIZE * TOP_BEND;
let LOW_BEND = 10;
for (let i = 0; i < 40; i++) LOW_BEND = (STEEPEST * (1 - Math.exp(-LOW_BEND * (TIPPING - STUCK)))) / (TIPPING - STUCK);
const sCurve = (x) =>
  x < TIPPING
    ? TIPPING - (STEEPEST / LOW_BEND) * (1 - Math.exp(LOW_BEND * (x - TIPPING)))
    : TIPPING + TOP_SIZE * (1 - Math.exp(-TOP_BEND * (x - TIPPING)));
const L_SIZE = (WELL - 0.1) / (1 - Math.exp(-4 * WELL));
const lCurve = (x) => 0.1 + L_SIZE * (1 - Math.exp(-4 * x)); // the "inverted L"
// trap goes from 0 (none) to 1 (full), so one curve can morph into the other
const tomorrow = (x, trap) => trap * sCurve(x) + (1 - trap) * lCurve(x);

// All the wording comes from `explainer` in content.js
// asPage: at the top of its own article, where the title is the page title and the link isn't needed
export default function PovertyTrap({ explainer, asPage = false }) {
  const Title = asPage ? "h1" : "h3";
  const box = useRef(null), axes = useRef(null), zone = useRef(null), diagonal = useRef(null), curve = useRef(null), trail = useRef(null);
  const handle = useRef(null), ball = useRef(null), trapOnly = useRef(null), tipLine = useRef(null);
  const tipLabel = useRef(null), zoneLabel = useRef(null), outLabel = useRef(null), sameLabel = useRef(null), xLabel = useRef(null), yLabel = useRef(null);
  const world = useRef(null);
  const [hasTrap, setHasTrap] = useState(true);
  const [message, setMessage] = useState("start");
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    const svg = box.current;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    // hop: the step being played; steps: every income so far, for the staircase
    const w = { x: STUCK, trap: 1, goal: 1, held: false, playing: false, hop: null, steps: [], raf: 0, last: 0, timer: 0 };
    world.current = w;
    let W = 560, H = 380;

    const px = (x) => PAD.left + x * (W - PAD.left - PAD.right);
    const py = (y) => H - PAD.bottom - y * (H - PAD.top - PAD.bottom);
    const f = (x) => tomorrow(x, w.trap);
    const place = (el, x, y, turn) => el.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})${turn ? ` rotate(${turn.toFixed(1)})` : ""}`);

    function draw() {
      let d = "";
      for (let i = 0; i <= 80; i++) d += `${i ? "L" : "M"}${px(i / 80).toFixed(1)} ${py(f(i / 80)).toFixed(1)}`;
      curve.current.setAttribute("d", d);
      axes.current.setAttribute("d", `M${px(0)} ${py(1)}V${py(0)}H${px(1)}`);
      diagonal.current.setAttribute("d", `M${px(0)} ${py(0)}L${px(1)} ${py(1)}`);
      zone.current.setAttribute("d", `M${px(0)} ${py(0)}H${px(TIPPING)}V${py(1)}H${px(0)}Z`);
      tipLine.current.setAttribute("d", `M${px(TIPPING)} ${py(TIPPING)}V${py(0)}`);
      trapOnly.current.style.opacity = w.trap;
      place(zoneLabel.current, px(TIPPING / 2), py(1) + 22);
      place(outLabel.current, px(0.7), py(0.27));
      place(tipLabel.current, px(TIPPING) + 9, py(0) - 12);
      const tilt = -Math.atan2(py(0) - py(1), px(1) - px(0)) * 57.3;
      place(sameLabel.current, px(0.72), py(0.72) + 20 / Math.cos(tilt / 57.3), tilt);
      place(xLabel.current, px(0.5), H - 10);
      place(yLabel.current, 20, py(0.5), -90);

      // The staircase: across to the diagonal, then up or down to the curve
      let s = "";
      w.steps.forEach((x, i) => {
        s += i ? `L${px(x).toFixed(1)} ${py(x).toFixed(1)}L${px(x).toFixed(1)} ${py(f(x)).toFixed(1)}` : `M${px(x).toFixed(1)} ${py(f(x)).toFixed(1)}`;
      });
      trail.current.setAttribute("d", s);

      const lift = w.hop ? Math.sin(Math.PI * w.hop.t) * clamp(Math.abs(w.hop.to - w.hop.from) * 260, 4, 30) : 0;
      place(handle.current, px(w.x), py(f(w.x)) - lift);
      ball.current.setAttribute("transform", `rotate(${((px(w.x) / R) * 57.3).toFixed(1)})`);
      handle.current.setAttribute("aria-valuenow", Math.round(w.x * 100));
    }

    function finish() {
      w.playing = false;
      if (w.goal) setMessage(w.x > TIPPING ? "lasted" : "faded");
    }
    function nextHop() {
      const to = f(w.x);
      if (Math.abs(to - w.x) < 0.006) return false;
      w.hop = { from: w.x, to, t: 0 };
      return true;
    }
    function land() {
      w.x = w.hop.to;
      w.steps.push(w.x);
      w.hop = null;
    }

    function step(dt) {
      if (w.trap !== w.goal) {
        w.trap += clamp(w.goal - w.trap, -dt * 1.8, dt * 1.8);
        return true;
      }
      if (!w.playing || w.held) return false;
      if (!w.hop && !nextHop()) {
        finish();
        return false;
      }
      w.hop.t = Math.min(1, w.hop.t + dt / 0.5);
      const t = w.hop.t;
      w.x = w.hop.from + (w.hop.to - w.hop.from) * t * t * (3 - 2 * t);
      if (t === 1) land();
      return true;
    }

    function frame(now) {
      const dt = clamp((now - w.last) / 1000, 0, 0.04);
      w.last = now;
      const moving = step(dt);
      draw();
      w.raf = moving ? requestAnimationFrame(frame) : 0;
    }

    w.run = () => {
      if (reduced) {
        w.trap = w.goal;
        if (w.playing) {
          while (nextHop()) land();
          finish();
        }
        draw();
      } else if (!w.raf) {
        w.last = performance.now();
        w.raf = requestAnimationFrame(frame);
      }
    };
    w.play = () => {
      Object.assign(w, { held: false, playing: true, hop: null, steps: [w.x] });
      w.run();
    };
    w.hold = (x) => {
      Object.assign(w, { held: true, playing: false, hop: null, steps: [], x: clamp(x, 0.03, 0.97) });
      draw();
    };
    w.release = () => {
      if (!w.held) return;
      // Exactly on the tipping point nothing would ever change
      if (w.goal && Math.abs(w.x - TIPPING) < 0.012) w.x = TIPPING + (w.x < TIPPING ? -0.012 : 0.012);
      w.play();
    };
    w.toIncome = (clientX) => {
      const r = svg.getBoundingClientRect();
      return ((clientX - r.left) * (W / r.width) - PAD.left) / (W - PAD.left - PAD.right);
    };

    const sizes = new ResizeObserver(() => {
      W = svg.clientWidth || W;
      H = svg.clientHeight || H;
      svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      draw();
    });
    sizes.observe(svg);
    draw();
    return () => {
      cancelAnimationFrame(w.raf);
      clearTimeout(w.timer);
      sizes.disconnect();
    };
  }, []);

  const grab = (e) => {
    if (e.button) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const w = world.current;
    clearTimeout(w.timer);
    w.offset = w.x - w.toIncome(e.clientX);
    w.hold(w.x);
    setTouched(true);
  };
  const drag = (e) => {
    const w = world.current;
    if (w.held) w.hold(w.toIncome(e.clientX) + w.offset);
  };
  const drop = () => world.current.release();
  const keys = (e) => {
    const by = { ArrowRight: 0.03, ArrowUp: 0.03, ArrowLeft: -0.03, ArrowDown: -0.03 }[e.key];
    if (!by) return;
    e.preventDefault();
    const w = world.current;
    setTouched(true);
    w.hold(w.x + by);
    clearTimeout(w.timer);
    w.timer = setTimeout(w.release, 700);
  };
  const choose = (trap) => {
    const w = world.current;
    clearTimeout(w.timer);
    setHasTrap(trap);
    setMessage(trap ? "start" : "open");
    setTouched(!trap);
    Object.assign(w, { goal: trap ? 1 : 0, x: trap ? STUCK : POOR, held: false, playing: false, hop: null, steps: [] });
    if (trap) w.run();
    else w.play();
  };

  const { heading, text } = explainer.messages[message];
  const display = { fontFamily: "var(--font-display-primary)" };
  const pill = (on) =>
    `rounded-full px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${on ? "bg-white/20 text-white" : "text-white/70 hover:text-white"}`;
  const label = { fontSize: 13, fontWeight: 600, fill: "rgba(255,255,255,0.75)", textAnchor: "middle" };

  return (
    <FadeIn delay={0.1} className="md:col-span-full">
      <div className="grid gap-x-10 gap-y-6 rounded-3xl border border-white/10 bg-black/60 px-5 py-8 backdrop-blur-lg md:grid-cols-2 md:p-10" style={{ fontFamily: "var(--font-body)" }}>
        <div className="flex flex-col px-2 md:px-0">
          <div className="text-xs font-semibold md:text-sm" style={{ ...display, letterSpacing: "0.24em", color: GOLD }}>
            {explainer.eyebrow}
          </div>
          <Title className="mt-3 text-3xl font-extrabold text-white md:text-4xl" style={display}>
            {explainer.title}
          </Title>
          <div className="mt-6 min-h-[166px] md:min-h-[150px]" aria-live="polite">
            <p className="text-xl font-bold text-white" style={display}>{heading}</p>
            <p className="mt-2 leading-relaxed text-white/75">{text}</p>
          </div>
          <div className="mt-auto flex w-fit gap-1 rounded-full bg-white/10 p-1" role="group" aria-label="Choose the curve">
            <button type="button" aria-pressed={hasTrap} className={pill(hasTrap)} onClick={() => choose(true)}>With a trap</button>
            <button type="button" aria-pressed={!hasTrap} className={pill(!hasTrap)} onClick={() => choose(false)}>Without one</button>
          </div>
        </div>

        <div>
          <svg ref={box} className="block h-[300px] w-full select-none md:h-[380px]" style={{ touchAction: "pan-y" }}>
            <g ref={trapOnly} pointerEvents="none">
              <path ref={zone} fill="rgba(255,255,255,0.07)" />
              <path ref={tipLine} stroke={GOLD} strokeWidth="2" strokeDasharray="2 6" strokeLinecap="round" />
              <text ref={zoneLabel} {...label}><tspan x="0">The poverty</tspan><tspan x="0" dy="17">trap zone</tspan></text>
              <text ref={outLabel} {...label}>Outside the poverty trap</text>
              <text ref={tipLabel} {...label} fill={GOLD} textAnchor="start">Tipping point</text>
            </g>
            <path ref={axes} fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />
            <path ref={diagonal} stroke="rgba(255,255,255,0.55)" strokeWidth="1.5" strokeDasharray="6 6" />
            <text ref={sameLabel} {...label} fontSize={12} fontWeight={500}>No change</text>
            <text ref={xLabel} {...label}>Income today</text>
            <text ref={yLabel} {...label}>Income in the future</text>
            <path ref={curve} fill="none" stroke="#fff" strokeWidth="3" strokeLinejoin="round" />
            <path ref={trail} fill="none" stroke={GOLD} strokeWidth="1.75" strokeLinejoin="round" />
            <g
              ref={handle}
              role="slider"
              tabIndex={0}
              aria-label="This person's income today. Use the arrow keys to give aid."
              aria-valuemin={0}
              aria-valuemax={100}
              className="cursor-grab outline-none active:cursor-grabbing [&:focus-visible>circle]:stroke-white"
              style={{ touchAction: "none" }}
              onPointerDown={grab}
              onPointerMove={drag}
              onPointerUp={drop}
              onPointerCancel={drop}
              onKeyDown={keys}
            >
              <circle r={R + 10} fill="transparent" strokeWidth="2" />
              <g ref={ball}>
                <circle r={R} fill="#c6d838" />
                <path d={`M${-R * 0.72} ${-R * 0.69}Q${R * 0.05} 0 ${-R * 0.72} ${R * 0.69}M${R * 0.72} ${-R * 0.69}Q${-R * 0.05} 0 ${R * 0.72} ${R * 0.69}`} fill="none" stroke="#fff" strokeWidth="1.75" />
              </g>
              {!touched && (
                <path d={`M-12 ${-R - 14}h26m-7 -6l7 6l-7 6`} className="motion-safe:animate-pulse" pointerEvents="none" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              )}
            </g>
          </svg>
        </div>

        <div className="flex flex-col gap-5 border-t border-white/10 px-2 pt-5 md:col-span-2 md:min-h-[66px] md:flex-row md:items-start md:justify-between md:gap-10 md:px-0">
          <p className="max-w-3xl text-sm leading-relaxed text-white/70">{hasTrap ? explainer.notes.withTrap : explainer.notes.withoutTrap}</p>
          {explainer.link && !asPage && (
            <Link href={explainer.link.href} className="w-fit shrink-0 rounded-full bg-white/15 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/25">
              {explainer.link.label} →
            </Link>
          )}
        </div>
      </div>
    </FadeIn>
  );
}
