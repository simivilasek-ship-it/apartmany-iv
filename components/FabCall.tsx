"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getDict, PHONE_HREF } from "@/lib/content";
import { routes, type Locale, type PageKey } from "@/lib/site";

export function FabCall({ locale, page }: { locale: Locale; page: PageKey }) {
  const [hidden, setHidden] = useState(page === "home");

  useEffect(() => {
    const hero = document.querySelector(".hero");
    const form = document.getElementById("poptavka");
    if (!hero || !form) return;

    const visible = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      setHidden(visible.size > 0);
    });
    observer.observe(hero);
    observer.observe(form);
    return () => observer.disconnect();
  }, []);

  if (hidden) return null;
  return (
    <nav
      aria-label="Rychlý kontakt"
      className="mobile-contact fixed inset-x-0 bottom-0 z-[900] grid grid-cols-2 gap-3 border-t border-line bg-bg px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom,0px))] text-center text-sm font-semibold md:hidden"
    >
      <a href={PHONE_HREF} className="rounded-lg border border-accent py-3 text-accent no-underline">
        Zavolat
      </a>
      <Link
        href={`${routes.home}#poptavka`}
        className="rounded-lg bg-accent py-3 text-white no-underline"
      >
        {getDict(locale).nav.call}
      </Link>
    </nav>
  );
}
