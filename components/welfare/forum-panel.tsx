"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

import { EASE } from "@/lib/motion";

type ForumPanelProps = {
  index: number;
  text: string;
};

export function ForumPanel({ index, text }: ForumPanelProps) {
  const reduce = useReducedMotion();

  return (
    <div className="relative min-h-[150px] px-3 pb-4 pt-7 sm:min-h-[130px] sm:px-6">
      <AnimatePresence mode="wait" initial={false}>
        <motion.p
          key={index}
          role="tabpanel"
          id={`forum-panel-${index}`}
          aria-labelledby={`forum-tab-${index}`}
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: reduce ? 0 : 0.3, ease: EASE }}
          className="font-display text-xl font-medium leading-snug tracking-[-0.025em] sm:text-2xl"
        >
          {text}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}
