import { useState } from "react";
import { Link } from "wouter";
import SITE from "../content.js";
import { LINKS } from "./icons.js";

// Menu and close icons, drawn the same way as in the original (newer lucide versions changed them).
const iconProps = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};
const Menu = ({ className }) => (
  <svg {...iconProps} className={className}>
    <line x1="4" x2="20" y1="12" y2="12" />
    <line x1="4" x2="20" y1="6" y2="6" />
    <line x1="4" x2="20" y1="18" y2="18" />
  </svg>
);
const X = ({ className }) => (
  <svg {...iconProps} className={className}>
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </svg>
);

const LINK_STYLE = { fontFamily: "var(--font-body)", textShadow: "0 2px 6px rgba(0,0,0,0.35)" };
const CONTACT_STYLE = {
  fontFamily: "var(--font-body)",
  background: "linear-gradient(135deg, #ffd98e, #ffb84d)",
  color: "#241a05",
  boxShadow: "0 4px 18px rgba(255,190,80,0.35)",
};
const MENU_BUTTON =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium " +
  "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/40 [&_svg]:pointer-events-none " +
  "[&_svg]:size-4 [&_svg]:shrink-0 border border-transparent h-9 w-9 lg:hidden text-white hover:text-white";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const sections = SITE.sections || [];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/40 backdrop-blur-md border-b border-white/10 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link
            href="/"
            className="font-bold text-2xl text-white"
            style={{
              fontFamily: "var(--font-display-primary)",
              letterSpacing: "0.02em",
              textShadow: "0 3px 10px rgba(0,0,0,0.45)",
            }}
          >
            {SITE.name}
          </Link>

          <div className="hidden lg:flex items-center gap-6">
            {sections.map((s) => (
              <a
                key={s.id}
                href={"/#" + s.id}
                className="text-white/80 hover:text-[#ffd98e] font-semibold transition-colors"
                style={LINK_STYLE}
              >
                {s.nav || s.title}
              </a>
            ))}
            <a
              href="/#contact"
              className="font-bold px-5 py-2 rounded-full transition-transform hover:scale-105"
              style={CONTACT_STYLE}
            >
              Contact
            </a>
          </div>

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

          <button className={MENU_BUTTON} onClick={() => setOpen(!open)} aria-label="Menu">
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden bg-black/40 backdrop-blur-md border-t border-white/10">
          <div className="px-4 py-6 space-y-4">
            {sections.map((s) => (
              <a
                key={s.id}
                href={"/#" + s.id}
                onClick={() => setOpen(false)}
                className="block w-full text-left py-2 text-white/80 hover:text-[#ffd98e] font-semibold transition-colors"
                style={LINK_STYLE}
              >
                {s.nav || s.title}
              </a>
            ))}
            <a
              href="/#contact"
              onClick={() => setOpen(false)}
              className="inline-block font-bold px-5 py-2 rounded-full"
              style={CONTACT_STYLE}
            >
              Contact
            </a>
            <div className="flex items-center gap-6 pt-4 border-t border-white/20">
              {LINKS.map(({ name, href, Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  className="text-white/70 hover:text-white transition-colors drop-shadow-md"
                >
                  <Icon className="w-6 h-6" />
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
