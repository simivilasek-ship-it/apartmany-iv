"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { getDict, HAS_PHONE, PHONE_HREF, PHONE_LABEL } from "@/lib/content";
import { sectionHref, type Locale } from "@/lib/site";

/** Matches Tailwind size-9 / right-3 / bottom-3 used by the FAB. */
const FAB_SIZE_PX = 36;
const FAB_EDGE_PX = 12;
const FAB_PAD_PX = 10;

/** Interactive or text-bearing nodes the FAB must never cover. */
const CONTENT_SELECTOR = [
  "a",
  "button",
  "input",
  "textarea",
  "select",
  "summary",
  "label",
  "p",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "li",
  "figcaption",
  "blockquote",
  "td",
  "th",
  "dt",
  "dd",
  "span",
  "time",
].join(", ");

/** Gallery tiles are buttons/links that only wrap media — covering those is fine. */
function isMediaOnlyControl(el: Element): boolean {
  if (!el.matches("a, button")) return false;
  const text = el.textContent?.replace(/\s+/g, " ").trim();
  if (text) return false;
  return el.querySelector("img, picture, video, svg") != null;
}

function isContentHit(x: number, y: number): boolean {
  const stack = document.elementsFromPoint(x, y);
  for (const node of stack) {
    if (!(node instanceof Element)) continue;
    if (node.closest("[data-fab-call]")) continue;

    const content = node.closest(CONTENT_SELECTOR);
    if (!(content instanceof Element) || content.closest("[data-fab-call]")) continue;
    if (isMediaOnlyControl(content)) continue;

    if (content.matches("a, button, input, textarea, select, summary, label")) {
      return true;
    }

    const text = content.textContent?.replace(/\s+/g, " ").trim();
    if (text) return true;
  }
  return false;
}

function readSafeAreaBottom(): number {
  const probe = document.createElement("div");
  probe.style.cssText =
    "position:fixed;bottom:0;left:0;height:env(safe-area-inset-bottom,0px);visibility:hidden;pointer-events:none";
  document.body.appendChild(probe);
  const value = probe.getBoundingClientRect().height;
  probe.remove();
  return value;
}

function fabZoneOverlapsContent(safeAreaBottom: number): boolean {
  const bottomOffset = Math.max(FAB_EDGE_PX, safeAreaBottom);
  const right = window.innerWidth - FAB_EDGE_PX;
  const left = right - FAB_SIZE_PX;
  const bottom = window.innerHeight - bottomOffset;
  const top = bottom - FAB_SIZE_PX;

  const leftP = left - FAB_PAD_PX;
  const rightP = right + FAB_PAD_PX;
  const topP = top - FAB_PAD_PX;
  const bottomP = bottom + FAB_PAD_PX;
  const midX = (leftP + rightP) / 2;
  const midY = (topP + bottomP) / 2;

  const points: Array<[number, number]> = [
    [leftP + 2, topP + 2],
    [rightP - 2, topP + 2],
    [leftP + 2, bottomP - 2],
    [rightP - 2, bottomP - 2],
    [midX, midY],
    [leftP + 2, midY],
    [rightP - 2, midY],
    [midX, topP + 2],
    [midX, bottomP - 2],
  ];

  for (const [x, y] of points) {
    if (x < 0 || y < 0 || x > window.innerWidth || y > window.innerHeight) continue;
    if (isContentHit(x, y)) return true;
  }
  return false;
}

function applyObscured(el: HTMLElement, obscured: boolean) {
  el.toggleAttribute("data-obscured", obscured);
  el.setAttribute("aria-hidden", obscured ? "true" : "false");
  if (obscured) el.tabIndex = -1;
  else el.removeAttribute("tabindex");
}

export function FabCall({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const href = HAS_PHONE ? PHONE_HREF : sectionHref("contact");
  const label = HAS_PHONE ? `${t.nav.call} ${PHONE_LABEL}` : t.nav.call;
  const [hidden, setHidden] = useState(false);
  const ref = useRef<HTMLAnchorElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const mobile = window.matchMedia("(max-width: 767px)");
    let safeAreaBottom = readSafeAreaBottom();

    const update = () => {
      const shouldHide = mobile.matches ? fabZoneOverlapsContent(safeAreaBottom) : false;
      applyObscured(el, shouldHide);
      setHidden((prev) => (prev === shouldHide ? prev : shouldHide));
    };

    const onResize = () => {
      safeAreaBottom = readSafeAreaBottom();
      update();
    };

    update();
    window.addEventListener("scroll", update, { passive: true, capture: true });
    window.addEventListener("resize", onResize);
    mobile.addEventListener("change", update);
    window.visualViewport?.addEventListener("resize", onResize);
    window.visualViewport?.addEventListener("scroll", update);

    return () => {
      window.removeEventListener("scroll", update, true);
      window.removeEventListener("resize", onResize);
      mobile.removeEventListener("change", update);
      window.visualViewport?.removeEventListener("resize", onResize);
      window.visualViewport?.removeEventListener("scroll", update);
    };
  }, []);

  const className = [
    "fixed right-3 bottom-[max(0.75rem,env(safe-area-inset-bottom,0px))] z-[900]",
    "inline-flex size-9 items-center justify-center rounded-full bg-accent text-white",
    "shadow-[0_8px_24px_rgba(139,46,60,0.4)] no-underline",
    "hover:bg-accent-lt md:hidden",
    "data-[obscured]:pointer-events-none data-[obscured]:opacity-0",
    hidden ? "pointer-events-none opacity-0" : "opacity-100",
  ].join(" ");

  if (HAS_PHONE) {
    return (
      <a
        ref={ref}
        href={href}
        aria-label={label}
        aria-hidden={hidden}
        tabIndex={hidden ? -1 : undefined}
        className={className}
        data-fab-call=""
        data-obscured={hidden ? "" : undefined}
      >
        <PhoneIcon />
      </a>
    );
  }

  return (
    <Link
      ref={ref}
      href={href}
      aria-label={label}
      aria-hidden={hidden}
      tabIndex={hidden ? -1 : undefined}
      className={className}
      data-fab-call=""
      data-obscured={hidden ? "" : undefined}
    >
      <MessageIcon />
    </Link>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-[18px] shrink-0 fill-current" aria-hidden="true">
      <path d="M6.62 10.79C8.06 13.62 10.38 15.94 13.21 17.38L15.41 15.18C15.69 14.9 16.08 14.82 16.43 14.93C17.55 15.3 18.75 15.5 20 15.5C20.55 15.5 21 15.95 21 16.5V20C21 20.55 20.55 21 20 21C10.61 21 3 13.39 3 4C3 3.45 3.45 3 4 3H7.5C8.05 3 8.5 3.45 8.5 4C8.5 5.25 8.7 6.45 9.07 7.57C9.18 7.92 9.1 8.31 8.82 8.59L6.62 10.79Z" />
    </svg>
  );
}

function MessageIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-[18px] shrink-0 fill-current" aria-hidden="true">
      <path d="M20 2H4C2.9 2 2 2.9 2 4V22L6 18H20C21.1 18 22 17.1 22 16V4C22 2.9 21.1 2 20 2ZM20 16H5.2L4 17.2V4H20V16Z" />
    </svg>
  );
}
