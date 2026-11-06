// Articles. Every fact here comes from The World Book itself (its front matter, parts 0, P and its build);
// nothing is added.
export type Section = { heading: string; paragraphs: string[]; items?: string[]; quote?: string; after?: string[] };
export type Article = { slug: string; title: string; dek: string; date: string; minutes: number; sections: Section[] };

export const articles: Article[] = [
  {
    slug: "how-i-built-the-world-book",
    title: "How I built The World Book",
    dek: "Five words, one order, one way to explain everything: how I turned years of scattered study into a 631-page field guide that makes any developer read software the same way, and the engineering that keeps it honest.",
    date: "November 2026",
    minutes: 12,
    sections: [
      {
        heading: "Abstract",
        paragraphs: [
          "Learning to build software today means collecting fragments: a tutorial on Git, a video on async, a page of database documentation, a thread about caching. Each fragment is correct, but nothing joins them, so a learner can study for months and still not know what is actually happening when a request travels from a click to a database and back.",
          "The World Book is my answer. It brings everything a working engineer touches under one picture, built on five words, and walks it in the order one real request runs. It holds 448 checks across 22 areas, each explained the same seven ways. 330 of them were proven by running the tool on a real machine. This article explains the problem, the idea, the structure, and the engineering that made a 631-page book reliable.",
        ],
      },
      {
        heading: "1. The problem: learning without a picture",
        paragraphs: [
          "After months and years of study I noticed the same pattern in myself and in other developers. People with basic programming knowledge can write code that works, yet struggle to become excellent. Beginners follow steps without knowing why they work. Both are learning without focus: every new tool is a new world with its own vocabulary, and nothing connects the world of Git to the world of HTTP to the world of queues.",
          "The result is fragile knowledge. When something breaks, the developer does not know where to look, because there is no map. They guess, search, and copy fixes, and learn nothing that carries over to the next failure.",
        ],
        quote: "If you know what is happening behind every word, nothing is a mystery. The problem was never intelligence; it was the missing picture.",
      },
      {
        heading: "2. The idea: everything is one of five words",
        paragraphs: [
          "The insight that changed everything was simple. Every part of every system, from a Git commit to a database row to a cookie in the browser, is one of five things:",
        ],
        items: [
          "Machine: where things live and run (your laptop, a server, Redis, the browser).",
          "Data Structure: a container that holds values, sitting on a Machine (a folder, a file, a JavaScript object).",
          "State: the values inside a container, right now (the text inside the file, age: 31 inside the object).",
          "Pointer: a value that says where something is; it does nothing by itself (a path, a URL, a variable name).",
          "Executor: the thing that does the work: reads, writes, creates, deletes (Git, Node, your code, the CPU).",
        ],
        after: [
          "With these five words, every operation in software reads as one sentence: an Executor uses a Pointer, which points to a Data Structure located inside a Machine, to read or write its State. For example: Git uses the path .git/HEAD, which points to the HEAD file located on your laptop's disk, to read the branch name.",
          "Once a learner can say that sentence about anything, a new tool stops being a new world. It is the same five things again, with different names.",
        ],
      },
      {
        heading: "3. One order: the path of a real request",
        paragraphs: [
          "Most material is ordered by topic. I ordered the book by time: the 22 worlds appear in the order one complete request actually runs.",
        ],
        items: [
          "Before any request, once at deploy and boot: Git ships the code, the operating system starts the Process, each Module is evaluated once, config is read into Globals, app objects are built from Classes, and the server listens on the Network.",
          "One request: the Browser holds cookies and storage, an Event fires the click, Async sends the fetch, the Network resolves and connects, HTTP carries the request, the Worker Entry or server receives it, the Gateway runs middleware, Key-Value finds the session, a Function handles it, a Stream delivers the body, the Database writes, the Query Result comes back, the Queue takes slow work, and the response returns to the screen.",
          "After the response, while nobody waits: the Queue worker runs the job, writes a File, and Memory is freed when nothing points to it any more.",
        ],
        after: [
          "Reading the worlds in this order turns 22 separate subjects into one story. Every check knows what came before it.",
        ],
      },
      {
        heading: "4. The same eight questions in every world",
        paragraphs: [
          "Each world is about one thing: the repository, the process, the connection, the database. For every one of them the book asks the same eight questions, so the method never changes even when the subject does:",
        ],
        items: [
          "Machine: where does it run or live?",
          "Exists: is it created and started?",
          "Pointer: does the name, path, URL, key or id point to the right thing?",
          "Order: did everything before it run, in the right order?",
          "State: is the value right in shape, type and encoding?",
          "Protected: who can reach it, and what can leak?",
          "Fails safely: when it breaks, is the error caught in the right place?",
          "Seen and ended: can you see it in the logs, and is it closed and freed?",
        ],
      },
      {
        heading: "5. The same seven steps for every check",
        paragraphs: [
          "Inside each world, every check is explained the same seven ways, in the same order, and a reader never meets a word before it is explained:",
        ],
        items: [
          "What you know: something already met, an earlier check or plain daily life with a computer.",
          "The problem: what goes wrong when nobody checks this.",
          "The story: one made-up person, with real-looking values, step by step.",
          "The tool: what it is, where you type it, the exact text, and what it printed, once right and once wrong.",
          "Right: what correct looks like.",
          "Wrong: what wrong looks like, why it happens, and the fix.",
          "In your words: every part of the check named with the five words.",
        ],
        after: [
          "Because the shape never changes, the reader stops spending effort on how to read and spends it all on understanding. Page 12 reads exactly like page 600.",
        ],
      },
      {
        heading: "6. Honesty as a rule: prove it by running it",
        paragraphs: [
          "A book that teaches engineers must not guess. Every check carries a label that says how it is known:",
        ],
        items: [
          "RAN (330 checks): the tool was run on a real machine, and the printed block is what it actually printed, dated.",
          "DOCS (35 checks): taken from official documentation for platforms not run here, such as Kubernetes or a cloud console, and marked as an example.",
          "RULE (83 checks): a design decision there is nothing to run for, and marked as such.",
        ],
        after: [
          "Nothing claims more than it proved. That rule is what makes the book trustworthy enough to use at work.",
        ],
      },
      {
        heading: "7. From reading to doing",
        paragraphs: [
          "The book is built to be used, not just read. It gives two ways in. When you build something new, you walk the worlds in book order and answer every check before moving on; the book lists the first checks for each of 22 steps, from making the repository to running tests in CI. When something breaks, you run one command, curl -v, and the first step that fails names the world; you run that world's checks from the top, and the first WRONG you meet is the cause.",
          "It also maps real work onto the worlds: every part of an integration (its keys, its client, its calls, its webhooks, its retries) is placed in the world where it lives, and complete systems such as a sign-in flow or an app that connects a user's email account are read step by step through the checks that keep them right.",
        ],
      },
      {
        heading: "8. Engineering the book",
        paragraphs: [
          "A 631-page technical book cannot be kept correct by hand, so I treated it as software.",
          "It is generated from data by a Node build with gates: every cross-reference must point at something that exists, and every line of code must fit the printed page. If either fails, the build stops and names the problem. Review became reading one error message instead of 631 pages.",
          "Navigation needed links: from a term to where it is explained, from a check to the checks it depends on. I first tried adding them in Google Docs, but Google's own scripting service timed out reading a 600-page document. So I moved the linking to the last stage: I matched the text of the exported PDF and placed invisible link areas over the existing words, 1,846 of them. Then I rendered all 631 pages before and after and compared them; every page was pixel-identical. The links changed nothing you can see.",
          "Finally, a PDF is awkward on a phone, so the book has its own reader for the web: a static app on PDF.js with back and forward, a contents panel and full-text search across the whole book, served from Cloudflare's edge.",
        ],
      },
      {
        heading: "9. What it solves",
        paragraphs: [
          "The World Book replaces scattered fragments with one model. A beginner gets a path that never asks them to know a word before it is explained. A developer with basic knowledge gets the missing picture that turns working code into understood code. A working engineer gets a method for any failure: find the world, run its checks, stop at the first WRONG.",
          "Above all, it changes how a person learns. Instead of being a learner without focus, chasing the next tutorial, you master five words, one order and one way of checking, and every new tool slots into a picture you already hold.",
        ],
      },
      {
        heading: "Conclusion",
        paragraphs: [
          "The book took the study of many months and the discipline to prove what it says. Its lesson for me goes beyond its pages: make the machine check what a person would forget, prove a claim before you write it down, and when a tool reaches its limit, move the work to the stage where that limit does not exist. That is how I build software, and it is how I built this book.",
        ],
      },
    ],
  },
];
