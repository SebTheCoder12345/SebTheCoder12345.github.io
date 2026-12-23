import { useEffect } from "react";
import SITE from "../content.js";
import Background from "../components/Background.jsx";
import Nav from "../components/Nav.jsx";
import Footer from "../components/Footer.jsx";
import PovertyTrap from "../components/PovertyTrap.jsx";
import { FadeIn, GOLD } from "../components/motion.jsx";

const DISPLAY = { fontFamily: "var(--font-display-primary)" };
const home = SITE.sections.find((s) => s.explainer); // the section of the home page the articles belong to

// One "Economics in 60 seconds" article: the interactive card, then the text from posts.js.
export default function PostPage({ post }) {
  useEffect(() => {
    window.scrollTo(0, 0);
    const about = document.querySelector('meta[name="description"]');
    document.title = `${post.title} – Sébastien`;
    about?.setAttribute("content", post.description);
    return () => {
      document.title = SITE.title;
      about?.setAttribute("content", SITE.description || "");
    };
  }, [post]);

  return (
    <div className="min-h-screen relative">
      <Background />
      <div className="relative z-10">
        <Nav />
        <main className="mx-auto max-w-7xl px-4 pb-12 pt-24 sm:px-6 lg:px-8" style={{ fontFamily: "var(--font-body)" }}>
          <a href={"/#" + (home?.id ?? "")} className="mb-4 inline-block rounded-full bg-black/45 px-4 py-2 text-sm font-semibold text-white/80 backdrop-blur-lg transition-colors hover:text-white">
            ← {home?.nav ?? "Home"}
          </a>
          {home && <PovertyTrap explainer={{ ...home.explainer, eyebrow: home.series }} asPage />}

          <FadeIn delay={0.15}>
            <article className="mx-auto mt-6 max-w-3xl rounded-3xl border border-white/10 bg-black/60 px-7 py-9 backdrop-blur-lg md:px-12 md:py-12">
              <p className="text-sm text-white/65">
                By Sébastien · {post.date} · {post.readingTime}
              </p>
              <p className="mt-5 text-xl leading-relaxed text-white md:text-2xl md:leading-relaxed">{post.intro}</p>
              {post.sections.map((s) => (
                <section key={s.heading} className="mt-9">
                  <h2 className="text-xl font-bold text-white md:text-2xl" style={DISPLAY}>{s.heading}</h2>
                  <p className="mt-3 text-lg leading-relaxed text-white/85">{s.text}</p>
                </section>
              ))}
              <div className="mt-10 border-t border-white/15 pt-7">
                <h2 className="text-lg font-bold text-white" style={DISPLAY}>Where this comes from</h2>
                <ul className="mt-3 space-y-3">
                  {post.readMore.map((r) => (
                    <li key={r.label} className="leading-relaxed text-white/70">
                      {r.href ? (
                        <a href={r.href} target="_blank" rel="noopener noreferrer" className="font-semibold underline decoration-white/30 underline-offset-4 hover:decoration-white" style={{ color: GOLD }}>
                          {r.label}
                        </a>
                      ) : (
                        <span className="font-semibold text-white">{r.label}</span>
                      )}
                      <span className="block text-base">{r.detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </FadeIn>
        </main>
        <Footer />
      </div>
    </div>
  );
}
