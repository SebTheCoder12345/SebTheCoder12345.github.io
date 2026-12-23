import { useEffect } from "react";
import SITE from "../content.js";
import Background from "../components/Background.jsx";
import Nav from "../components/Nav.jsx";
import Hero from "../components/Hero.jsx";
import Marquee from "../components/Marquee.jsx";
import Section from "../components/Section.jsx";
import NightSky from "../components/NightSky.jsx";
import Tennis from "../components/Tennis.jsx";
import Economics from "../components/Economics.jsx";
import Projects from "../components/Projects.jsx";
import Books from "../components/Books.jsx";
import Featured from "../components/Featured.jsx";
import About from "../components/About.jsx";
import Cta from "../components/Cta.jsx";
import Footer from "../components/Footer.jsx";

// Sections with their own design. All the others use the standard cards.
const DESIGNS = { tennis: Tennis, economics: Economics, projects: Projects, books: Books };

// When the page opens at /#tennis etc., scroll there once everything has rendered.
function useHashScroll() {
  useEffect(() => {
    const hash = window.location.hash;
    if (!hash || hash.length < 2) return;
    const t = setTimeout(() => {
      document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({ behavior: "smooth" });
    }, 400);
    return () => clearTimeout(t);
  }, []);
}

export default function Home() {
  useHashScroll();
  return (
    <div className="min-h-screen relative">
      <Background />
      <NightSky target="tennis" />
      <div className="relative z-10">
        <Nav />
        <Hero />
        {SITE.marquee && <Marquee />}
        {(SITE.sections || []).map((s) => {
          const Design = DESIGNS[s.id] || Section;
          return <Design key={s.id} section={s} />;
        })}
        {SITE.featured && <Featured />}
        <About />
        {(SITE.cta || []).length ? <Cta /> : null}
        <Footer />
      </div>
    </div>
  );
}
