import { Contact } from "@/components/home/Contact";
import { Faq } from "@/components/home/Faq";
import { Hero } from "@/components/home/Hero";
import { HomeHighlights } from "@/components/home/HomeHighlights";
import { HomeTeasers } from "@/components/home/HomeTeasers";
import { Pricing } from "@/components/home/Pricing";
import { Reviews } from "@/components/home/Reviews";
import { Surroundings } from "@/components/home/Surroundings";
import { SiteChrome } from "@/components/SiteChrome";
import { buildFaqJsonLd, buildSiteJsonLd } from "@/lib/content";
import type { Locale } from "@/lib/site";

export function HomeView({ locale }: { locale: Locale }) {
  return (
    <SiteChrome
      locale={locale}
      page="home"
      jsonLd={[buildSiteJsonLd(locale), buildFaqJsonLd(locale)]}
    >
      <div className="home-fold">
        <Hero locale={locale} />
        <HomeHighlights locale={locale} />
      </div>
      <HomeTeasers locale={locale} />
      <Pricing locale={locale} />
      <Surroundings locale={locale} />
      <Faq locale={locale} />
      <Reviews locale={locale} />
      <Contact locale={locale} />
    </SiteChrome>
  );
}
