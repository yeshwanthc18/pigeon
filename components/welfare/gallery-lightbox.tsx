"use client";

import type { RefObject } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

import { EASE } from "@/lib/motion";
import type { GalleryPhoto as GalleryPhotoData } from "@/lib/welfare-data";

type GalleryLightboxProps = {
  photos: GalleryPhotoData[];
  index: number | null;
  onClose: () => void;
  onStep: (delta: number) => void;
  onSelect: (index: number) => void;
  closeRef: RefObject<HTMLButtonElement | null>;
  dialogRef: RefObject<HTMLDivElement | null>;
};

export function GalleryLightbox({
  photos,
  index,
  onClose,
  onStep,
  onSelect,
  closeRef,
  dialogRef,
}: GalleryLightboxProps) {
  const reduce = useReducedMotion();
  const current = index === null ? null : photos[index];
  const total = photos.length;

  return (
    <AnimatePresence>
      {current && index !== null && (
        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={`${current.when}. ${current.caption}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0 : 0.25 }}
          className="fixed inset-0 z-[100] flex flex-col bg-[#07100C]/95 p-4 backdrop-blur-sm sm:p-8"
          onClick={onClose}
        >
          <div
            className="flex items-center justify-between text-[#F5F2EC]"
            onClick={(event) => event.stopPropagation()}
          >
            <p className="text-sm tabular-nums text-white/60">
              {index + 1} / {total}
            </p>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 transition-colors hover:bg-white hover:text-[#101914] focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            >
              <X size={18} aria-hidden />
            </button>
          </div>

          <div
            className="relative flex min-h-0 flex-1 items-center justify-center"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => onStep(-1)}
              aria-label="Previous photo"
              className="absolute left-0 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-black/30 text-white transition-colors hover:bg-white hover:text-[#101914] focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:left-2"
            >
              <ChevronLeft size={20} aria-hidden />
            </button>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={index}
                initial={reduce ? false : { opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: reduce ? 0 : 0.3, ease: EASE }}
                drag={reduce ? false : "x"}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.16}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -70) onStep(1);
                  else if (info.offset.x > 70) onStep(-1);
                }}
                className="relative flex h-full w-full cursor-grab items-center justify-center px-14 active:cursor-grabbing sm:px-20"
              >
                <div className="relative flex h-full max-h-full w-full items-center justify-center">
                  <Image
                    src={current.src}
                    alt={current.caption}
                    width={current.w}
                    height={current.h}
                    sizes="90vw"
                    draggable={false}
                    className="max-h-full w-auto max-w-full rounded-md object-contain"
                  />

                  {/* Image text overlay */}
                  <div className="pointer-events-none absolute inset-x-14 bottom-0 mx-auto max-w-4xl rounded-b-md bg-gradient-to-t from-black/90 via-black/50 to-transparent px-6 pb-6 pt-20 sm:inset-x-20">
                    <p className="text-sm font-semibold tracking-wider text-[#E5A9BC]">
                      {current.when}
                    </p>

                    <p className="mt-2 text-base font-medium leading-relaxed text-white sm:text-lg">
                      {current.caption}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <button
              type="button"
              onClick={() => onStep(1)}
              aria-label="Next photo"
              className="absolute right-0 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-black/30 text-white transition-colors hover:bg-white hover:text-[#101914] focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:right-2"
            >
              <ChevronRight size={20} aria-hidden />
            </button>
          </div>

          <div className="mt-4" onClick={(event) => event.stopPropagation()}>
            <p className="mx-auto max-w-3xl text-center text-sm leading-6 text-white/80">
              <b className="font-semibold text-[#E5A9BC]">{current.when}</b> ·{" "}
              {current.caption}
            </p>

            <div className="mt-4 flex items-center justify-center gap-2 overflow-x-auto pb-1">
              {photos.map((photo, photoIndex) => (
                <button
                  key={photo.src}
                  type="button"
                  onClick={() => onSelect(photoIndex)}
                  aria-label={`Show photo ${photoIndex + 1} of ${total}: ${photo.caption}`}
                  aria-current={photoIndex === index ? "true" : undefined}
                  className={`relative h-12 w-20 shrink-0 overflow-hidden rounded-md ring-offset-2 ring-offset-[#07100C] transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white ${
                    photoIndex === index
                      ? "opacity-100 ring-2 ring-[#E5A9BC]"
                      : "opacity-45 hover:opacity-80"
                  }`}
                >
                  <Image
                    src={photo.src}
                    alt=""
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>

            <p className="mt-2 hidden text-center text-[11px] uppercase tracking-[0.16em] text-white/35 sm:block">
              Swipe or use arrow keys · Esc to close
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
