"use client";

import { motion, useReducedMotion } from "framer-motion";
import { FileCheck, MessagesSquare, Vote } from "lucide-react";

import { EASE } from "@/lib/motion";
import type { ForumTab as ForumTabData } from "@/lib/welfare-data";

/* Icons for Elected each year / Met every month / Followed up, in tab order. */
const tabIcons = [Vote, MessagesSquare, FileCheck];

type ForumTabProps = {
  tab: ForumTabData;
  index: number;
  active: boolean;
  onSelect: (index: number) => void;
};

export function ForumTab({ tab, index, active, onSelect }: ForumTabProps) {
  const reduce = useReducedMotion();
  const Icon = tabIcons[index] ?? Vote;

  return (
    <button
      type="button"
      role="tab"
      id={`forum-tab-${index}`}
      aria-selected={active}
      aria-controls={`forum-panel-${index}`}
      tabIndex={active ? 0 : -1}
      onClick={() => onSelect(index)}
      className="relative rounded-[12px] px-3 py-3 text-xs font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8A1538] sm:text-sm"
    >
      {active && (
        <motion.span
          layoutId="forum-pill"
          transition={{ duration: reduce ? 0 : 0.4, ease: EASE }}
          className="absolute inset-0 rounded-[12px] bg-[#8A1538]"
        />
      )}
      <span
        className={`relative inline-flex items-center gap-2 ${
          active ? "text-white" : "text-[#101914]/65 hover:text-[#101914]"
        }`}
      >
        <Icon size={15} strokeWidth={1.8} aria-hidden />
        {tab.key}
      </span>
    </button>
  );
}
