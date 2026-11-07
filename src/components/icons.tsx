// Monochrome brand marks (simple-icons, CC0), drawn in the text colour so they sit quietly on the page.
import {
  siTypescript, siGo, siNodedotjs, siHono, siPostgresql, siRedis, siDrizzle, siSupabase, siCloudflare, siCloudflareworkers,
  siDocker, siKubernetes, siLinux, siGithubactions, siVitest, siSentry, siFigma, siReact, siNextdotjs, siTailwindcss, siGmail,
  siGithub, siX,
} from "simple-icons";

const marks: Record<string, { path: string }> = {
  TypeScript: siTypescript, Go: siGo, "Node.js": siNodedotjs, Hono: siHono, PostgreSQL: siPostgresql, Redis: siRedis,
  Drizzle: siDrizzle, Supabase: siSupabase, Cloudflare: siCloudflare, "Cloudflare Workers": siCloudflareworkers, Docker: siDocker,
  Kubernetes: siKubernetes, Linux: siLinux, "GitHub Actions": siGithubactions, Vitest: siVitest, Sentry: siSentry, Figma: siFigma,
  React: siReact, "Next.js": siNextdotjs, "Tailwind CSS": siTailwindcss, Gmail: siGmail, GitHub: siGithub, X: siX,
};

// `hidden`: the name is written next to the mark, so screen readers skip the picture
export function Mark({ name, size = 20, hidden = false }: { name: string; size?: number; hidden?: boolean }) {
  const m = marks[name];
  if (!m) throw new Error(`no mark for ${name}`); // the build stops rather than show a gap
  if (hidden) return <svg aria-hidden width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><path d={m.path} /></svg>;
  return <svg role="img" aria-label={name} width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><title>{name}</title><path d={m.path} /></svg>;
}

// one outline icon per capability area (24 x 24, stroke), the same style as the rest of the site's icons
export const areaIcon: Record<string, string> = {
  "Backend and APIs": "M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14",
  Data: "M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3",
  "Background work": "M12 7v5l3 2M3.5 12a8.5 8.5 0 1 0 2.5-6M3 3v4.5h4.5",
  "Cloud and infrastructure": "M7 18.5h10.5a4 4 0 0 0 .4-8 6 6 0 0 0-11.6 1.3A3.4 3.4 0 0 0 7 18.5z",
  "Delivery and reliability": "M4 13l4.5 4.5L20 6",
  "Frontend and product": "M3 4.5h18v12H3zM8.5 20.5h7M12 16.5v4",
  "Security and integrations": "M12 3l8 3v6c0 4.6-3.4 8.3-8 9-4.6-.7-8-4.4-8-9V6zM9 12l2 2 4-4",
};
export function AreaIcon({ title, className = "size-[22px]" }: { title: string; className?: string }) {
  return <svg aria-hidden viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={areaIcon[title]} /></svg>;
}
