// ─────────────────────────────────────────────────────────────
//  YOUR CONTENT. Edit this file, save, and reload the page.
//  Everything on the site (name, sections, cards, links) comes from here.
// ─────────────────────────────────────────────────────────────

const SITE = {
  // Browser tab title and search description
  title: "Sébastien – Economics, Tennis & Side-Projects",
  description: "Sébastien's corner of the internet: a master's in economics, competitive tennis, side-projects and books.",

  // Background video behind the whole site (an .mp4 in public/assets/).
  // Current: "Lake and mountains under clouds" by Nicky Pe on Pexels (free licence),
  // cut to an 18-second seamless loop. Set to null for a plain dark background.
  background: "/assets/lake-loop.mp4",

  // ── Hero (top of the home page) ──
  name: "SÉBASTIEN",
  tagline: "ECONOMICS · TENNIS · CODE",
  intro: "Master's student in economics and TA. I play tennis and build things for the web.",

  // Optional photo: put an image in the public/ folder and fill this in, e.g.
  // photo: { src: "/me.jpg", alt: "Sébastien on court", caption: "match point" },
  photo: null,

  // The small pills under the hero card
  stats: [
    { value: "1", label: "live web app", href: "/#projects" },
  ],

  // Social links (nav, hero buttons, footer).
  // Names with icons: GitHub, LinkedIn, X, YouTube, Instagram, TikTok
  links: [
    { name: "GitHub", href: "https://github.com/SebTheCoder12345" },
  ],

  // The scrolling strip under the hero (set to null to hide it)
  marquee: {
    title: "What I spend my time on",
    items: [
      "MICROECONOMICS", "COMPETITIVE TENNIS", "ECONOMETRICS", "DEVELOPMENT ECONOMICS",
      "J+S COACHING", "WEB APPS", "MENTAL GAME", "BOOKS",
    ],
  },

  // ── Sections. Each one gets a nav link and a block on the home page. ──
  // Card fields: eyebrow (small gold label), title, text, list (bullet points),
  // href (makes the card a link), linkLabel, color (accent, e.g. "#ff9de2"), wide (spans the whole row)
  // columns: 2 (default) or 3
  sections: [
    {
      id: "tennis",
      nav: "Tennis",
      title: "TENNIS",
      intro: "I'm a ranked player first. I also coach as a J+S Moniteur, and I'm working toward the Entraîneur C qualification.",
      cards: [
        {
          eyebrow: "PLAYING",
          title: "Ranked player",
          text: "I play competitively on the Swiss Tennis ranking.",
        },
        {
          eyebrow: "COACHING",
          title: "Moniteur J+S",
          text: "I coach as a Jeunesse+Sport monitor, and I'm working toward the next step: the Entraîneur C qualification.",
          color: "#ff9de2",
        },
        {
          eyebrow: "THE MENTAL GAME",
          title: "Mindset first",
          text: "My next read is The Inner Game of Tennis (W. Timothy Gallwey).",
          color: "#ff9de2",
        },
      ],
    },
    {
      id: "economics",
      nav: "Economics",
      title: "ECONOMICS",
      intro: "Second-year master's student in economics. First time as a TA, and working on my thesis. Beyond all that, I'm trying to make economics fun and understandable for everyone.",
      cards: [
        {
          eyebrow: "TEACHING",
          title: "Teaching assistant",
          text: "My first time as a TA: six weekly seminars (TPs) this semester.",
        },
        {
          eyebrow: "RESEARCH",
          title: "Master's thesis",
          text: "Collecting papers, methods and ideas as I go. More here soon.",
          color: "#ff9de2",
        },
        {
          eyebrow: "INTERESTS",
          title: "Development & data",
          text: "Development economics, and the econometrics to test the ideas. I'm currently reading:",
          list: ["Poor Economics (Banerjee & Duflo)"],
          color: "#ff9de2",
        },
        {
          eyebrow: "THE STUDENTS",
          title: "Questions welcome",
          text: "I keep a running list of the questions students ask, so each seminar gets clearer than the last.",
        },
        {
          eyebrow: "LEARNING",
          title: "Certificates & courses",
          list: [
            "Data Visualization & Transformation with R: Duke University (Coursera), completed December 2026 with 95.5%",
            "AI Cybersecurity and Governance: Columbia Engineering Executive Education (Columbia+), completed November 2026",
          ],
          wide: true, // spans the whole row
          color: "#ff9de2",
        },
      ],
    },
    {
      id: "projects",
      nav: "Side-Projects",
      title: "SIDE-PROJECTS",
      intro: "Things I build in my spare time.",
      columns: 1,
      cards: [
        {
          eyebrow: "LIVE · WEB APP",
          title: "Raststop",
          text: "Finds the best motorway stop on your route, on your side of the road: food, fast charging, playgrounds, opening hours when you arrive, and hotels for the night. Covers Switzerland and eight neighbouring countries.",
          href: "https://raststop.vercel.app",
          linkLabel: "Open Raststop ↗",
        },
      ],
    },
    {
      id: "books",
      nav: "Books",
      title: "BOOKS",
      intro: "What I'm reading right now.",
      columns: 1,
      cards: [
        {
          eyebrow: "CURRENTLY READING",
          title: "Poor Economics",
          text: "by Abhijit Banerjee & Esther Duflo.",
        },
      ],
    },
  ],

  // ── Featured block: a live embed (or image) beside some text. Set to null to hide. ──
  featured: {
    eyebrow: "FEATURED",
    title: "Raststop",
    image: "/assets/raststop.jpg", // or embed: "https://..." for a live page (Raststop blocks embedding)
    paragraphs: [
      "Tell it where you're going and what you need, like a McDonald's, a fast charger or a playground, and it picks the right stop on your side of the motorway.",
      "It checks opening hours for when you'll actually get there, and finds hotels near the exits on long drives.",
    ],
    link: { href: "https://raststop.vercel.app", label: "Open Raststop ↗" },
  },

  // ── About me ──
  aboutTitle: "ABOUT ME",
  about: [
    "I'm Sébastien, a master's student in economics. I split my time between economics, tennis and building things on the web.",
    "In economics I'm a TA and I'm working on my master's thesis. On court I'm a ranked player, I coach as a J+S Moniteur, and I'm working toward my Entraîneur C.",
    "In between, I build side-projects like Raststop, and right now I'm reading Poor Economics.",
  ],

  // ── The two big link cards near the bottom ──
  cta: [
    { href: "/#contact", eyebrow: "GET IN TOUCH", title: "SAY HELLO →", text: "Questions about tennis, economics or a project? Reach out." },
    { href: "https://github.com/SebTheCoder12345", eyebrow: "SEE THE CODE", eyebrowColor: "#ff9de2", hoverBorder: "rgba(255,157,226,0.5)", title: "GITHUB →", text: "Raststop and whatever I'm building next." },
  ],

  // ── Footer ──
  footerText: "Economics, tennis and side-projects.",
  email: "", // e.g. "you@example.com". It shows behind a "click to reveal" button.
  contactText: "Find me on GitHub.", // shown when email is empty
  footerNote: "",
};

export default SITE;
