"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import type { GalleryImage } from "@/lib/content";
import { withBase } from "@/lib/paths";

export function Lightbox({
  images,
  start,
  onClose,
  labels,
}: {
  images: GalleryImage[];
  start: number | null;
  onClose: () => void;
  labels: { close: string; prev: string; next: string };
}) {
  const open = start !== null;
  const [index, setIndex] = useState(0);
  const [shown, setShown] = useState(false);

  const close = useCallback(() => {
    setShown(false);
    document.body.style.overflow = "";
    window.setTimeout(onClose, 200);
  }, [onClose]);

  useEffect(() => {
    if (!open || start === null) return;
    setIndex(start);
    setShown(false);
    document.body.style.overflow = "hidden";
    const frame = requestAnimationFrame(() => setShown(true));
    return () => {
      cancelAnimationFrame(frame);
      document.body.style.overflow = "";
    };
  }, [open, start]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft")
        setIndex((current) => (current - 1 + images.length) % images.length);
      if (event.key === "ArrowRight")
        setIndex((current) => (current + 1) % images.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, images.length, close]);

  function step(delta: number) {
    setIndex((current) => (current + delta + images.length) % images.length);
  }

  if (!open) return null;
  const image = images[index];
  if (!image) return null;

  return (
    <div
      className={`fixed inset-0 z-[9500] flex flex-col items-center justify-center bg-black/95 px-4 py-14 transition-opacity duration-200 ${
        shown ? "opacity-100" : "opacity-0"
      }`}
      role="dialog"
      aria-modal="true"
      aria-label={image.alt}
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
      onTouchStart={(event) => {
        event.currentTarget.dataset.x = String(event.touches[0]?.clientX ?? 0);
      }}
      onTouchEnd={(event) => {
        const startX = Number(event.currentTarget.dataset.x ?? 0);
        const delta = startX - (event.changedTouches[0]?.clientX ?? startX);
        if (Math.abs(delta) > 40) step(delta > 0 ? 1 : -1);
      }}
    >
      <button
        type="button"
        className="absolute top-4 right-5 z-[2] flex size-11 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/40 text-xl text-white/85 transition hover:bg-white/15 hover:text-white"
        aria-label={labels.close}
        onClick={close}
      >
        ×
      </button>
      <button
        type="button"
        className="absolute top-1/2 left-3 z-[2] flex size-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/40 text-[30px] leading-none text-white/80 transition hover:border-accent-warm hover:bg-white/15 hover:text-white sm:left-5"
        aria-label={labels.prev}
        onClick={() => step(-1)}
      >
        ‹
      </button>
      <Image
        src={withBase(image.src)}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes="90vw"
        className="block h-auto max-h-[80vh] w-auto max-w-[90vw] rounded-sm object-contain"
        style={{ maxWidth: `min(90vw, ${image.width}px)`, maxHeight: `min(80vh, ${image.height}px)` }}
      />
      <button
        type="button"
        className="absolute top-1/2 right-3 z-[2] flex size-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/40 text-[30px] leading-none text-white/80 transition hover:border-accent-warm hover:bg-white/15 hover:text-white sm:right-5"
        aria-label={labels.next}
        onClick={() => step(1)}
      >
        ›
      </button>
      <div className="mt-4 text-center">
        <p className="text-sm text-white/85">{image.alt}</p>
        <p className="mt-1 text-xs tracking-[2px] text-white/50">
          {index + 1} / {images.length}
        </p>
      </div>
    </div>
  );
}
