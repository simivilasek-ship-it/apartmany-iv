"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import type { GalleryImage } from "@/lib/content";
import { withBase } from "@/lib/paths";

export function Lightbox({
  images,
  start,
  onClose,
  labels,
}: {
  images: GalleryImage[];
  start: number;
  onClose: () => void;
  labels: { close: string; prev: string; next: string };
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(start);

  useLayoutEffect(() => {
    const element = dialog.current;
    if (!element) return;
    element.showModal();
    return () => element.close();
  }, []);

  function step(delta: number) {
    setIndex((current) => (current + delta + images.length) % images.length);
  }

  const image = images[index];
  if (!image) return null;

  return (
    <dialog
      ref={dialog}
      className="fixed inset-0 m-0 flex h-dvh max-h-none w-full max-w-none flex-col items-center justify-center bg-black/95 px-4 pt-16 pb-5 text-white backdrop:bg-transparent"
      onCancel={onClose}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") step(-1);
        if (event.key === "ArrowRight") step(1);
      }}
      role="dialog"
      aria-modal="true"
      aria-label={image.alt}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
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
        onClick={onClose}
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
        className="block min-h-0 w-auto max-w-[90vw] rounded-sm object-contain"
        style={{ maxWidth: `min(90vw, ${image.width}px)`, maxHeight: `min(78dvh, ${image.height}px)` }}
      />
      <button
        type="button"
        className="absolute top-1/2 right-3 z-[2] flex size-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/40 text-[30px] leading-none text-white/80 transition hover:border-accent-warm hover:bg-white/15 hover:text-white sm:right-5"
        aria-label={labels.next}
        onClick={() => step(1)}
      >
        ›
      </button>
      <div className="mt-4 shrink-0 text-center" aria-live="polite">
        <p className="text-sm text-white/85">{image.alt}</p>
        <p className="mt-1 text-xs tracking-[2px] text-white/50">
          {index + 1} / {images.length}
        </p>
      </div>
    </dialog>
  );
}
