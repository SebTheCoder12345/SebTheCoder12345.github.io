import { useEffect } from "react";
import Background from "../components/Background.jsx";
import Nav from "../components/Nav.jsx";
import About from "../components/About.jsx";
import Footer from "../components/Footer.jsx";

export default function AboutPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <div className="min-h-screen relative">
      <Background />
      <div className="relative z-10">
        <Nav />
        <div className="pt-16 min-h-screen flex flex-col justify-center">
          <About showPhoto />
        </div>
        <Footer />
      </div>
    </div>
  );
}
