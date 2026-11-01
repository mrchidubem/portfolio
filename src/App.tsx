import { Route, Routes } from "react-router";
import { Page } from "./components/layout";
import Home from "./pages/Home";
import Project from "./pages/Project";
import NotFound from "./pages/NotFound";
import Resume from "./pages/Resume";
import Article from "./pages/Article";

// Rendered at build time only (scripts/prerender.mjs): every route becomes a complete HTML page.
export default function App() {
  return (
    <Page>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/work/:slug" element={<Project />} />
        <Route path="/resume" element={<Resume />} />
        <Route path="/writing/:slug" element={<Article />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Page>
  );
}
