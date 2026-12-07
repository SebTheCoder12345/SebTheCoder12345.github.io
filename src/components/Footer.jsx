import { useRef, useState } from "react";
import { motion } from "framer-motion";
import SITE from "../content.js";
import { LINKS } from "./icons.js";
import { FadeIn, useSectionScroll, TEXT_SHADOW, GOLD } from "./motion.jsx";

const BODY = { fontFamily: "var(--font-body)", textShadow: TEXT_SHADOW };

// Hides the email address until clicked.
function EmailReveal() {
  const [shown, setShown] = useState(false);
  return (
    <motion.button
      onClick={() => setShown(!shown)}
      className="inline-block font-semibold text-lg transition-colors cursor-pointer hover:text-white"
      style={{ ...BODY, color: GOLD }}
      whileHover={{ scale: 1.05 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      {shown ? (
        <motion.a
          href={"mailto:" + SITE.email}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          onClick={(e) => e.stopPropagation()}
        >
          {SITE.email}
        </motion.a>
      ) : (
        <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
          [click to reveal]
        </motion.span>
      )}
    </motion.button>
  );
}

export default function Footer() {
  const ref = useRef(null);
  const { opacity, y } = useSectionScroll(ref);

  return (
    <footer ref={ref} id="contact" style={{ scrollMarginTop: "64px" }} className="relative py-20">
      <motion.div className="relative z-10 mx-4" style={{ opacity, y }}>
        <div
          className="backdrop-blur-lg bg-black/45 rounded-3xl border border-white/10"
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "32px 32px 24px",
            display: "grid",
            gridTemplateColumns: "minmax(0, 1.5fr) minmax(0, 1fr)",
            columnGap: "48px",
            alignItems: "flex-start",
          }}
        >
          <FadeIn>
            <div>
              <h3
                className="font-bold text-3xl text-white mb-4 leading-tight"
                style={{
                  fontFamily: "var(--font-display-primary)",
                  letterSpacing: "0.02em",
                  textShadow: "0 4px 12px rgba(0,0,0,0.45)",
                }}
              >
                {SITE.name}
              </h3>
              <p className="text-white/70 font-medium leading-relaxed mb-4" style={BODY}>
                {SITE.footerText}
              </p>
              <div className="flex items-center gap-4 mb-4">
                {LINKS.map(({ name, href, Icon }) => (
                  <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={name}
                    className="text-white/60 hover:text-[#ffd98e] transition-colors"
                  >
                    <Icon className="w-[18px] h-[18px]" />
                  </a>
                ))}
              </div>
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div>
              <h4
                className="font-bold text-lg text-white mb-4 leading-tight"
                style={{
                  fontFamily: "var(--font-display-secondary)",
                  letterSpacing: "0.02em",
                  textShadow: "0 3px 10px rgba(0,0,0,0.45)",
                }}
              >
                CONTACT
              </h4>
              {SITE.email ? (
                <EmailReveal />
              ) : (
                <p className="text-white/70 font-medium leading-relaxed" style={BODY}>
                  {SITE.contactText}
                </p>
              )}
              <p className="text-white/60 font-medium text-sm mt-4 leading-relaxed" style={BODY}>
                {SITE.footerNote}
              </p>
            </div>
          </FadeIn>
        </div>
      </motion.div>
    </footer>
  );
}
