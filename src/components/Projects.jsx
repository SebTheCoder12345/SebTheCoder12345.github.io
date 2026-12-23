import { FadeIn } from "./motion.jsx";
import useScene from "./useScene.js";

const loadSetup = () => import("./setupScene.js").then((m) => m.createSetup);

// The Side-Projects section: a 3D gaming setup at night, with the first card's text next to it.
export default function Projects({ section }) {
  const card = section.cards[0];
  const [stage, state] = useScene(loadSetup);

  return (
    <section id={section.id} className="f-section">
      <FadeIn>
        <div className={"g-panel" + state}>
          <div ref={stage} className="g-stage" aria-hidden="true" />
          <div className="g-txt">
            <h2>{section.title}</h2>
            <p>{section.intro}</p>
            <div className="f-eye">{card.eyebrow}</div>
            <h3>{card.title}</h3>
            <p>{card.text}</p>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
