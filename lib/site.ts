import type { Metadata } from "next";

/** Produkce: vlastní doména na GitHub Pages. */
export const SITE_URL = "https://apartmanyiv.cz";
export const SITE_NAME = "Apartmány I&V";
export const MIN_GUEST_AGE = 15;
export const AGE_LABEL = `${MIN_GUEST_AGE}+`;
export const SITE_OG_IMAGE = "/photos/hero/hero-01.jpg";

export type Locale = "cs";
export type PageKey = "home" | "apartments" | "privacy";
export type SectionKey = "surroundings" | "pricing" | "faq" | "contact";

export const routes: Record<PageKey, string> = {
  home: "/",
  apartments: "/apartmany/",
  privacy: "/ochrana-osobnich-udaju/",
};

/** Shared DOM ids for one-page home sections. */
export const sectionIds: Record<SectionKey, string> = {
  surroundings: "okoli",
  pricing: "cenik",
  faq: "faq",
  contact: "kontakt",
};

export function sectionHref(section: SectionKey): string {
  return `${routes.home}#${sectionIds[section]}`;
}

export function apartmentHref(sectionId: string): string {
  return `${routes.apartments}#${sectionId}`;
}

export function buildPageMetadata(
  page: PageKey,
  title: string,
  description: string,
): Metadata {
  const path = routes[page];

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    applicationName: SITE_NAME,
    icons: { icon: "/icon.svg" },
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: "website",
      url: `${SITE_URL}${path}`,
      siteName: SITE_NAME,
      title,
      description,
      locale: "cs_CZ",
      images: [
        {
          url: SITE_OG_IMAGE,
          width: 1024,
          height: 818,
          alt: `Apartmány I&V – ubytování ${AGE_LABEL} v Plzni na Bolevci`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [SITE_OG_IMAGE],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large" },
    },
  };
}
