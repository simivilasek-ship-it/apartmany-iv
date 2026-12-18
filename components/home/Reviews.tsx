"use client";

import { useId, useState } from "react";
import { Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { BOOKING_URL, ctaAccentOutline, getDict } from "@/lib/content";
import type { Locale } from "@/lib/site";
import "swiper/css";
import "swiper/css/navigation";

function ReviewCard({
  name,
  country,
  text,
  source,
  showMore,
  showLess,
}: {
  name: string;
  country: string;
  text: string;
  source: string;
  showMore: string;
  showLess: string;
}) {
  const [expanded, setExpanded] = useState(false);
  const needsTruncate = text.length > 120;

  return (
    <figure className="review-card flex h-full flex-col rounded-[14px] border border-line bg-bg px-5 py-6 sm:px-6 sm:py-7">
      <blockquote
        className={`m-0 flex-1 text-[15px] leading-[1.7] text-mid ${
          expanded || !needsTruncate ? "" : "line-clamp-5 min-h-[7.5rem]"
        }`}
      >
        „{text}“
      </blockquote>
      {needsTruncate ? (
        <button
          type="button"
          aria-expanded={expanded}
          onClick={() => setExpanded((value) => !value)}
          className="mt-3 self-start border-0 bg-transparent p-0 text-sm font-semibold text-accent cursor-pointer hover:text-accent-lt"
        >
          {expanded ? showLess : showMore}
        </button>
      ) : (
        <span className="mt-3 block h-5" aria-hidden="true" />
      )}
      <figcaption className="mt-5 border-t border-line pt-4">
        <p className="m-0 text-[15px] font-semibold text-dark">{name}</p>
        <p className="m-0 mt-1 text-[13px] text-soft">
          {country} · {source}
        </p>
      </figcaption>
    </figure>
  );
}

export function Reviews({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const uid = useId().replace(/:/g, "");
  const prevClass = `reviews-prev-${uid}`;
  const nextClass = `reviews-next-${uid}`;

  return (
    <section
      id="recenze"
      className="scroll-mt-3 border-t border-line bg-bg-alt py-16 md:py-20 lg:py-[100px]"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mb-8 flex flex-col gap-6 sm:mb-10 sm:flex-row sm:items-end sm:justify-between md:mb-12">
          <SectionHeader
            align="left"
            title={t.reviews.title}
            subtitle={t.reviews.subtitle}
            className="!mb-0"
          />
          <div className="flex shrink-0 items-center gap-3">
            <button
              type="button"
              className={`${prevClass} review-nav`}
              aria-label={t.reviews.prev}
            >
              ‹
            </button>
            <button
              type="button"
              className={`${nextClass} review-nav`}
              aria-label={t.reviews.next}
            >
              ›
            </button>
          </div>
        </div>

        <Reveal>
          <Swiper
            modules={[Navigation]}
            navigation={{
              prevEl: `.${prevClass}`,
              nextEl: `.${nextClass}`,
            }}
            spaceBetween={16}
            slidesPerView={1}
            slidesPerGroup={1}
            breakpoints={{
              768: { slidesPerView: 2, slidesPerGroup: 1, spaceBetween: 18 },
              1024: { slidesPerView: 3, slidesPerGroup: 1, spaceBetween: 20 },
            }}
            className="reviews-swiper"
          >
            {t.reviews.items.map((item, index) => (
              <SwiperSlide key={`${item.name}-${index}`} className="!h-auto">
                <div className="h-full">
                  <ReviewCard
                    name={item.name}
                    country={item.country}
                    text={item.text}
                    source={t.reviews.source}
                    showMore={t.reviews.showMore}
                    showLess={t.reviews.showLess}
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </Reveal>

        <Reveal className="mt-10">
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={ctaAccentOutline}
          >
            {t.reviews.cta}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
