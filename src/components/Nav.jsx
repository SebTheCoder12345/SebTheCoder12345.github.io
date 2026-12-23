import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "wouter";
import SITE from "../content.js";
import { LINKS } from "./icons.js";

const CONTACT_STYLE = {
  background: "linear-gradient(135deg, #d8b4fe, #a78bfa)",
  color: "#1e1033",
  boxShadow: "0 4px 14px rgba(167,139,250,0.35)",
};
const LOGO_STYLE = {
  fontFamily: "var(--font-display-primary)",
  letterSpacing: "0.02em",
  textShadow: "0 3px 10px rgba(0,0,0,0.45)",
};

// Which tab is "current": the last section whose top has passed under the menu bar.
// At the very top that's Home; at the very bottom it's Contact (the footer).
// About has no tab, so nothing is highlighted there.
function useActiveTab(ids, enabled) {
  const [active, setActive] = useState(enabled ? "top" : null);
  useEffect(() => {
    if (!enabled) {
      setActive(null);
      return;
    }
    const update = () => {
      const doc = document.documentElement;
      if (window.innerHeight + window.scrollY >= doc.scrollHeight - 4) return setActive("contact");
      let current = "top";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 120) current = id;
      }
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [ids.join(","), enabled]);
  return active;
}

export default function Nav() {
  const sections = SITE.sections || [];
  const [location] = useLocation();
  const onHome = location === "/";

  // Menu tabs: Home, every section, Contact.
  const tabs = [
    { id: "top", label: "Home", href: "/" },
    ...sections.map((s) => ({ id: s.id, label: s.nav || s.title, href: "/#" + s.id })),
    { id: "contact", label: "Contact", href: "/#contact" },
  ];
  const active = useActiveTab([...sections.map((s) => s.id), "about", "contact"], onHome);

  // Keep the current tab visible in the strip when it scrolls sideways.
  const stripRef = useRef(null);
  useEffect(() => {
    stripRef.current
      ?.querySelector('[data-active="true"]')
      ?.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
  }, [active]);

  // On the home page, glide to the section instead of jumping.
  const goTo = (e, id) => {
    if (!onHome) return; // from /about the link loads the home page at that section
    e.preventDefault();
    if (id === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      history.replaceState(null, "", "/");
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      history.replaceState(null, "", "#" + id);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[rgba(10,22,46,0.78)] backdrop-blur-md border-b border-white/10 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-3">
          <Link
            href="/"
            onClick={(e) => goTo(e, "top")}
            className="shrink-0 font-bold text-xl lg:text-2xl text-white"
            style={LOGO_STYLE}
          >
            {SITE.name}
          </Link>

          {/* Pill tabs at every size; the current one is highlighted, Contact is purple.
              On a phone they slide sideways if they don't all fit. */}
          <div
            ref={stripRef}
            className="nav-tabs flex min-w-0 items-center gap-1 lg:gap-2 overflow-x-auto whitespace-nowrap scrollbar-hide"
            style={{ touchAction: "manipulation" }}
          >
            {tabs.map((t) => {
              const isActive = active === t.id;
              const isContact = t.id === "contact";
              const look = isContact
                ? `font-bold hover:scale-105 ${isActive ? "ring-2 ring-white/70" : ""}`
                : isActive
                  ? "bg-white/20 text-white"
                  : "text-white/50 hover:text-white/80";
              return (
                <a
                  key={t.id}
                  href={t.href}
                  onClick={(e) => goTo(e, t.id)}
                  data-active={isActive}
                  className={`shrink-0 px-2.5 py-1 lg:px-4 lg:py-1.5 text-xs lg:text-sm font-semibold rounded-full transition-all duration-200 ${look}`}
                  style={{ fontFamily: "var(--font-display-secondary)", ...(isContact ? CONTACT_STYLE : {}) }}
                >
                  {t.label}
                </a>
              );
            })}
          </div>

          {/* Laptop and up: social icons on the right */}
          <div className="hidden lg:flex items-center gap-4">
            {LINKS.map(({ name, href, Icon }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
                className="text-white/70 hover:text-white transition-colors drop-shadow-md"
              >
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
