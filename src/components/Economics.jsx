import { useEffect, useRef, useState } from "react";
import SITE from "../content.js";

const NAME = SITE.name[0] + SITE.name.slice(1).toLowerCase();
// A cloud of points around a rising line: decoration, not real data. Always the same points.
const rnd = (i, k) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };
const POINTS = Array.from({ length: 108 }, (_, i) => {
  const x = 40 + rnd(i, 1) * 440, off = (rnd(i, 2) + rnd(i, 3) + rnd(i, 4) - 1.5) * 105;
  return [x + 8, Math.min(318, Math.max(16, 285 - (x - 40) * 0.53 + off)) * 0.82 + 4];
});
const STEPS = [0, 0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.5];

// Puts the highlighter on the first phrase from the section's "highlights" found in this text.
const Mark = ({ children: t, marks }) => {
  const k = marks.findIndex((m) => t.includes(m));
  if (k < 0) return t;
  const at = t.indexOf(marks[k]);
  return <>{t.slice(0, at)}<mark style={{ "--k": k }}>{marks[k]}</mark>{t.slice(at + marks[k].length)}</>;
};
const Part = ({ c, i, marks }) => (
  <article>
    <div className="p-eye">{c.eyebrow}</div><h3><span>{i + 1}</span>{c.title}</h3>
    {c.text && <p><Mark marks={marks}>{c.text}</Mark></p>}
    {c.list && <ul>{c.list.map((l) => <li key={l}><Mark marks={marks}>{l}</Mark></li>)}</ul>}
  </article>
);
const Plot = () => (
  <svg className="p-plot" viewBox="0 0 520 300" aria-hidden="true">
    <path d="M34 8V276H506M34 210h-7M34 143h-7M34 76h-7M152 276v7M270 276v7M388 276v7" fill="none" stroke="currentColor" strokeWidth="1.6" />
    {POINTS.map(([x, y], k) => <circle key={k} cx={x} cy={y} r="4" fill="none" stroke="currentColor" strokeWidth="1.5" />)}
    <path d="M48 238L488 46" stroke="#8c2f2f" strokeWidth="2.6" />
  </svg>
);

// The Economics section: a research paper. A highlighter goes over a few phrases once it is on screen.
export default function Economics({ section: E }) {
  const marks = E.highlights || [];
  const part = (c, i) => <Part key={i} c={c} i={i} marks={marks} />;
  const [go, setGo] = useState(false), box = useRef();
  useEffect(() => {
    const w = new IntersectionObserver(([e]) => {
      if (e.intersectionRatio >= 0.35 || e.intersectionRect.height > innerHeight * 0.45) { setGo(true); w.disconnect(); }
    }, { threshold: STEPS });
    w.observe(box.current);
    return () => w.disconnect();
  }, []);
  return (
    <section id={E.id} className="f-section">
      <div ref={box} className={"paper" + (go ? " go" : "")}>
        <header><h2>{E.title}</h2><div className="p-by">{NAME}</div><p className="p-abs"><Mark marks={marks}>{E.intro}</Mark></p></header>
        <div className="p-cols"><div>{E.cards.slice(0, 3).map(part)}</div><div><Plot />{E.cards.slice(3).map((c, i) => part(c, i + 3))}</div></div>
      </div>
    </section>
  );
}
