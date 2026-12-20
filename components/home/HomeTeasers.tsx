import Image from "next/image";
import { withBase } from "@/lib/paths";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import {
  apartmentsMeta,
  ctaPrimary,
  getDict,
  getApartmentPhotos,
  previewPath,
  ratesFor,
  czk,
} from "@/lib/content";
import { apartmentHref, routes, type Locale } from "@/lib/site";

export function HomeTeasers({ locale }: { locale: Locale }) {
  const t = getDict(locale);

  return (
    <section
      id="apartmany"
      className="scroll-mt-6 border-t border-line bg-bg py-14 md:py-18 lg:py-22"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6">
        <SectionHeader
          align="left"
          title={t.apartments.title}
          subtitle={t.apartments.subtitle}
          className="mb-8 md:mb-10"
        />

        <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:gap-x-9 lg:gap-y-14">
          {apartmentsMeta.map((apt, index) => {
            const copy = t.apartments.items[index];
            const [photo] = getApartmentPhotos(apt.id, locale, 1);

            return (
              <Reveal key={apt.id}>
                <Link
                  href={apartmentHref(apt.sectionId)}
                  className="group flex h-full flex-col overflow-hidden no-underline"
                >
                  <div className="aspect-[16/10] overflow-hidden rounded-xl">
                    <Image
                      src={withBase(previewPath(photo.src))}
                      alt={photo.alt}
                      width={photo.width}
                      height={photo.height}
                      className="size-full object-cover transition-transform duration-300 motion-safe:group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col pt-5">
                    <h3 className="m-0 text-[1.5rem] font-semibold tracking-tight md:text-[1.75rem] text-dark">{copy.name}</h3>
                    <p className="mt-2 text-sm font-semibold tracking-[0.02em] text-accent">
                      {copy.facts}
                    </p>
                    <p className="mt-3 flex-1 text-base leading-[1.65] text-mid">{copy.text}</p>
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                      <span className="font-semibold text-dark">
                        {czk(ratesFor(apt.id).price)} za noc
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition group-hover:text-accent-lt">
                        {t.homeTeaser.viewMore}
                        <span aria-hidden="true">→</span>
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-10 text-center md:mt-14">
          <Link href={routes.apartments} className={ctaPrimary}>
            {t.homeTeaser.apartmentsCta}
          </Link>
        </div>
      </div>
    </section>
  );
}
