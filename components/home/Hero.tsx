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
          <p className="hero-kicker">{t.hero.adultsOnly}</p>
          <h1 id="hero-heading">{t.hero.title}</h1>
          <p className="hero-sub">{t.hero.subtitle}</p>

          <div className="hero-actions">
            <Link href={`${routes.home}#poptavka`} className="hero-btn hero-btn-solid">
              {t.hero.ctaPrimary}
            </Link>
            <Link href="#apartmany" className="hero-btn hero-btn-call">
              {t.hero.ctaSecondary}
            </Link>
          </div>

          <ul className="hero-facts">
            {t.hero.facts.map((item) => (
              <li key={item}>
                <span className="hero-tick" aria-hidden="true">
                  ✓
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
