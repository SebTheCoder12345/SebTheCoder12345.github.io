import { useEffect, useRef, useState } from "react";

// Loads a 3D scene when its section gets close.
// load: returns a promise of the function that draws into the stage and returns a clean-up function.
// state is "" while loading, " ready" once it runs, " flat" if 3D can't run (the text then shows on its own).
export default function useScene(load) {
  const stage = useRef(null);
  const [state, setState] = useState("");

  useEffect(() => {
    const el = stage.current;
    let cancelled = false, dispose;
    const nearby = new IntersectionObserver(async ([entry]) => {
      if (!entry.isIntersecting) return;
      nearby.disconnect();
      try {
        const create = await load();
        if (cancelled) return;
        dispose = create(el);
        setState(" ready");
      } catch (error) {
        console.warn("3D scene unavailable, showing the text only.", error);
        if (!cancelled) setState(" flat");
      }
    }, { rootMargin: "800px" });
    nearby.observe(el);
    return () => {
      cancelled = true;
      nearby.disconnect();
      dispose?.();
    };
  }, [load]);

  return [stage, state];
}
