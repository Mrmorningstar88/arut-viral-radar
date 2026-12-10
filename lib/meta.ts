import type { Metadata, Viewport } from "next";
import type { Content } from "./content";

export const SITE_URL = "https://yoomp.com";

export function buildMetadata(t: Content): Metadata {
  const path = t.locale === "ru" ? "/ru" : "/";
  return {
    metadataBase: new URL(SITE_URL),
    title: t.meta.title,
    description: t.meta.description,
    alternates: { canonical: path, languages: { en: "/", ru: "/ru" } },
    openGraph: { title: t.meta.title, description: t.meta.description, url: path, siteName: "YOOMP Group", type: "website", images: ["/og.png"] },
    twitter: { card: "summary_large_image", title: t.meta.title, description: t.meta.description, images: ["/og.png"] },
  };
}

export const viewport: Viewport = { themeColor: "#070914", colorScheme: "dark" };
