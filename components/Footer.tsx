import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";
import {
  ADDRESS_FULL,
  EMAIL,
  EMAIL_HREF,
  getDict,
  HAS_EMAIL,
  HAS_PHONE,
  OPERATOR_NAME,
  PHONE_HREF,
  PHONE_LABEL,
} from "@/lib/content";
import { routes, sectionHref, type Locale } from "@/lib/site";

export function Footer({ locale }: { locale: Locale }) {
  const t = getDict(locale);

  const links = [
    { href: routes.apartments, label: t.nav.apartments },
    { href: sectionHref("pricing"), label: t.nav.pricing },
    { href: sectionHref("surroundings"), label: t.nav.surroundings },
    { href: sectionHref("faq"), label: t.nav.rules },
    { href: sectionHref("contact"), label: t.nav.contact },
    { href: routes.privacy, label: t.footer.privacy },
  ];

  return (
    <footer
      id="paticka"
      className="bg-dark pt-12 pb-[calc(7rem+env(safe-area-inset-bottom,0px))] text-white/65 md:pb-10"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6">
        <div className="mb-12 grid grid-cols-1 gap-8 md:grid-cols-[1.1fr_auto_auto] md:gap-10 lg:gap-[60px]">
          <div>
            <BrandLogo light className="mb-4" size="sm" />
            <p className="max-w-sm text-[13px] leading-[1.75] text-white/60">
              {t.footer.description}
              <br />
              {t.footer.operator}: {OPERATOR_NAME}
              <br />
              {ADDRESS_FULL}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-1 sm:flex sm:flex-col sm:gap-2.5">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="py-1.5 text-sm text-white/65 no-underline transition-colors duration-200 hover:text-accent-warm sm:py-0"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex flex-col gap-2.5">
            {HAS_PHONE ? (
              <a
                href={PHONE_HREF}
                className="py-1 text-sm text-white/75 no-underline transition-colors duration-200 hover:text-accent-warm sm:py-0"
              >
                {PHONE_LABEL}
              </a>
            ) : (
              <span className="py-1 text-sm text-white/55 sm:py-0">{PHONE_LABEL}</span>
            )}
            {HAS_EMAIL ? (
              <a
                href={EMAIL_HREF}
                className="py-1 text-sm text-white/75 no-underline transition-colors duration-200 hover:text-accent-warm sm:py-0"
              >
                {EMAIL}
              </a>
            ) : (
              <span className="py-1 break-all text-sm text-white/55 sm:py-0">{EMAIL}</span>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
          <p className="text-[13px] text-white/60">
            © 2026 Apartmány I&amp;V. {t.footer.rights}
          </p>
          <p className="text-[13px] text-white/65">
            {t.footer.madeBy}{" "}
            <a
              href="https://simivilasek.cz"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-white/85 no-underline underline-offset-2 transition-colors duration-200 hover:text-accent-warm hover:underline"
            >
              Simon Vilášek
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
