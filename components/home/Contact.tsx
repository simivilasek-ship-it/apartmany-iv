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
  GOOGLE_MAPS_LINK,
  HAS_EMAIL,
  HAS_PHONE,
  HAS_WHATSAPP,
  PHONE_HREF,
  PHONE_LABEL,
  whatsappHref,
} from "@/lib/content";
import { sectionIds, type Locale } from "@/lib/site";

function ContactLine({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <p className="m-0 text-[11px] font-semibold tracking-[1px] text-mid uppercase">{label}</p>
      <div className="mt-1.5 text-[15px] leading-snug font-semibold text-dark">{children}</div>
    </div>
  );
}

export function Contact({ locale }: { locale: Locale }) {
  const t = getDict(locale);

  return (
    <section
      id={sectionIds.contact}
      className="scroll-mt-6 border-t border-line bg-bg py-14 md:py-18 lg:py-22"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6">
        <Reveal className="grid grid-cols-1 items-start gap-9 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="min-w-0">
            <div className="mb-8 max-w-[40rem] border-b border-line pb-8">
              <h2 className="m-0 text-[clamp(2rem,4vw,2.875rem)] leading-[1.15] font-semibold tracking-[-0.03em] text-dark">
                {t.booking.title}
              </h2>
              <p className="mt-4 text-[15px] leading-[1.8] text-mid">{t.booking.subtitle}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href="#poptavka" className={`${ctaPrimary} lg:hidden`}>
                  {t.booking.inquiryCta}
                </a>
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={ctaAccentOutline}
                >
                  {t.booking.bookingCta}
                </a>
              </div>
            </div>
            <div className="flex flex-col gap-5">
              <div>
                <p className="m-0 text-[11px] font-semibold tracking-[1px] text-mid uppercase">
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
                  <p className="mt-1.5 text-[22px] leading-tight font-semibold text-mid">
                    {t.contact.phonePlaceholder}
                  </p>
                )}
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
                  <span className="break-all text-mid">{t.contact.emailPlaceholder}</span>
                )}
              </ContactLine>

              <ContactLine label={t.contact.address}>
                <p className="m-0 text-pretty">{ADDRESS_FULL}</p>
              </ContactLine>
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

          <div id="poptavka" className="min-w-0 scroll-mt-3">
            <ContactForm locale={locale} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
