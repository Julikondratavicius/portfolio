import type { MetadataRoute } from "next";
import { locales } from "@/lib/i18n";
import { projects, shotSrc } from "@/lib/projects";
import { site } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    { path: "", priority: 1, images: [] as string[] },
    { path: "/about", priority: 0.8, images: [] },
    ...projects.map((p) => ({ path: `/work/${p.slug}`, priority: 0.8, images: [...new Set(p.steps.map((s) => s.shot))].map((n) => site.url + shotSrc(p.slug, n)) })),
  ];
  return locales.flatMap((lang) => pages.map(({ path, priority, images }) => ({
    url: `${site.url}/${lang}${path}`,
    lastModified: site.updated,
    priority,
    ...(images.length ? { images } : {}),
    alternates: { languages: { "es-AR": `${site.url}/es${path}`, "en-US": `${site.url}/en${path}`, "x-default": `${site.url}/es${path}` } },
  })));
}
