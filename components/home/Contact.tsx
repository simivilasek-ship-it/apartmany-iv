import type { ReactNode } from "react";
import { Reveal } from "@/components/Reveal";
import { ContactForm } from "@/components/home/ContactForm";
import { IconWhatsApp } from "@/components/icons";
import {
  ADDRESS_FULL,
  BOOKING_URL,
  ctaAccentOutline,
  ctaPrimary,
  EMAIL,
  EMAIL_HREF,
  getDict,
  GOOGLE_MAPS_EMBED,
  GOOGLE_MAPS_LINK,
  HAS_EMAIL,
  HAS_PHONE,
  HAS_WHATSAPP,
  PHONE_HREF,
  PHONE_LABEL,
  whatsappHref,
} from "@/lib/content";
import { sectionIds, type Locale } from "@/lib/site";

function ContactLine({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div>
      <p className="m-0 text-[11px] font-semibold tracking-[1px] text-soft uppercase">{label}</p>
      <div className="mt-1.5 text-[15px] leading-snug font-semibold text-dark">{children}</div>
    </div>
  );
}

export function Contact({ locale }: { locale: Locale }) {
  const t = getDict(locale);

  return (
    <section
      id={sectionIds.contact}
      className="scroll-mt-[calc(var(--nav-h)+24px)] border-t border-line bg-bg pt-16 pb-28 md:pt-20 md:pb-20 lg:pt-[100px] lg:pb-[100px]"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <Reveal className="mb-12 max-w-[40rem] md:mb-16">
          <h2 className="m-0 text-[clamp(1.75rem,5vw,2.6rem)] leading-[1.15] font-bold text-dark">
            {t.booking.title}
          </h2>
          <p className="mt-4 text-[15px] leading-[1.8] text-mid">{t.booking.subtitle}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={ctaPrimary}
            >
              {t.booking.bookingCta}
            </a>
            <a href="#poptavka" className={ctaAccentOutline}>
              {t.booking.inquiryCta}
            </a>
          </div>
        </Reveal>

        <Reveal className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-[64px]">
          <div>
            <p className="mb-3 block text-[11px] font-semibold tracking-[0.08em] text-soft uppercase">
              {t.contact.eyebrow}
            </p>
            <h2 className="mb-6 text-[clamp(1.75rem,5vw,2.6rem)] leading-[1.15] font-bold">
              {t.contact.title}
            </h2>
            <p className="mb-8 text-[15px] leading-[1.8] text-pretty text-mid">
              {t.contact.subtitle}
            </p>

            <div className="flex flex-col gap-5">
              <div>
                <p className="m-0 text-[11px] font-semibold tracking-[1px] text-soft uppercase">
                  {t.contact.phonePrimary}
                </p>
                {HAS_PHONE ? (
                  <a
                    href={PHONE_HREF}
                    className="mt-1.5 inline-block text-[28px] leading-tight font-semibold text-dark no-underline transition hover:text-accent"
                  >
                    {PHONE_LABEL}
                  </a>
                ) : (
                  <p className="mt-1.5 text-[22px] leading-tight font-semibold text-soft">
                    {t.contact.phonePlaceholder}
                  </p>
                )}
                <p className="mt-3 max-md:pr-14 text-[15px] leading-[1.8] text-pretty text-mid">
                  {t.contact.bestPriceNote}
                </p>
              </div>

              {HAS_WHATSAPP ? (
                <a
                  href={whatsappHref(locale)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${ctaPrimary} gap-2.5 max-md:w-full`}
                >
                  <IconWhatsApp className="size-5 shrink-0" />
                  <span>{t.contact.whatsappCta}</span>
                </a>
              ) : null}

              <ContactLine label={t.contact.email}>
                {HAS_EMAIL ? (
                  <a
                    href={EMAIL_HREF}
                    className="break-all text-dark no-underline transition hover:text-accent"
                  >
                    {EMAIL}
                  </a>
                ) : (
                  <span className="break-all text-soft">{t.contact.emailPlaceholder}</span>
                )}
              </ContactLine>

              <ContactLine label={t.contact.address}>
                <p className="m-0 text-pretty">{ADDRESS_FULL}</p>
              </ContactLine>
            </div>

            <div className="mt-8 overflow-hidden rounded-xl border border-line bg-card shadow-[0_2px_8px_rgba(36,39,43,0.07)]">
              <iframe
                title={t.surroundings.mapTitle}
                src={GOOGLE_MAPS_EMBED}
                className="block h-[240px] w-full border-0 sm:h-[280px] lg:h-[320px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <a
              href={GOOGLE_MAPS_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block text-sm font-semibold text-accent no-underline transition hover:text-accent-lt"
            >
              {t.surroundings.openMap}
            </a>
          </div>

          <div id="poptavka" className="scroll-mt-[calc(var(--nav-h)+12px)]">
            <ContactForm locale={locale} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
