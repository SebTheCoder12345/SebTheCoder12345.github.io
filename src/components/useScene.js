import { useEffect, useRef, useState } from "react";

// Scenes are prepared one at a time, in quiet moments after the page has loaded,
// so that building one never interrupts the scrolling.
const quiet = () => new Promise((go) => (window.requestIdleCallback ? requestIdleCallback(go, { timeout: 2000 }) : setTimeout(go, 200)));
const loaded = new Promise((go) => {
  const soon = () => setTimeout(go, 600); // first let the first screen appear
  if (document.readyState === "complete") soon();
  else window.addEventListener("load", soon, { once: true });
});
let queue = loaded;

// Loads a 3D scene shortly after the page, or at once when its section gets close.
// load: returns a promise of the function that draws into the stage and returns a clean-up function
// (its .ready promise tells when the graphics card is done preparing).
// state is "" while loading, " ready" once it runs, " flat" if 3D can't run (the text then shows on its own).
export default function useScene(load) {
  const stage = useRef(null);
  const [state, setState] = useState("");

  useEffect(() => {
    const el = stage.current;
    let cancelled = false, started, dispose;
    const start = () => (started ??= (async () => {
      nearby.disconnect();
      try {
        const create = await load();
        await quiet();
        if (cancelled) return;
        dispose = create(el);
        await dispose.ready;
        if (!cancelled) setState(" ready");
      } catch (error) {
        console.warn("3D scene unavailable, showing the text only.", error);
        if (!cancelled) setState(" flat");
      }
    })());
    const nearby = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) start(); }, { rootMargin: "800px" });
    nearby.observe(el);
    queue = queue.then(quiet).then(() => { if (!cancelled) return start(); });
    return () => {
      cancelled = true;
      nearby.disconnect();
      dispose?.();
    };
  }, [load]);

  return [stage, state];
}
