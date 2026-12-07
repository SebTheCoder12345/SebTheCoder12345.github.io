// ─────────────────────────────────────────────────────────────
//  YOUR CONTENT. Edit this file, save, and reload the page.
//  Everything on the site (name, sections, cards, links) comes from here.
// ─────────────────────────────────────────────────────────────

const SITE = {
  // Browser tab title and search description
  title: "Seb – Economics, Tennis & Side-Projects",
  description: "Seb's corner of the internet: economics teaching, tennis coaching, side-projects and books.",

  // Background video behind the whole site (an .mp4 in public/assets/).
  // Current: "Lake and mountains under clouds" by Nicky Pe on Pexels (free licence),
  // cut to an 18-second seamless loop. Set to null for a plain dark background.
  background: "/assets/lake-loop.mp4",

  // ── Hero (top of the home page) ──
  name: "SEB",
  tagline: "ECONOMICS · TENNIS · CODE",
  intro: "I teach microeconomics, coach tennis and build side-projects for the web. I read about all three.",

  // Optional photo: put an image in the public/ folder and fill this in, e.g.
  // photo: { src: "/me.jpg", alt: "Seb on court", caption: "match point" },
  photo: null,

  // The small pills under the hero card
  stats: [
    { value: "6", label: "micro seminars", href: "/#economics" },
    { value: "2", label: "live side-projects", href: "/#projects" },
    { value: "18", label: "books on the shelf", href: "/#books" },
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
      "MICROECONOMICS", "TENNIS COACHING", "ECONOMETRICS", "DEVELOPMENT ECONOMICS",
      "THREE.JS", "WEB APPS", "MENTAL GAME", "BOOKS",
    ],
  },

  // ── Sections. Each one gets a nav link and a block on the home page. ──
  // Card fields: eyebrow (small gold label), title, text, list (bullet points),
  // href (makes the card a link), linkLabel, color (accent, e.g. "#ff9de2")
  // columns: 2 (default) or 3
  sections: [
    {
      id: "tennis",
      nav: "Tennis",
      title: "TENNIS",
      intro: "On court I coach players and plan sessions. Off court I'm working through the Entraîneur C coaching qualification.",
      cards: [
        {
          eyebrow: "COACHING",
          title: "Players & sessions",
          text: "Planning sessions, following my players and building up a library of drills I can reuse.",
        },
        {
          eyebrow: "QUALIFICATION",
          title: "Entraîneur C",
          text: "Working toward the Entraîneur C coaching certificate.",
          color: "#ff9de2",
        },
        {
          eyebrow: "THE MENTAL GAME",
          title: "Mindset first",
          text: "The mental side matters as much as the strokes. My reading path:",
          list: ["Mindset (Carol Dweck)", "USTA Mental Skills and Drills Handbook", "Relentless (Tim Grover)"],
          color: "#ff9de2",
        },
        {
          eyebrow: "THE BODY",
          title: "Train like a player",
          text: "Strength, movement and injury prevention for tennis:",
          list: ["Tennis Anatomy (Roetert & Kovacs)", "Tennis Training (Kovacs & Chandler)"],
        },
      ],
    },
    {
      id: "economics",
      nav: "Economics",
      title: "ECONOMICS",
      intro: "I lead the weekly seminars (TPs) for Introduction to Microeconomics, and I'm working on my thesis.",
      cards: [
        {
          eyebrow: "TEACHING",
          title: "Intro to Microeconomics",
          text: "Six seminars this semester:",
          list: [
            "TP1: Methodology, elasticity",
            "TP2: Technology & production costs, supply",
            "TP3: Equilibrium and surplus",
            "TP4: Welfare, policy, price discrimination, monopoly",
            "TP5: Oligopoly, game theory & Nash, public goods",
            "TP6: Externalities, information asymmetry",
          ],
        },
        {
          eyebrow: "RESEARCH",
          title: "Thesis in progress",
          text: "Collecting papers, methods and ideas as I go. More here soon.",
          color: "#ff9de2",
        },
        {
          eyebrow: "INTERESTS",
          title: "Development & data",
          text: "Development economics, and the econometrics to test the ideas:",
          list: ["Poor Economics (Banerjee & Duflo)", "Freakonomics & Think Like a Freak", "Econometrics for Dummies"],
          color: "#ff9de2",
        },
        {
          eyebrow: "THE STUDENTS",
          title: "Questions welcome",
          text: "I keep a running list of the questions students ask, so each seminar gets clearer than the last.",
        },
      ],
    },
    {
      id: "projects",
      nav: "Side-Projects",
      title: "SIDE-PROJECTS",
      intro: "Things I build in my spare time.",
      cards: [
        {
          eyebrow: "LIVE · WEB APP",
          title: "Raststop",
          text: "Find motorway rest stops along your route: what's open, where to eat at night, and playgrounds for the kids.",
          href: "https://raststop.vercel.app",
          linkLabel: "Open Raststop ↗",
        },
        {
          eyebrow: "LIVE · THREE.JS",
          title: "Geneva 3D",
          text: "An explorable 3D recreation of Geneva's waterfront (the Rade, Jardin Anglais, Pont du Mont-Blanc and the Jet d'Eau), built from swisstopo and OpenStreetMap data.",
          href: "https://sebthecoder12345.github.io/geneva/",
          linkLabel: "Explore Geneva 3D ↗",
          color: "#ff9de2",
        },
        {
          eyebrow: "IN THE WORKS",
          title: "Roblox",
          text: "A Roblox game, in progress.",
          color: "#ff9de2",
        },
        {
          eyebrow: "IN THE WORKS",
          title: "My Mobility",
          text: "Another project on the go.",
        },
      ],
    },
    {
      id: "books",
      nav: "Books",
      title: "BOOKS",
      intro: "18 books across economics, tennis, habits, mindset, sleep and security.",
      columns: 3,
      cards: [
        {
          eyebrow: "ECONOMICS",
          title: "Think like an economist",
          list: ["Freakonomics (Levitt & Dubner)", "Think Like a Freak (Levitt & Dubner)", "Poor Economics (Banerjee & Duflo)", "Econometrics for Dummies (Pedace)"],
        },
        {
          eyebrow: "TENNIS & SPORT",
          title: "On court",
          list: ["Tennis Anatomy (Roetert & Kovacs)", "Tennis Training (Kovacs & Chandler)", "USTA Mental Skills and Drills Handbook (Gould & Lauer)", "Relentless (Tim Grover)"],
          color: "#ff9de2",
        },
        {
          eyebrow: "PRODUCTIVITY",
          title: "Habits & focus",
          list: ["Atomic Habits (James Clear)", "Deep Work (Cal Newport)", "The War of Art (Steven Pressfield)"],
        },
        {
          eyebrow: "MINDSET",
          title: "Head game",
          list: ["Mindset (Carol Dweck)", "You Are a Badass (Jen Sincero)", "Tell Yourself a Better Lie (Marisa Peer)", "Grow the F*ck Up (Sarah Knight)"],
          color: "#ff9de2",
        },
        {
          eyebrow: "SLEEP & HEALTH",
          title: "Recovery",
          list: ["Why We Sleep (Matthew Walker)", "Sleep Drink Breathe (Michael Breus)"],
        },
        {
          eyebrow: "CYBERSECURITY",
          title: "Stay safe",
          list: ["Go Hack Yourself (Bryson Payne)"],
          color: "#ff9de2",
        },
      ],
    },
  ],

  // ── Featured block: a live embed (or image) beside some text. Set to null to hide. ──
  featured: {
    eyebrow: "FEATURED",
    title: "Geneva in 3D",
    embed: "https://sebthecoder12345.github.io/geneva/", // or use image: "/something.jpg"
    paragraphs: [
      "Geneva's waterfront, rebuilt in the browser from open data: swisstopo terrain, aerial photos and 3D buildings, plus trees and bridges from OpenStreetMap.",
      "Walk the Rade, cross the Pont du Mont-Blanc and find the Jet d'Eau.",
    ],
    link: { href: "https://sebthecoder12345.github.io/geneva/", label: "Open it full screen ↗" },
  },

  // ── About me ──
  aboutTitle: "ABOUT ME",
  about: [
    "I'm Seb. I split my time between economics, tennis and building things on the web.",
    "In economics I lead the Introduction to Microeconomics seminars and I'm working on my thesis. On court I coach, and I'm working toward my Entraîneur C.",
    "In between, I build side-projects like Raststop and Geneva 3D, and I keep a library of the books that shape how I teach, coach and work.",
  ],

  // ── The two big link cards near the bottom ──
  cta: [
    { href: "/#contact", eyebrow: "GET IN TOUCH", title: "SAY HELLO →", text: "Questions about tennis, economics or a project? Reach out." },
    { href: "https://github.com/SebTheCoder12345", eyebrow: "SEE THE CODE", eyebrowColor: "#ff9de2", hoverBorder: "rgba(255,157,226,0.5)", title: "GITHUB →", text: "Raststop, Geneva 3D and whatever I'm building next." },
  ],

  // ── Footer ──
  footerText: "Economics, tennis and side-projects.",
  email: "", // e.g. "you@example.com". It shows behind a "click to reveal" button.
  contactText: "Find me on GitHub.", // shown when email is empty
  footerNote: "",
};

export default SITE;
