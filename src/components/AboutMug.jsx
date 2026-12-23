import { useState } from "react";
import SITE from "../content.js";
import { LINKS } from "./icons.js";
import { FadeIn } from "./motion.jsx";
import useScene from "./useScene.js";

const loadMug = () => import("./mugScene.js").then((m) => m.createMug);

// The end of the home page: About me and Contact together, next to a steaming 3D mug.
export default function AboutMug() {
  const [stage, state] = useScene(loadMug);
  const [emailShown, setEmailShown] = useState(false);

  return (
    <section id="about" className="f-section">
      <FadeIn>
        <div className={"g-panel m-panel" + state}>
          <div ref={stage} className="g-stage" aria-hidden="true" />
          <div className="g-txt">
            <h2>{SITE.aboutTitle}</h2>
            {SITE.about.map((p) => <p key={p}>{p}</p>)}
            <div id="contact" className="m-contact">
              <div className="f-eye">CONTACT</div>
              {SITE.email && (emailShown
                ? <a href={"mailto:" + SITE.email}>{SITE.email}</a>
                : <button onClick={() => setEmailShown(true)}>Show my email</button>)}
              {LINKS.map(({ name, href, Icon }) => (
                <a key={name} href={href} target="_blank" rel="noopener noreferrer">
                  <Icon aria-hidden="true" />Find me on {name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
