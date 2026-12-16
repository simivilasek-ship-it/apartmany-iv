import Link from "next/link";
import { getDict, HAS_PHONE, PHONE_HREF, PHONE_LABEL } from "@/lib/content";
import { sectionHref, type Locale } from "@/lib/site";

export function FabCall({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const href = HAS_PHONE ? PHONE_HREF : sectionHref("contact");
  const label = HAS_PHONE ? `${t.nav.call} ${PHONE_LABEL}` : t.nav.call;
  const className =
    "fixed right-4 bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-[900] inline-flex size-11 items-center justify-center rounded-full bg-accent text-white shadow-[0_8px_24px_rgba(139,46,60,0.4)] no-underline transition hover:bg-accent-lt md:hidden sm:right-5";

  if (HAS_PHONE) {
    return (
      <a href={href} aria-label={label} className={className}>
        <PhoneIcon />
      </a>
    );
  }

  return (
    <Link href={href} aria-label={label} className={className}>
      <MessageIcon />
    </Link>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5 shrink-0 fill-current" aria-hidden="true">
      <path d="M6.62 10.79C8.06 13.62 10.38 15.94 13.21 17.38L15.41 15.18C15.69 14.9 16.08 14.82 16.43 14.93C17.55 15.3 18.75 15.5 20 15.5C20.55 15.5 21 15.95 21 16.5V20C21 20.55 20.55 21 20 21C10.61 21 3 13.39 3 4C3 3.45 3.45 3 4 3H7.5C8.05 3 8.5 3.45 8.5 4C8.5 5.25 8.7 6.45 9.07 7.57C9.18 7.92 9.1 8.31 8.82 8.59L6.62 10.79Z" />
    </svg>
  );
}

function MessageIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-6 shrink-0 fill-current" aria-hidden="true">
      <path d="M20 2H4C2.9 2 2 2.9 2 4V22L6 18H20C21.1 18 22 17.1 22 16V4C22 2.9 21.1 2 20 2ZM20 16H5.2L4 17.2V4H20V16Z" />
    </svg>
  );
}
