import { Reveal } from "@/components/Reveal";
import { getDict } from "@/lib/content";
import type { Locale } from "@/lib/site";

export function HomeHighlights({ locale }: { locale: Locale }) {
  const t = getDict(locale);

  return (
    <section className="border-t border-line bg-bg-alt py-10 md:py-12">
      <div className="mx-auto max-w-[1200px] px-6">
        <Reveal className="grid grid-cols-1 items-center gap-8 md:grid-cols-[auto_1fr] md:gap-12">
          <a href="#recenze" aria-label="Přejít na recenze hostů" className="flex items-baseline gap-3 no-underline">
            <p className="m-0 text-[clamp(2.5rem,6vw,3.25rem)] leading-none font-bold tracking-tight text-dark">
              {t.highlights.ratingValue}
            </p>
            <div>
              <p className="m-0 text-sm font-semibold text-dark">{t.highlights.ratingLabel}</p>
              <p className="m-0 mt-0.5 text-[13px] text-mid">{t.highlights.ratingMeta}</p>
            </div>
          </a>

          <ul className="m-0 grid list-none grid-cols-2 gap-x-6 gap-y-3 p-0 sm:grid-cols-4">
            {t.highlights.items.map((item) => (
              <li key={item} className="text-[14px] leading-snug font-medium text-mid">
                <span className="mr-2 text-accent" aria-hidden="true">
                  ✓
                </span>
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
