import Image from "next/image";
import Link from "next/link";
import { getDict, getHeroPhoto } from "@/lib/content";
import { withBase } from "@/lib/paths";
import { routes, sectionHref, type Locale } from "@/lib/site";

export function Hero({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const photoDesktop = getHeroPhoto(locale, "desktop");
  const photoMobile = getHeroPhoto(locale, "mobile");

  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="hero-media" aria-hidden="true">
        <Image
          src={withBase(photoMobile.src)}
          alt=""
          width={photoMobile.width}
          height={photoMobile.height}
          preload
          fetchPriority="high"
          sizes="100vw"
          className="hero-photo hero-photo--mobile"
        />
        <Image
          src={withBase(photoDesktop.src)}
          alt=""
          width={photoDesktop.width}
          height={photoDesktop.height}
          preload
          fetchPriority="high"
          sizes="50vw"
          className="hero-photo hero-photo--desktop"
        />
      </div>

      <div className="hero-shell">
        <div className="hero-copy">
          <p className="hero-kicker">{t.hero.adultsOnly}</p>
          <h1 id="hero-heading">{t.hero.title}</h1>
          <p className="hero-sub">{t.hero.subtitle}</p>

          <div className="hero-actions">
            <Link href={sectionHref("contact")} className="hero-btn hero-btn-solid">
              {t.hero.ctaPrimary}
            </Link>
            <Link href={`${routes.home}#poptavka`} className="hero-btn hero-btn-call">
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
