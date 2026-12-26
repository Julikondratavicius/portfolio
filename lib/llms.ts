import { experience, site } from "@/content/site";
import { faq } from "@/content/faq";
import { projects, years } from "@/lib/projects";
import type { Project } from "./types";

/** El sitio en texto plano, para asistentes que lo leen directo (llmstxt.org). */
export function llmsIndex(): string {
  return [
    `# ${site.name}, ${site.role}`,
    "",
    `> ${faq[0].a.en}`,
    "",
    "## About",
    ...faq.slice(1).map((f) => `- ${f.q.en} ${f.a.en}`),
    "",
    "## Projects",
    ...projects.map((p) => `- [${p.name}](${site.url}/en/work/${p.slug}): ${p.intro.en}`),
    "",
    "## Proyectos (español)",
    ...projects.map((p) => `- [${p.name}](${site.url}/es/work/${p.slug}): ${p.intro.es}`),
    "",
    "## Contact",
    `- Email: ${site.email}`,
    `- LinkedIn: ${site.linkedin}`,
    `- About: ${site.url}/en/about`,
    "",
    "## Optional",
    `- [Full content](${site.url}/llms-full.txt): every project in plain text`,
    "",
  ].join("\n");
}

const project = (p: Project) => [
  "", `## ${p.name}`,
  `URL: ${site.url}/en/work/${p.slug}`,
  ...(p.url ? [`Live: ${p.url}`] : []),
  `Role: ${p.role.en}. When: ${years(p.year, "en")}. Platforms: ${p.where.en}. Industry: ${p.industry.en}.`,
  "", p.intro.en,
  "", `${p.problemLabel?.en ?? "Problem"}: ${p.problem.en}`,
  ...p.steps.map((s) => `- ${s.title.en}: ${s.text.en}`),
  `Result: ${p.result.en}`,
];

export function llmsFull(): string {
  return [
    `# ${site.name}, ${site.role}`, "",
    ...faq.flatMap((f) => [f.q.en, f.a.en, ""]),
    "## Experience",
    ...experience.map((j) => `- ${j.company} (${j.what.en}), ${j.title.en}, ${years(j.period, "en")}`),
    ...projects.flatMap(project),
    "",
  ].join("\n");
}
