"use client";

import { useMemo, useState } from "react";
import { AnimatePresence } from "framer-motion";

import { Reveal } from "@/components/site/animated";
import { useGalleryLightbox } from "@/hooks/use-gallery-lightbox";
import { gallery } from "@/lib/welfare-data";

import { GalleryLightbox } from "./gallery-lightbox";
import { GalleryPhoto } from "./gallery-photo";

const yearOf = (when: string) => when.match(/\d{4}/)?.[0] ?? when;
const yearFilters = [
  "All",
  ...Array.from(new Set(gallery.photos.map((photo) => yearOf(photo.when)))).sort().reverse(),
];

export function GallerySection() {
  const [filter, setFilter] = useState("All");
  const photos = useMemo(
    () =>
      filter === "All"
        ? gallery.photos
        : gallery.photos.filter((photo) => yearOf(photo.when) === filter),
    [filter],
  );
  const { openIndex, open, close, step, select, closeRef, dialogRef } =
    useGalleryLightbox(photos.length);

  return (
    <section
      id="gallery"
      className="container-pigeon scroll-mt-24 pb-24 pt-16 md:pb-32 md:pt-24"
      aria-labelledby="welfare-gallery"
    >
      <Reveal>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-4 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8A1538]">
              <span aria-hidden className="h-px w-7 bg-[#8A1538]/60" />
              The gallery
            </p>
            <h2
              id="welfare-gallery"
              className="font-display text-[clamp(2rem,4vw,3.4rem)] font-medium leading-[1.05] tracking-[-0.045em] text-balance"
            >
              {gallery.title}
            </h2>
          </div>

          <div role="group" aria-label="Filter photos by year" className="flex flex-wrap gap-2">
            {yearFilters.map((year) => {
              const isActive = filter === year;
              return (
                <button
                  key={year}
                  type="button"
                  onClick={() => setFilter(year)}
                  aria-pressed={isActive}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8A1538] ${
                    isActive
                      ? "bg-[#101914] text-[#F5F2EC]"
                      : "bg-white text-[#101914]/65 ring-1 ring-[#101914]/10 hover:text-[#101914] hover:ring-[#8A1538]/40"
                  }`}
                >
                  {year}
                </button>
              );
            })}
          </div>
        </div>
      </Reveal>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {photos.map((photo, index) => (
            <GalleryPhoto key={photo.src} photo={photo} index={index} onOpen={open} />
          ))}
        </AnimatePresence>
      </div>

      <GalleryLightbox
        photos={photos}
        index={openIndex}
        onClose={close}
        onStep={step}
        onSelect={select}
        closeRef={closeRef}
        dialogRef={dialogRef}
      />
    </section>
  );
}
