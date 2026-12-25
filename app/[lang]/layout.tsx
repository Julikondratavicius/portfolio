import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Host_Grotesk } from "next/font/google";
import { locales, isLocale, htmlLang, type Locale } from "@/lib/i18n";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/seo";
import { globalSchema, JsonLd } from "@/lib/schema";
import { Nav, Wipe } from "@/components/chrome";
import { Footer } from "@/components/footer";
import "../globals.css";

const sans = Host_Grotesk({ subsets: ["latin", "latin-ext"], variable: "--font", display: "swap" });

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

const meta: Record<Locale, { title: string; description: string }> = {
  es: {
    title: `${site.name}, AI Product Builder`,
    description: "AI Product Builder en Rosario, Argentina, en remoto. Estrategia, diseño y código en las mismas manos: apps, SaaS, sitios y un videojuego, de la idea a producción.",
  },
  en: {
    title: `${site.name}, AI Product Builder`,
    description: "AI Product Builder in Rosario, Argentina, working remotely. Strategy, design and code in the same hands: apps, SaaS, websites and a video game, from idea to production.",
  },
};

export const viewport: Viewport = { themeColor: "#0a0a0a", colorScheme: "dark", viewportFit: "cover" };

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : "es";
  const { title, description } = meta[locale];
  return {
    ...pageMeta({
      locale, path: "", og: "home", title, description, type: "profile",
      keywords: ["AI Product Builder", "Product Builder", "AI Product Designer", "Product Designer Argentina", "0 to 1", "SaaS", "HealthTech", "Fintech", site.name],
    }),
    metadataBase: new URL(site.url),
    title: { default: title, template: `%s | ${site.name}` },
    authors: [{ name: site.name, url: site.url }],
    creator: site.name,
    applicationName: site.name,
    icons: {
      icon: [{ url: "/favicon.svg", type: "image/svg+xml" }, { url: "/favicon-32.png", sizes: "32x32", type: "image/png" }],
      apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
    },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  };
}

export default async function RootLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const locale: Locale = lang;
  return (
    <html lang={htmlLang[locale]} className={sans.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        {/* Marca que hay JavaScript antes de pintar: sin él, todo se ve ya construido. */}
        <script dangerouslySetInnerHTML={{ __html: `document.documentElement.classList.add("js")` }} />
      </head>
      <body>
        <a href="#main" className="skip">{locale === "es" ? "Saltar al contenido" : "Skip to content"}</a>
        <Nav locale={locale} />
        <div id="main">{children}</div>
        <Footer locale={locale} />
        <Wipe />
        <JsonLd data={globalSchema(locale)} />
      </body>
    </html>
  );
}
