import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import {
  BOOKING_URL,
  ctaAccentOutline,
  ctaPrimary,
  getDict,
  priceRows,
  pricingIncludes,
} from "@/lib/content";
import { sectionHref, sectionIds, type Locale } from "@/lib/site";

export function Pricing({ locale }: { locale: Locale }) {
  const t = getDict(locale);

  return (
    <section
      id={sectionIds.pricing}
      className="scroll-mt-[calc(var(--nav-h)+24px)] border-t border-line bg-bg py-16 md:py-20 lg:py-[100px]"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <SectionHeader
          align="left"
          title={t.pricing.title}
          subtitle={t.pricing.subtitle}
          className="mb-8 md:mb-12"
        >
          <p className="mt-4 max-w-[560px] max-md:pr-14 text-base leading-[1.75] text-pretty text-mid">
            {t.pricing.bestPriceNote}
          </p>
        </SectionHeader>

        <Reveal className="grid grid-cols-1 items-start gap-7 lg:grid-cols-2 lg:gap-10">
          <div className="rounded-[14px] border border-line bg-card px-6 py-7 shadow-[0_2px_8px_rgba(36,39,43,0.07)] sm:px-8 sm:py-8">
            <h3 className="mb-4 text-lg font-semibold text-dark">{t.pricing.pricesHeading}</h3>
            <ul className="m-0 flex list-none flex-col gap-4 p-0">
              {priceRows.map((row) => (
                <li
                  key={row.name}
                  className="border-b border-line pb-4 last:border-b-0 last:pb-0"
                >
                  <p className="m-0 text-[15px] font-semibold text-dark">{row.name}</p>
                  <p className="mt-1.5 text-[15px] leading-[1.6] text-mid">
                    {t.pricing.priceLabel}:{" "}
                    <span className="font-semibold text-dark">{row.price}</span>
                  </p>
                  <p className="mt-0.5 text-[15px] leading-[1.6] text-mid">
                    {t.pricing.nonRefundableLabel}:{" "}
                    <span className="font-semibold text-dark">{row.nonRefundable}</span>
                  </p>
                </li>
              ))}
            </ul>

            <h3 className="mt-8 mb-4 text-lg font-semibold text-dark">{t.pricing.includesHeading}</h3>
            <ul className="m-0 flex list-none flex-col gap-3 p-0">
              {pricingIncludes.map((row) => (
                <li
                  key={row}
                  className="flex gap-3 text-[15px] leading-[1.7] text-mid"
                >
                  <span className="mt-0.5 text-accent" aria-hidden="true">
                    ✓
                  </span>
                  <span>{row}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 border-t border-line pt-5 text-sm leading-[1.7] text-mid">
              {t.pricing.note}
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={ctaPrimary}
              >
                {t.pricing.bookingCta}
              </a>
              <Link href={sectionHref("contact")} className={ctaAccentOutline}>
                {t.pricing.cta}
              </Link>
            </div>
          </div>

          <div className="rounded-[14px] border border-line bg-card px-6 py-7 shadow-[0_2px_8px_rgba(36,39,43,0.07)] sm:px-8 sm:py-8">
            <h3 className="mb-4 text-lg font-semibold text-dark">{t.rules.title}</h3>
            <p className="mb-5 text-[15px] leading-[1.7] text-mid">{t.rules.subtitle}</p>
            <ul className="m-0 flex list-none flex-col divide-y divide-line p-0">
              {t.rules.items.map((item) => (
                <li key={item} className="py-3.5 text-[15px] leading-[1.7] text-mid first:pt-0 last:pb-0">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
