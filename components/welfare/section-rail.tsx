"use client";

import { motion } from "framer-motion";

import { EASE } from "@/lib/motion";

import { SectionRailLink, type RailSection } from "./section-rail-link";

type SectionRailProps = {
  sections: RailSection[];
  active: string;
};

export function SectionRail({ sections, active }: SectionRailProps) {
  const index = Math.max(
    0,
    sections.findIndex((section) => section.id === active),
  );

  return (
    <nav aria-label="On this page" className="sticky top-28 hidden self-start lg:block">
      <div className="relative pl-6">
        <span aria-hidden className="absolute bottom-1 left-0 top-1 w-px bg-[#101914]/12" />
        <motion.span
          aria-hidden
          className="absolute left-0 top-1 w-px origin-top bg-[#8A1538]"
          style={{ height: "calc(100% - 8px)" }}
          animate={{ scaleY: (index + 1) / sections.length }}
          transition={{ duration: 0.5, ease: EASE }}
        />
        <ul className="flex flex-col gap-4">
          {sections.map((section) => (
            <SectionRailLink
              key={section.id}
              section={section}
              active={section.id === active}
            />
          ))}
        </ul>
      </div>
    </nav>
  );
}
