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
  photo: { src: "/me.jpg", alt: "Sébastien", caption: "that's me" },

  // The big button on the first screen (null hides it)
  // While 60 Seconds was on the site: { label: "Try the 60-second explainer", href: "/#60-seconds" }
  heroButton: null,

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
  // hidden: true takes a section off the site and out of the menu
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
      // The yellow highlighter goes over these, in this order. They must match the text exactly.
      highlights: ["fun and understandable for everyone", "six weekly seminars", "Development economics", "Poor Economics", "95.5%"],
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
          wide: true,
          color: "#ff9de2",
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
      // Short interactive explanations. The full articles are in posts.js.
      id: "60-seconds",
      hidden: true, // off the site for now; to bring it back, delete this line, the one in posts.js, and restore heroButton
      nav: "60 Seconds",
      title: "60 SECONDS",
      series: "ECONOMICS IN 60 SECONDS", // small gold label on the article pages
      intro: "Economics in 60 seconds: one question, one thing to play with, one minute to read.",
      explainer: {
        eyebrow: "POVERTY TRAPS",
        title: "Can aid end poverty?",
        link: { label: "Read the explanation", href: "/can-aid-end-poverty" }, // the article is in posts.js
        messages: {
          start: { heading: "Give some aid.", text: "This person is stuck on a low income. Drag the ball to the right, then let go." },
          faded: { heading: "Not quite enough.", text: "The aid covered today's needs, but it couldn't change tomorrow's income. Try giving more." },
          lasted: { heading: "That was enough.", text: "They could invest in school, health or a small business. Now each step pays for the next, without more aid." },
          open: { heading: "No trap here.", text: "Even a very low income grows on its own. Aid just speeds it up." },
        },
        notes: {
          withTrap: "Above the dashed line, income grows. Below it, income shrinks. If traps like this exist, one big push can do more than many small ones. Inspired by the book Poor Economics.",
          withoutTrap: "Here the curve starts above the dashed line, so nobody gets stuck. Which curve is closer to real life? That's a big part of the debate about aid.",
        },
      },
    },
    {
      id: "projects",
      nav: "Side-Projects",
      title: "SIDE-PROJECTS",
      intro: "Things I build in my spare time.",
      columns: 1,
      cards: [
        {
          eyebrow: "CURRENTLY WORKING ON",
          title: "A new web app",
          text: "Something I'm building right now. More here once it's ready.",
        },
      ],
    },
    {
      id: "books",
      nav: "Books",
      title: "BOOKS",
      columns: 1,
      // One big cover at a time. To add a book: put its cover in public/assets/books/ and copy a block.
      // open: the one shown first. glow: the background, light and dark colour (keep them deep, the text is white).
      // width and height: the size of the real book in decimetres (2.1 = 21 cm).
      // spine, color, ink and thickness were for the 3D shelf (Bookshelf.jsx), which is not shown now.
      books: [
        {
          status: "JUST FINISHED",
          title: "Contre l'oligarchie internationale",
          text: "Le Manifeste de Paris, a collective book initiated by Gabriel Zucman.",
          cover: "/assets/books/contre-l-oligarchie.jpg",
          spine: ["Contre l'oligarchie", "internationale"],
          color: "#f7f5f2", ink: "#cf1f33",
          height: 2, width: 1.47, thickness: 0.26,
          glow: ["#b3182c", "#560914"],
        },
        {
          status: "READING NOW",
          title: "Poor Economics",
          text: "Abhijit Banerjee and Esther Duflo.",
          cover: "/assets/books/poor-economics.jpg",
          color: "#f1e8d2", ink: "#2a2a2a",
          height: 2.1, width: 1.4, thickness: 0.34,
          glow: ["#2f62b5", "#112a5c"],
          open: true,
        },
        {
          status: "UP NEXT",
          title: "The Inner Game of Tennis",
          text: "W. Timothy Gallwey.",
          cover: "/assets/books/inner-game-of-tennis.jpg",
          color: "#dededc", ink: "#c9551f",
          height: 1.97, width: 1.3, thickness: 0.26,
          glow: ["#a5481a", "#4d2009"],
        },
      ],
      credit: { text: "Covers from Open Library", href: "https://openlibrary.org" },
    },
  ],

  // ── Featured block: a live embed (or image) beside some text. Set to null to hide. ──
  featured: null,

  // ── About me ──
  aboutTitle: "ABOUT ME",
  about: [
    "I'm Sébastien, a master's student in economics. I split my time between economics, tennis and building things on the web.",
    "In economics I'm a TA and I'm working on my master's thesis. On court I'm a ranked player, I coach as a J+S Moniteur, and I'm working toward my Entraîneur C.",
    "In between, I build things for the web, and right now I'm reading Poor Economics.",
  ],

  // ── The two big link cards near the bottom ──
  cta: [
    { href: "/#contact", eyebrow: "GET IN TOUCH", title: "SAY HELLO →", text: "Questions about tennis, economics or a project? Reach out." },
    { href: "https://github.com/SebTheCoder12345", eyebrow: "SEE THE CODE", eyebrowColor: "#ff9de2", hoverBorder: "rgba(255,157,226,0.5)", title: "GITHUB →", text: "Whatever I'm building next." },
  ],

  // ── Footer ──
  footerText: "Economics, tennis and side-projects.",
  email: "", // e.g. "you@example.com". It shows behind a "click to reveal" button.
  contactText: "Find me on GitHub.", // shown when email is empty
  footerNote: "",
};

SITE.sections = SITE.sections.filter((s) => !s.hidden);

export default SITE;
