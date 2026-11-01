// Monochrome brand marks (simple-icons, CC0), drawn in the text colour so they sit quietly on the page.
import {
  siTypescript, siGo, siNodedotjs, siHono, siPostgresql, siRedis, siDrizzle, siSupabase, siCloudflare, siCloudflareworkers,
  siDocker, siKubernetes, siLinux, siGithubactions, siVitest, siSentry, siFigma, siReact, siNextdotjs, siTailwindcss, siGmail,
} from "simple-icons";

const marks: Record<string, { path: string }> = {
  TypeScript: siTypescript, Go: siGo, "Node.js": siNodedotjs, Hono: siHono, PostgreSQL: siPostgresql, Redis: siRedis,
  Drizzle: siDrizzle, Supabase: siSupabase, Cloudflare: siCloudflare, "Cloudflare Workers": siCloudflareworkers, Docker: siDocker,
  Kubernetes: siKubernetes, Linux: siLinux, "GitHub Actions": siGithubactions, Vitest: siVitest, Sentry: siSentry, Figma: siFigma,
  React: siReact, "Next.js": siNextdotjs, "Tailwind CSS": siTailwindcss, Gmail: siGmail,
};

export function Mark({ name, size = 20 }: { name: string; size?: number }) {
  const m = marks[name];
  if (!m) throw new Error(`no mark for ${name}`); // the build stops rather than show a gap
  return <svg role="img" aria-label={name} width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><title>{name}</title><path d={m.path} /></svg>;
}
