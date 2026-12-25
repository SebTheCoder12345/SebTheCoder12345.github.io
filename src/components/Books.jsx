import { useEffect, useRef, useState } from "react";
import { FadeIn } from "./motion.jsx";

const Cover = ({ book, alt = "" }) => (
  <img src={book.cover} alt={alt} style={{ aspectRatio: `${book.width}/${book.height}` }} />
);

// The Books section: one big cover that tilts with the mouse, on a background in that book's colour.
// The small covers pick the book. From 7 books on they get a row of their own that you can swipe.
export default function Books({ section }) {
  const { books, credit } = section;
  const [on, setOn] = useState(() => Math.max(0, books.findIndex((b) => b.open)));
  const panel = useRef(null), row = useRef(null), moved = useRef(false);
  const book = books[on];

  const tilt = (e) => {
    if (e.pointerType !== "mouse") return;
    const r = panel.current.getBoundingClientRect();
    panel.current.style.setProperty("--x", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    panel.current.style.setProperty("--y", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
  };
  const rest = () => ["--x", "--y"].forEach((v) => panel.current.style.setProperty(v, 0));

  // Keep the picked small cover in view, without moving the page itself
  useEffect(() => {
    const el = row.current, b = el.children[on];
    el.scrollTo({ left: b.offsetLeft - (el.clientWidth - b.offsetWidth) / 2, behavior: moved.current ? "smooth" : "auto" });
    moved.current = true;
  }, [on]);

  // The lake behind takes the colour of the open book (.dim in look.css)
  useEffect(() => { document.documentElement.style.setProperty("--book", book.glow[0]); }, [book]);

  return (
    <section id={section.id} className="f-section">
      <FadeIn>
        <div ref={panel} className={"b-panel" + (books.length > 6 ? " many" : "")} onPointerMove={tilt} onPointerLeave={rest}>
          {books.map((b, i) => (
            <div key={b.title} className={"b-wash" + (i === on ? " on" : "")} style={{ background: `radial-gradient(90% 120% at 28% 40%, ${b.glow[0]}, ${b.glow[1]})` }} />
          ))}
          <div className="b-big" key={on}><div><Cover book={book} alt={"Cover of " + book.title} /></div></div>
          <div className="b-txt">
            <h2>{section.title}</h2>
            <div className="b-info" aria-live="polite">
              <div className="f-eye">{book.status}</div>
              <h3>{book.title}</h3>
              <p>{book.text}</p>
              {book.opinion && <p className="b-op">“{book.opinion}”</p>}
            </div>
          </div>
          <div className="b-row" ref={row}>
            {books.map((b, i) => (
              <button key={b.title} type="button" aria-label={b.title} aria-pressed={i === on} onClick={() => setOn(i)}><Cover book={b} /></button>
            ))}
          </div>
          {credit && <a className="b-credit" href={credit.href} target="_blank" rel="noopener noreferrer">{credit.text}</a>}
        </div>
      </FadeIn>
    </section>
  );
}
