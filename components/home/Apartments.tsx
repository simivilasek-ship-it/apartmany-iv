"use client";

import Image from "next/image";
import { useState } from "react";
import { Lightbox } from "@/components/Lightbox";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import {
  apartmentsMeta,
  czk,
  ratesFor,
  previewPath,
  ctaPrimary,
  FEATURED_GALLERY_COUNT,
  getApartmentPhotos,
  getDict,
  type GalleryImage,
} from "@/lib/content";
import { withBase } from "@/lib/paths";
import { routes, type Locale } from "@/lib/site";

export function Apartments({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const [lightbox, setLightbox] = useState<{ images: GalleryImage[]; start: number } | null>(null);

  return (
    <section className="border-t border-line bg-bg py-14 md:py-18 lg:py-22">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6">
        <SectionHeader
          align="left"
          titleAs="h1"
          title={t.apartments.title}
          subtitle={t.apartments.subtitle}
          className="mb-10 md:mb-14"
        />

        <div className="flex flex-col gap-16 md:gap-20 lg:gap-24">
          {apartmentsMeta.map((apt, index) => {
            const copy = t.apartments.items[index];
            const allImages = getApartmentPhotos(apt.id, locale);
            const featured = allImages.slice(0, FEATURED_GALLERY_COUNT);

            return (
              <article key={apt.id} id={apt.sectionId} className="scroll-mt-6">
                <Reveal>
                  <div className="mb-6 grid gap-3 md:mb-8 lg:grid-cols-[1fr_auto] lg:gap-x-16">
                    <h2 className="m-0 text-[clamp(1.35rem,3vw,1.85rem)] font-bold text-dark">
                      {copy.name}
                    </h2>
                    <p className="text-sm lg:col-start-1 font-semibold tracking-[0.02em] text-accent">
                      {copy.facts}
                    </p>
                    <p className="max-w-[40rem] text-base lg:col-start-1 leading-[1.75] text-pretty text-mid">
                      {copy.text}
                    </p>
                    <div className="flex flex-wrap items-center gap-3 lg:col-start-2 lg:row-start-1 lg:row-span-3 lg:flex-col lg:justify-center">
                      <strong>{czk(ratesFor(apt.id).price)} za noc</strong>
                      <a
                        className={ctaPrimary}
                        href={withBase(`${routes.home}?apartman=${apt.id}#poptavka`)}
                      >
                        Poptat apartmán {apt.id}
                      </a>
                    </div>
                  </div>

                  <ul className="grid list-none grid-cols-2 auto-rows-[min(34vw,220px)] gap-2 sm:gap-4 lg:grid-cols-4 lg:auto-rows-[min(18vw,210px)]">
                    {featured.map((image, photoIndex) => {
                      const isHeroTile = photoIndex === 0;
                      return (
                        <li
                          key={image.src}
                          className={isHeroTile ? "col-span-2 row-span-2" : "col-span-1 row-span-1"}
                        >
                          <button
                            type="button"
                            onClick={() => setLightbox({ images: allImages, start: photoIndex })}
                            aria-label={`${t.apartments.zoom}: ${image.alt}`}
                            className="group relative block size-full cursor-pointer overflow-hidden rounded-xl border border-line bg-dark/10 p-0 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                          >
                            <Image
                              src={withBase(previewPath(image.src))}
                              alt={image.alt}
                              width={image.width}
                              height={image.height}
                              loading={index === 0 && isHeroTile ? "eager" : "lazy"}
                              sizes={
                                isHeroTile
                                  ? "(min-width: 1024px) 570px, 94vw"
                                  : "(min-width: 1024px) 280px, 46vw"
                              }
                              className="size-full object-cover transition duration-300 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                            />
                          </button>
                        </li>
                      );
                    })}
                  </ul>

                  {allImages.length > FEATURED_GALLERY_COUNT ? (
                    <button
                      type="button"
                      onClick={() => setLightbox({ images: allImages, start: FEATURED_GALLERY_COUNT })}
                      className="mt-6 cursor-pointer border-0 bg-transparent p-0 text-[15px] font-semibold text-accent underline-offset-2 transition hover:text-accent-lt hover:underline"
                    >
                      {t.apartments.showAll}
                    </button>
                  ) : null}
                </Reveal>
              </article>
            );
          })}
        </div>
      </div>

      {lightbox && (
        <Lightbox
          images={lightbox.images}
          start={lightbox.start}
          onClose={() => setLightbox(null)}
          labels={{
            close: t.apartments.close,
            prev: t.apartments.prev,
            next: t.apartments.next,
          }}
        />
      )}
    </section>
  );
}
