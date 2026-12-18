import type { ReactNode } from "react";
import { FabCall } from "@/components/FabCall";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import type { Locale, PageKey } from "@/lib/site";

export function SiteChrome({
  locale,
  page,
  children,
  jsonLd,
}: {
  locale: Locale;
  page: PageKey;
  children: ReactNode;
  jsonLd?: object | object[];
}) {
  const blocks = jsonLd == null ? [] : Array.isArray(jsonLd) ? jsonLd : [jsonLd];

  return (
    <>
      {blocks.map((data, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(data).replace(/</g, "\\u003c"),
          }}
        />
      ))}
      <Header locale={locale} page={page} />
      <main className="pb-[calc(5.5rem+env(safe-area-inset-bottom,0px))] md:pb-0">
        {children}
      </main>
      <Footer locale={locale} />
      <FabCall key={page} locale={locale} page={page} />
    </>
  );
}
