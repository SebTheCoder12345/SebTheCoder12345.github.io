import SITE from "../content.js";
import { LINKS } from "./icons.js";
import { FadeIn } from "./motion.jsx";

// The first screen: name card, main button, links and the photo.
export default function Hero() {
  const { photo, heroButton } = SITE;
  // Glide to a section of this page instead of jumping.
  const glide = (e) => {
    const target = heroButton.href.startsWith("/#") && document.getElementById(heroButton.href.slice(2));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth" });
    history.replaceState(null, "", heroButton.href.slice(1));
  };

  return (
    <section className="f-hero">
      <FadeIn className="w-full flex justify-center">
        <div className="f-card">
          {photo && (
            <figure className="f-photo">
              <img src={photo.src} alt={photo.alt || ""} />
              <figcaption>{photo.caption}</figcaption>
            </figure>
          )}
          <div className="f-tag">{SITE.tagline}</div>
          <h1 className="f-name">{SITE.name}</h1>
          {/* one sentence per line on a laptop */}
          <p className="f-intro">{SITE.intro.split(". ").map((s, i, all) => <span key={i}>{s}{i < all.length - 1 ? ". " : ""}</span>)}</p>
          <div className="f-actions">
            {heroButton && <a className="f-btn" href={heroButton.href} onClick={glide}>{heroButton.label}</a>}
            {LINKS.map(({ name, href, Icon }) => (
              <a key={name} className="f-icon" href={href} aria-label={name} target="_blank" rel="noopener noreferrer">
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
