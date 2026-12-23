// "Economics in 60 seconds" articles. Each one gets its own page at /<slug>.
// The interactive card at the top of the page is the `explainer` in content.js.
export default [
  {
    slug: "can-aid-end-poverty",
    title: "Can aid end poverty?",
    description: "Poverty traps explained in 60 seconds, with a curve you can play with.",
    date: "December 2026",
    readingTime: "1 minute read",
    intro:
      "The economist Jeffrey Sachs thinks aid can get people out of poverty. William Easterly thinks aid is part of the problem. This curve shows how they could both have a point.",
    sections: [
      {
        heading: "What is a poverty trap?",
        text: "Say you find a better job, but it's across town and you'd need a bike to get there. You can't afford one on what you earn now. So you stay in your old job, and you still can't afford the bike. That's a poverty trap.",
      },
      {
        heading: "Reading the curve",
        text: "Pick a point along the bottom. That's someone's income today, and the curve tells you what it will be later. If the curve is above the dashed line, they're getting richer. If it's below, they're getting poorer. The spot in the middle where it switches is the tipping point, and that's the one to watch.",
      },
      {
        heading: "What aid changes",
        text: "With a trap, a small amount of help fades and the person ends up back where they started. Get them past the tipping point, though, and they keep going without you. If there's no trap, they'd get there anyway, just more slowly.",
      },
      {
        heading: "So, can aid end poverty?",
        text: "Sometimes, if there's a trap and the push is big enough. That's a less exciting answer than Sachs's or Easterly's, but at least you can go and test it.",
      },
    ],
    readMore: [
      { label: "Poor Economics", detail: "Abhijit Banerjee and Esther Duflo, the book behind the curve" },
      { label: "Why do people stay poor?", detail: "A study in Bangladesh that found a trap, explained by the LSE", href: "https://www.lse.ac.uk/research/research-for-the-world/economics/why-do-people-stay-poor" },
      { label: "Do Poverty Traps Exist?", detail: "Aart Kraay and David McKenzie on why these traps are rare", href: "https://www.aeaweb.org/articles?id=10.1257/jep.28.3.127" },
    ],
  },
];
