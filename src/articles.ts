// Articles. Every claim here is one already proven in the World Book project (see data.ts); nothing is added.
export type Article = { slug: string; title: string; dek: string; date: string; minutes: number; sections: { heading: string; paragraphs: string[] }[] };

export const articles: Article[] = [
  {
    slug: "how-i-built-the-world-book",
    title: "How I built The World Book",
    dek: "A 631-page engineering field guide, a build that refuses mistakes, and 1,844 links added to a finished PDF without moving a pixel.",
    date: "November 2026",
    minutes: 5,
    sections: [
      {
        heading: "The problem",
        paragraphs: [
          "I kept meeting the same kinds of failure while building software: a process that would not start, a query that returned the wrong rows, a queue that ran a job twice. Each time, the fix was in some document I had read once and could not find again.",
          "So I wrote one book for all of it: 448 checks across 22 areas of building software, from Git and processes to queues and memory. Every check is explained the same seven ways, so the book reads the same on page 12 and on page 600.",
        ],
      },
      {
        heading: "One rule: prove it by running it",
        paragraphs: [
          "A check that says a command prints something is only true if the command was run. Where a tool could be run, I ran it on a real machine and put its real output in the book: 330 of the 448 checks were proven that way.",
          "The other 118 are documentation or rules, things that cannot be run, and the book says so on each one. It never claims more than it proved.",
        ],
      },
      {
        heading: "A build that refuses mistakes",
        paragraphs: [
          "The book is not typed by hand. It is generated from data by a Node build with gates: every cross-reference must point at something that exists, and every line of code must fit the printed page. If either fails, the build stops and names the problem.",
          "That turned review from reading 631 pages into reading one error message.",
        ],
      },
      {
        heading: "1,844 links in a finished PDF",
        paragraphs: [
          "A book this size needs links: from a term to where it is explained, from a check to the checks it depends on. I first tried adding them in Google Docs, but Google's own scripting service timed out reading a 600-page document.",
          "So the linking moved to the last stage. I matched the text of the exported PDF and placed invisible link areas over the existing words: 1,844 of them. Then I rendered all 631 pages before and after and compared them. Every page was pixel-identical: the links changed nothing you can see.",
        ],
      },
      {
        heading: "A reader for the web",
        paragraphs: [
          "A PDF is awkward on a phone, so the book also has its own reader: a static app on PDF.js with back and forward, a contents panel and full-text search, served from Cloudflare's edge.",
          "The browser's own find only sees the pages it has drawn, so the reader searches the whole book itself, and stops following matches the moment you jump somewhere else.",
        ],
      },
      {
        heading: "What I took from it",
        paragraphs: [
          "Make the machine check what a person would forget. Prove a claim before you write it down. And when a tool hits its limit, move the work to the stage where the limit does not exist.",
        ],
      },
    ],
  },
];
