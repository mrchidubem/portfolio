// Monochrome brand marks (simple-icons, CC0) and clean technical domain icons.
import {
  siTypescript, siGo, siNodedotjs, siHono, siPostgresql, siRedis, siDrizzle, siSupabase, siCloudflare, siCloudflareworkers,
  siDocker, siKubernetes, siLinux, siGithubactions, siVitest, siSentry, siFigma, siReact, siNextdotjs, siTailwindcss, siGmail,
  siGithub, siX, siJavascript, siPython, siC, siExpress, siNestjs, siDjango, siVuedotjs, siVite, siMysql, siMongodb, siPrisma, siZod,
  siDigitalocean, siVercel,
} from "simple-icons";

const marks: Record<string, { path: string }> = {
  TypeScript: siTypescript, Go: siGo, "Node.js": siNodedotjs, Hono: siHono, PostgreSQL: siPostgresql, Redis: siRedis,
  Drizzle: siDrizzle, Supabase: siSupabase, Cloudflare: siCloudflare, "Cloudflare Workers": siCloudflareworkers, Docker: siDocker,
  Kubernetes: siKubernetes, Linux: siLinux, "GitHub Actions": siGithubactions, Vitest: siVitest, Sentry: siSentry, Figma: siFigma,
  React: siReact, "Next.js": siNextdotjs, "Tailwind CSS": siTailwindcss, "Gmail API": siGmail, Gmail: siGmail, GitHub: siGithub, X: siX,
  JavaScript: siJavascript, Python: siPython, C: siC, Express: siExpress, NestJS: siNestjs, Django: siDjango, Vue: siVuedotjs, Vite: siVite,
  MySQL: siMysql, MongoDB: siMongodb, Prisma: siPrisma, Zod: siZod, DigitalOcean: siDigitalocean, Vercel: siVercel,
};

const WIDE: Record<string, number> = { Go: 1.55, MySQL: 1.45 };

export function hasMark(name: string): boolean {
  return Boolean(marks[name]);
}

export function Mark({ name, size = 18, hidden = false }: { name: string; size?: number; hidden?: boolean }) {
  const m = marks[name];
  if (!m) throw new Error(`no mark for ${name}`);
  const s = Math.round(size * (WIDE[name] ?? 1));
  const style = s === size ? undefined : { margin: `${(size - s) / 2}px 0` };
  if (hidden) return <svg aria-hidden width={s} height={s} style={style} viewBox="0 0 24 24" className="shrink-0 opacity-80" fill="currentColor"><path d={m.path} /></svg>;
  return <svg role="img" aria-label={name} width={s} height={s} style={style} viewBox="0 0 24 24" className="shrink-0" fill="currentColor"><title>{name}</title><path d={m.path} /></svg>;
}

export function TechMark({ name, size = 13 }: { name: string; size?: number }) {
  if (!marks[name]) return null;
  return <Mark name={name} size={size} hidden />;
}

export const areaIcon: Record<string, string> = {
  Languages: "M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14",
  Backend: "M4 6h16v4H4zM4 14h16v4H4zM7 8h.01M7 16h.01",
  Data: "M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3",
  "Async and real-time": "M12 7v5l3 2M3.5 12a8.5 8.5 0 1 0 2.5-6M3 3v4.5h4.5",
  Cloud: "M7 18.5h10.5a4 4 0 0 0 .4-8 6 6 0 0 0-11.6 1.3A3.4 3.4 0 0 0 7 18.5z",
  Delivery: "M4 13l4.5 4.5L20 6",
  Security: "M12 3l8 3v6c0 4.6-3.4 8.3-8 9-4.6-.7-8-4.4-8-9V6zM9 12l2 2 4-4",
  Integrations: "M8 7h8M8 12h8M8 17h5M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z",
  Frontend: "M3 4.5h18v12H3zM8.5 20.5h7M12 16.5v4",
  Architecture: "M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3zM12 12l8-4.5M12 12v9M12 12L4 7.5",
};

export function AreaIcon({ title, className = "size-[17px]" }: { title: string; className?: string }) {
  const d = areaIcon[title] ?? areaIcon.Architecture;
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}
