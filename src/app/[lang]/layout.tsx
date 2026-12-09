import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { getDict } from "@/lib/dict";
import { alternates, isLang, locales } from "@/lib/i18n";
import { site } from "@/lib/site";
import "../globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap" });

export const dynamicParams = false;
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const viewport: Viewport = { themeColor: "#050b16" };

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const t = getDict(lang);
  return {
    metadataBase: new URL(site.baseUrl),
    title: { default: t.meta.title, template: `%s · ${site.name}` },
    description: t.meta.description,
    alternates: alternates(lang, "/"),
    icons: { icon: "/favicon.svg" },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: lang === "fr" ? "fr_FR" : "en_US",
      images: [{ url: "/og.jpg", width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image" },
  };
}

export default async function LangLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = getDict(lang);
  return (
    <html lang={lang} className={`${inter.variable} ${mono.variable}`}>
      <body className="min-h-dvh font-sans">
        <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
          <div className="backdrop absolute inset-0" />
          <div className="grid-bg absolute inset-x-0 top-0 h-[42rem]" />
        </div>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-cyan focus:px-3 focus:py-2 focus:text-bg">
          {lang === "fr" ? "Aller au contenu" : "Skip to content"}
        </a>
        <Header lang={lang} nav={t.nav} />
        <main id="main">{children}</main>
        <Footer lang={lang} t={t} />
      </body>
    </html>
  );
}
