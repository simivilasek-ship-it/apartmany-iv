import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import {
  BOOKING_URL,
  ctaAccentOutline,
  ctaPrimary,
  getDict,
  priceRows,
  czk,
  pricingIncludes,
} from "@/lib/content";
import { routes, sectionIds, type Locale } from "@/lib/site";

export function Pricing({ locale }: { locale: Locale }) {
  const t = getDict(locale);

  return (
    <section
      id={sectionIds.pricing}
      className="scroll-mt-6 border-t border-line bg-bg py-14 md:py-18 lg:py-22"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6">
        <SectionHeader
          align="left"
          title={t.pricing.title}
          subtitle={t.pricing.subtitle}
          className="mb-8 md:mb-12"
        >
          <p className="mt-4 max-w-[560px] text-base leading-[1.75] text-pretty text-mid">
            {t.pricing.bestPriceNote}
          </p>
        </SectionHeader>

        <Reveal className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[1.12fr_1fr] lg:gap-10">
          <div className="rounded-xl border border-line bg-card p-5 sm:p-8">
            <h3 className="mb-4 text-lg font-semibold text-dark">{t.pricing.pricesHeading}</h3>
            <ul className="m-0 flex list-none flex-col gap-4 p-0">
              {priceRows.map((row) => (
                <li key={row.name} className="border-b border-line pb-4 last:border-b-0 last:pb-0">
                  <p className="m-0 text-lg font-semibold text-dark">{row.name}</p>
                  <p className="mt-1.5 flex flex-wrap justify-between gap-x-2 text-[15px] text-mid">
                    {t.pricing.priceLabel}:{" "}
                    <span className="font-semibold whitespace-nowrap text-dark tabular-nums">
                      {czk(row.price)}
                    </span>
                  </p>
                  <p className="mt-0.5 flex flex-wrap justify-between gap-x-2 text-[15px] text-mid">
                    {t.pricing.nonRefundableLabel}:{" "}
                    <span className="font-semibold whitespace-nowrap text-dark tabular-nums">
                      {czk(row.nonRefundable)}
                    </span>
                  </p>
                </li>
              ))}
            </ul>

            <p className="mt-5 border-t border-line pt-5 text-sm leading-[1.7] text-mid">
              {t.pricing.note}
            </p>
            <div className="mt-6 flex flex-col gap-3 md:flex-row md:flex-wrap">
              <Link href={`${routes.home}#poptavka`} className={ctaPrimary}>
                {t.pricing.cta}
              </Link>
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={ctaAccentOutline}
              >
                {t.pricing.bookingCta}
              </a>
            </div>
          </div>

          <div className="rounded-xl border border-line bg-card p-5 sm:p-8">
            <h3 className="mb-4 text-lg font-semibold text-dark">{t.pricing.includesHeading}</h3>
            <ul className="m-0 flex list-none flex-col gap-3 p-0">
              {pricingIncludes.map((row) => (
                <li key={row} className="flex gap-3 text-[15px] leading-[1.7] text-mid">
                  <span className="mt-0.5 text-accent" aria-hidden="true">
                    ✓
                  </span>
                  <span>{row}</span>
                </li>
              ))}
            </ul>
            <h3 className="mt-7 mb-3 border-t border-line pt-6 text-lg font-semibold text-dark">
              {t.rules.title}
            </h3>
            <p className="mb-5 text-[15px] leading-[1.7] text-mid">{t.rules.subtitle}</p>
            <ul className="m-0 flex list-none flex-col divide-y divide-line p-0">
              {t.rules.items.map((item) => (
                <li key={item} className="py-2 text-[15px] leading-[1.7] text-mid first:pt-0 last:pb-0">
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
