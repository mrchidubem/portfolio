import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";
import App from "./App";
import { person, projects } from "./data";
import { articles } from "./articles";

// Used only at build time: turns one route into HTML.
export function render(url: string) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
}

// Every page the build writes, with its own title and description for search results and link previews.
const home = "Don't take my word for it. Joseph Chidubem Okafor, full-stack engineer in Lagos: I design products and build the systems behind them, and every claim here comes with its proof.";
export const pages = [
  { url: "/", file: "dist/index.html", title: `${person.name} · ${person.role}`, description: home },
  ...projects.map((p) => ({ url: `/work/${p.slug}`, file: `dist/work/${p.slug}.html`, title: `${p.name} · ${person.name}`, description: p.line })),
  ...articles.map((a) => ({ url: `/writing/${a.slug}`, file: `dist/writing/${a.slug}.html`, title: `${a.title} · ${person.name}`, description: a.dek })),
  { url: "/resume", file: "dist/resume.html", title: `Résumé · ${person.name}`, description: `Résumé of ${person.name}, ${person.role.toLowerCase()} in Lagos.` },
  { url: "/page-not-found", file: "dist/404.html", title: `Page not found · ${person.name}`, description: home },
];
