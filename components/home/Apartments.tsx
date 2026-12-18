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
  const [lightbox, setLightbox] = useState<{ images: GalleryImage[]; start: number } | null>(
    null,
  );

  return (
    <section className="border-t border-line bg-bg py-16 pb-28 md:py-20 md:pb-20 lg:py-[100px] lg:pb-[100px]">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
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
              <article
                key={apt.id}
                id={apt.sectionId}
                className="scroll-mt-6"
              >
                <Reveal>
                  <div className="mb-6 max-w-[40rem] md:mb-8">
                    <h2 className="m-0 text-[clamp(1.35rem,3vw,1.85rem)] font-bold text-dark">
                      {copy.name}
                    </h2>
                    <p className="mt-2 text-sm font-semibold tracking-[0.02em] text-accent">
                      {copy.facts}
                    </p>
                    <p className="mt-3 text-[15px] leading-[1.75] text-pretty text-mid">
                      {copy.text}
                    </p>
                    <div className="mt-5 flex flex-wrap items-center gap-4">
                      <strong>{czk(ratesFor(apt.id).price)} za noc</strong>
                      <a className={ctaPrimary} href={withBase(`${routes.home}?apartman=${apt.id}#poptavka`)}>
                        Poptat apartmán {apt.id}
                      </a>
                    </div>
                  </div>

                  <ul className="grid list-none grid-cols-2 auto-rows-[140px] gap-3 sm:auto-rows-[190px] sm:gap-4 lg:grid-cols-4 lg:auto-rows-[210px]">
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

      <Lightbox
        images={lightbox?.images ?? []}
        start={lightbox ? lightbox.start : null}
        onClose={() => setLightbox(null)}
        labels={{
          close: t.apartments.close,
          prev: t.apartments.prev,
          next: t.apartments.next,
        }}
      />
    </section>
  );
}
