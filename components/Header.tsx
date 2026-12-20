"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { BrandLogo } from "@/components/BrandLogo";
import { getDict } from "@/lib/content";
import { routes, sectionHref, type Locale, type PageKey } from "@/lib/site";

export function Header({ locale, page }: { locale: Locale; page: PageKey }) {
  const t = getDict(locale);
  const toggle = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [desktop, setDesktop] = useState(false);

  const links: { href: string; id: string; label: string }[] = [
    { href: routes.apartments, id: "apartmany", label: t.nav.apartments },
    { href: sectionHref("pricing"), id: "cenik", label: t.nav.pricing },
    { href: sectionHref("surroundings"), id: "okoli", label: t.nav.surroundings },
    { href: sectionHref("faq"), id: "faq", label: t.nav.rules },
    { href: `${routes.home}#recenze`, id: "recenze", label: "Recenze" },
    { href: sectionHref("contact"), id: "kontakt", label: t.nav.contact },
  ];

  /* Desktop = vždy bílá lišta; mobil home nahoře = průhledné přes fotku */
  const overMobileHero = page === "home" && !scrolled && !open && !desktop;
  const light = overMobileHero;

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const sync = () => {
      setDesktop(mq.matches);
      if (mq.matches) setOpen(false);
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || document.documentElement.scrollTop;
      setScrolled(page === "home" ? y > 24 : true);
      if (page !== "home") {
        setCurrent("");
        return;
      }
      let id = "";
      document.querySelectorAll("main section[id]").forEach((section) => {
        const el = section as HTMLElement;
        if (y >= el.offsetTop - 120) id = el.id;
      });
      setCurrent(id);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [page]);

  return (
    <>
      {open && (
        <button
          aria-label={t.nav.closeMenu}
          tabIndex={-1}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[950] bg-dark/30 lg:hidden"
        />
      )}
      <header
        className={`site-header fixed inset-x-0 top-0 z-[1000] h-[var(--nav-h)] border-0 transition-[background-color,backdrop-filter,box-shadow] duration-300 ease-out ${
          overMobileHero
            ? "site-header--light border-transparent bg-transparent shadow-none backdrop-blur-0"
            : "border-b border-line/60 bg-bg shadow-[0_8px_24px_rgba(36,39,43,0.08)]"
        }`}
      >
        <nav
          className="mx-auto flex h-full max-w-[1200px] items-center justify-between gap-4 px-5 sm:px-6"
          onKeyDown={(event) => {
            if (open && event.key === "Escape") {
              setOpen(false);
              toggle.current?.focus();
            }
          }}
          onBlur={(event) => {
            if (open && event.relatedTarget && !event.currentTarget.contains(event.relatedTarget))
              setOpen(false);
          }}
        >
          <Link
            href={routes.home}
            className="flex shrink-0 items-center no-underline"
            onClick={() => setOpen(false)}
            aria-label="Apartmány I&V"
          >
            <BrandLogo
              priority
              light={light}
              className={light ? "drop-shadow-[0_1px_3px_rgba(0,0,0,0.65)]" : ""}
            />
          </Link>

          <button
            type="button"
            ref={toggle}
            aria-controls="site-menu"
            className={`menu-toggle -mr-2 flex size-11 cursor-pointer flex-col items-center justify-center gap-[5px] border-0 bg-transparent p-0 lg:hidden ${open ? "is-open" : ""} ${light ? "menu-toggle--light" : ""}`}
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className={`block h-0.5 w-6 rounded-sm transition-colors duration-300 ${light ? "bg-[#f6f3ef]" : "bg-dark"}`}
              />
            ))}
          </button>

          <ul
            id="site-menu"
            className={`nav-menu flex list-none items-center gap-0.5 ${open ? "is-open" : ""}`}
          >
            {links.map((link) => {
              const active =
                (link.id === "apartmany" && page === "apartments") ||
                (page === "home" && current === link.id);
              return (
                <li key={link.id}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`rounded-lg px-2.5 py-2 text-[15px] font-medium no-underline transition duration-200 xl:px-3 ${
                      light
                        ? active
                          ? "text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.65)]"
                          : "text-white/95 drop-shadow-[0_1px_3px_rgba(0,0,0,0.65)] hover:bg-white/10 hover:text-white"
                        : active
                          ? "text-accent hover:bg-[rgba(36,39,43,0.06)]"
                          : "text-mid hover:bg-[rgba(36,39,43,0.06)] hover:text-dark"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}

            <li>
              <Link
                href={`${routes.home}#poptavka`}
                onClick={() => setOpen(false)}
                className="nav-cta ml-2 inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-[11px] text-[15px] font-semibold text-white! no-underline transition duration-200 hover:-translate-y-px hover:bg-accent-lt xl:px-5"
              >
                <span>{t.nav.call}</span>
              </Link>
            </li>
          </ul>
        </nav>
      </header>
    </>
  );
}
