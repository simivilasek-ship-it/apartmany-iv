import Image from "next/image";
import Link from "next/link";
import { getDict, getHeroPhoto } from "@/lib/content";
import { withBase } from "@/lib/paths";
import { routes, type Locale } from "@/lib/site";

export function Hero({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const photoDesktop = getHeroPhoto(locale, "desktop");
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="hero-media" aria-hidden="true">
        <Image
          src={withBase(photoDesktop.src)}
          alt=""
          width={photoDesktop.width}
          height={photoDesktop.height}
          preload
          fetchPriority="high"
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="hero-photo"
        />
      </div>

      <div className="hero-shell">
        <div className="hero-copy">
          <p className="hero-kicker">{t.hero.kicker}</p>
          <h1 id="hero-heading">{t.hero.title}</h1>
          <p className="hero-sub">{t.hero.subtitle}</p>

          <div className="hero-actions">
            <Link href={`${routes.home}#poptavka`} className="hero-btn hero-btn-solid">
              {t.hero.ctaPrimary}
              <svg
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 12h16m-6-6 6 6-6 6" />
              </svg>
            </Link>
            <Link href="#apartmany" className="hero-btn hero-btn-call">
              {t.hero.ctaSecondary}
            </Link>
          </div>

          <a className="hero-rating" href="#recenze">
            <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-hidden="true">
              <path d="m12 2 3.1 6.35 7.05 1.02-5.1 4.96 1.2 7.01L12 18.03 5.75 21.34l1.2-7.01-5.1-4.96L8.9 8.35Z" />
            </svg>
            <strong>{t.highlights.ratingValue} / 10</strong>
            <span>{t.highlights.ratingLabel}</span>
            <span className="border-l border-current/30 pl-3">{t.highlights.ratingMeta}</span>
          </a>
          <p className="flex items-center gap-2 text-sm font-medium">
            <span aria-hidden="true" className="w-[18px] text-center">✓</span>
            {t.highlights.age}
          </p>
        </div>
      </div>
    </section>
  );
}
