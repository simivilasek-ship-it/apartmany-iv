import type { ReactNode } from "react";
import type { Locale } from "@/lib/site";
import "@fontsource/barlow/latin-400.css";
import "@fontsource/barlow/latin-500.css";
import "@fontsource/barlow/latin-600.css";
import "@fontsource/barlow/latin-700.css";
import "@fontsource/barlow/latin-ext-400.css";
import "@fontsource/barlow/latin-ext-500.css";
import "@fontsource/barlow/latin-ext-600.css";
import "@fontsource/barlow/latin-ext-700.css";
import "@/app/globals.css";

export const siteViewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#8b2e3c",
};

export function DocumentShell({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  return (
    <html lang={locale}>
      <body className="bg-bg font-sans text-ink antialiased">{children}</body>
    </html>
  );
}
