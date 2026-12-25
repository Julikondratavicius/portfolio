import { allProjects } from "@/content/projects";
import type { Project } from "./types";
import type { Locale } from "./i18n";

export const projects: Project[] = [...allProjects].sort((a, b) => a.order - b.order);
export const stageProjects = projects.filter((p) => p.tier === "stage");
export const cardProjects = projects.filter((p) => p.tier === "card");
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

/** Los que siguen en la lista, en ronda. */
export function moreProjects(slug: string, count = 4): Project[] {
  const i = projects.findIndex((p) => p.slug === slug);
  return Array.from({ length: count }, (_, k) => projects[(i + 1 + k) % projects.length]);
}

export const shotSrc = (slug: string, n: number, small = false) => `/images/screens/${slug}-${n}${small ? "-s" : ""}.webp`;

/** "2023 — " pasa a "2023 — hoy". */
export const years = (year: string, locale: Locale) => (year.endsWith("— ") ? year + (locale === "es" ? "hoy" : "today") : year);
