import Link from "next/link";
import { SiteChrome } from "@/components/SiteChrome";
import { ctaPrimary, getDict } from "@/lib/content";
import { routes, type Locale } from "@/lib/site";

export function NotFoundView({ locale }: { locale: Locale }) {
  const t = getDict(locale);

  return (
    <SiteChrome locale={locale} page="home">
      <div className="flex min-h-[70svh] flex-col items-start justify-center px-6 pt-[var(--nav-h)] pb-24">
        <div className="mx-auto w-full max-w-[640px]">
          <h1 className="mb-4 text-[clamp(1.75rem,5vw,2.4rem)] font-bold text-dark">
            {t.notFound.title}
          </h1>
          <p className="mb-8 text-[15px] leading-[1.7] text-mid">{t.notFound.text}</p>
          <Link href={routes.home} className={ctaPrimary}>
            {t.notFound.back}
          </Link>
        </div>
      </div>
    </SiteChrome>
  );
}
