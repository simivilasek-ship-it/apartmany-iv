import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import {
  ADDRESS_FULL,
  getDict,
  previewPath,
  getSurroundingsPhotos,
  GOOGLE_MAPS_EMBED,
  GOOGLE_MAPS_LINK,
} from "@/lib/content";
import { withBase } from "@/lib/paths";
import { sectionIds, type Locale } from "@/lib/site";

export function Surroundings({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const photos = getSurroundingsPhotos(locale);

  return (
    <section
      id={sectionIds.surroundings}
      className="scroll-mt-6 border-t border-line bg-bg-alt py-16 pb-32 md:py-20 md:pb-20 lg:py-[100px] lg:pb-[100px]"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <SectionHeader
          align="left"
          title={t.surroundings.title}
          subtitle={t.surroundings.subtitle}
          className="mb-8 md:mb-12"
        />

        <Reveal className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
          <div>
            <ul className="m-0 flex list-none flex-col gap-3 p-0">
              {t.surroundings.points.map((point) => (
                <li
                  key={point}
                  className="border-l-2 border-accent pl-4 text-[15px] leading-[1.7] text-mid"
                >
                  {point}
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <p className="m-0 text-[11px] font-semibold tracking-[1px] text-soft uppercase">
                {t.surroundings.addressLabel}
              </p>
              <p className="mt-2 text-[15px] font-semibold text-dark">{ADDRESS_FULL}</p>
              <a
                href={GOOGLE_MAPS_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block text-[15px] font-semibold text-accent no-underline transition hover:text-accent-lt"
              >
                {t.surroundings.openMap}
              </a>
            </div>

            {photos.length > 0 ? (
              <div className="mt-8 grid grid-cols-2 gap-3">
                {photos.map((photo) => (
                  <figure key={photo.src}>
                    <div className="aspect-[4/3] overflow-hidden rounded-xl border border-line">
                      <Image
                        src={withBase(previewPath(photo.src))}
                        alt={photo.alt}
                        width={photo.width}
                        height={photo.height}
                        loading="lazy"
                        sizes="(min-width: 1024px) 280px, 46vw"
                        className="size-full object-cover"
                      />
                    </div>
                    <figcaption className="mt-2 text-sm text-mid">{photo.alt}</figcaption>
                  </figure>
                ))}
              </div>
            ) : null}
          </div>

          <div className="overflow-hidden rounded-xl border border-line bg-bg shadow-[0_2px_8px_rgba(36,39,43,0.07)]">
            <iframe
              title={t.surroundings.mapTitle}
              src={GOOGLE_MAPS_EMBED}
              className="block h-[320px] w-full border-0 md:h-[420px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
