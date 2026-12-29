
"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import { EASE } from "@/lib/motion";
import type { GalleryPhoto as GalleryPhotoData } from "@/lib/welfare-data";

type GalleryPhotoProps = {
  photo: GalleryPhotoData;
  index: number;
  onOpen: (index: number, trigger: HTMLElement) => void;
};

export function GalleryPhoto({ photo, index, onOpen }: GalleryPhotoProps) {
  const reduce = useReducedMotion();

  return (
    <motion.figure
      layout
      initial={reduce ? false : { opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
      transition={{
        duration: reduce ? 0 : 0.45,
        delay: Math.min(index, 5) * 0.04,
        ease: EASE,
      }}
    >
      <button
        type="button"
        onClick={(event) => onOpen(index, event.currentTarget)}
        aria-label={`Open photo: ${photo.when}, ${photo.caption}`}
        className="group relative block aspect-[4/3] w-full overflow-hidden rounded-[20px] bg-[#101914] text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8A1538]"
      >
        {/* Gallery image */}
        <Image
          src={photo.src}
          alt=""
          fill
          sizes="(min-width: 1024px) 32vw, (min-width: 640px) 48vw, 100vw"
          className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.05]"
        />

        {/* Strong bottom gradient */}
        <span
          aria-hidden
          className="absolute inset-0 z-[1] bg-gradient-to-t from-black/95 via-black/45 via-55% to-transparent"
        />

        {/* Date badge */}
        <span className="absolute left-4 top-4 z-10 rounded-full bg-[#F5F2EC] px-3 py-1 text-[11px] font-semibold tracking-[0.08em] text-[#101914] shadow-md">
          {photo.when}
        </span>

        {/* Open icon */}
        <span
          aria-hidden
          className="absolute right-4 top-4 z-10 flex h-9 w-9 translate-y-1 items-center justify-center rounded-full bg-white text-[#101914] opacity-0 shadow-lg transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100"
        >
          <ArrowUpRight size={17} />
        </span>

        {/* Caption overlay */}
        <span className="absolute inset-x-4 bottom-4 z-10 text-left text-sm font-semibold leading-6 text-white drop-shadow-[0_2px_5px_rgba(0,0,0,0.9)] sm:inset-x-5 sm:bottom-5 sm:text-[15px]">
          {photo.caption}
        </span>
      </button>
    </motion.figure>
  );
}
