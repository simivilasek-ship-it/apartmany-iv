import { Apartments } from "@/components/home/Apartments";
import { SiteChrome } from "@/components/SiteChrome";
import { apartmentsMeta, getApartmentPhotos, getDict } from "@/lib/content";
import { apartmentHref, SITE_URL, type Locale } from "@/lib/site";

export function ApartmentsPage({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const list = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: t.apartments.title,
    itemListElement: apartmentsMeta.map((apt, index) => {
      const url = SITE_URL + apartmentHref(apt.sectionId);
      return {
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "Apartment",
          "@id": url,
          url,
          name: t.apartments.items[index].name,
          description: t.apartments.items[index].text,
          image: getApartmentPhotos(apt.id, locale).map((photo) => SITE_URL + photo.src),
          containedInPlace: { "@id": SITE_URL + "/#lodging" },
        },
      };
    }),
  };
  return (
    <SiteChrome locale={locale} page="apartments" jsonLd={list}>
      <div className="pt-[var(--nav-h)]">
        <Apartments locale={locale} />
      </div>
    </SiteChrome>
  );
}
