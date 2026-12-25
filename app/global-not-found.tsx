import type { Metadata } from "next";
import { Host_Grotesk } from "next/font/google";
import "./globals.css";

const sans = Host_Grotesk({ subsets: ["latin", "latin-ext"], variable: "--font", display: "swap" });

export const metadata: Metadata = {
  title: "404 | Julián Kondratavicius",
  robots: { index: false },
  icons: { icon: "/favicon.svg" },
};

export default function NotFound() {
  return (
    <html lang="es" className={sans.variable}>
      <body>
        <main className="lost">
          <p className="mega wire">404</p>
          <h1>Esta página no existe. <span lang="en">This page doesn’t exist.</span></h1>
          <a className="btn btn-fill" href="/es">Volver / Back</a>
        </main>
      </body>
    </html>
  );
}
