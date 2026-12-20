import { getDict } from "@/lib/content";
import type { Locale } from "@/lib/site";

const paths = [
  "M2 9 12 3l10 6H2Zm10 0v12M8 21h8M3 13v4h5m-4 0v4m17-8v4h-5m4 0v4",
  "M6 3h12a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3Zm4 14V7h3a3 3 0 0 1 0 6h-3",
  "M4 3h16v18H4zM4 9h16M8 6h.1M12 6h.1M16 6h.1M8 13h8v5H8z",
  "M2 8a16 16 0 0 1 20 0M5 12a11 11 0 0 1 14 0m-11 4a6 6 0 0 1 8 0m-4 4h.01",
];

export function HomeHighlights({ locale }: { locale: Locale }) {
  return (
    <section aria-label="Vybavení" className="border-y border-line bg-bg-alt">
      <ul className="mx-auto grid max-w-[1200px] grid-cols-2 gap-y-6 px-4 py-7 sm:px-6 md:grid-cols-4 md:py-9">
        {getDict(locale).highlights.items.map((item, index) => (
          <li
            key={item}
            className="flex flex-col items-center justify-center gap-2 text-center text-sm font-medium even:border-l even:border-line md:border-l md:border-line md:first:border-0 lg:flex-row lg:gap-4 lg:text-base"
          >
            <svg
              viewBox="0 0 24 24"
              className="size-7 text-accent"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.45"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d={paths[index]} />
            </svg>
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
