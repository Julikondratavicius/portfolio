import type { Metadata } from "next";
import { site } from "@/content/site";
import { htmlLang, type Locale } from "./i18n";

/** Metadata completa de una página: canónica, idiomas, Open Graph y X. */
export function pageMeta({ locale, path, title, description, og, type = "website", absolute = false, keywords }: {
  locale: Locale;
  /** Ruta sin idioma: "" para la home, "/about", "/work/blox". */
  path: string;
  title: string;
  description: string;
  /** Nombre del archivo en /public/og, sin idioma. */
  og: string;
  type?: "website" | "article" | "profile";
  absolute?: boolean;
  keywords?: string[];
}): Metadata {
  const url = `${site.url}/${locale}${path}`;
  const image = { url: `/og/${og}-${locale}.png`, width: 1200, height: 630, alt: title };
  return {
    title: absolute ? { absolute: title } : title,
    description,
    keywords,
    alternates: {
      canonical: url,
      languages: { "es-AR": `${site.url}/es${path}`, "en-US": `${site.url}/en${path}`, "x-default": `${site.url}/es${path}` },
    },
    openGraph: {
      type, url, title, description, siteName: site.name, images: [image],
      locale: htmlLang[locale].replace("-", "_"),
      alternateLocale: [htmlLang[locale === "es" ? "en" : "es"].replace("-", "_")],
    },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}
