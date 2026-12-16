import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { apartmentsMeta, ctaPrimary, getDict } from "@/lib/content";
import { apartmentHref, routes, type Locale } from "@/lib/site";

export function HomeTeasers({ locale }: { locale: Locale }) {
  const t = getDict(locale);

  return (
    <section
      id="apartmany"
      className="scroll-mt-[calc(var(--nav-h)+24px)] border-t border-line bg-bg py-16 pb-28 md:py-20 md:pb-20 lg:py-[100px] lg:pb-[100px]"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <SectionHeader
          align="left"
          title={t.apartments.title}
          subtitle={t.apartments.subtitle}
          className="mb-10 md:mb-14"
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {apartmentsMeta.map((apt, index) => {
            const copy = t.apartments.items[index];

            return (
              <Reveal key={apt.id}>
                <Link
                  href={apartmentHref(apt.sectionId)}
                  className="group flex h-full flex-col rounded-[20px] border border-line bg-card px-6 py-7 no-underline shadow-[0_2px_8px_rgba(36,39,43,0.06)] transition duration-200 hover:-translate-y-0.5 hover:border-accent/35 hover:shadow-[0_8px_24px_rgba(36,39,43,0.08)]"
                >
                  <h3 className="m-0 text-xl font-bold text-dark">{copy.name}</h3>
                  <p className="mt-2 text-sm font-semibold tracking-[0.02em] text-accent">
                    {copy.facts}
                  </p>
                  <p className="mt-3 flex-1 text-[14px] leading-[1.65] text-mid">{copy.text}</p>
                  <span className="mt-5 mb-1 inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition group-hover:text-accent-lt">
                    {t.homeTeaser.viewMore}
                    <span aria-hidden="true">→</span>
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-10">
          <Link href={routes.apartments} className={ctaPrimary}>
            {t.homeTeaser.apartmentsCta}
          </Link>
        </div>
      </div>
    </section>
  );
}
