import { Apartments } from "@/components/home/Apartments";
import { SiteChrome } from "@/components/SiteChrome";
import type { Locale } from "@/lib/site";

export function ApartmentsPage({ locale }: { locale: Locale }) {
  return (
    <SiteChrome locale={locale} page="apartments">
      <div className="pt-[var(--nav-h)] [&>section:first-child]:border-t-0">
        <Apartments locale={locale} />
      </div>
    </SiteChrome>
  );
}
