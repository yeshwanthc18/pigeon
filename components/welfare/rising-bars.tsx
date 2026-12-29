
"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { TrendingUp, ArrowUpRight, Activity } from "lucide-react";

import { EASE } from "@/lib/motion";
import { fifa } from "@/lib/welfare-data";

import { RisingBar } from "./rising-bar";

export function RisingBars() {
  const [active, setActive] = useState(fifa.bars.length - 1);
  const [hovered, setHovered] = useState<number | null>(null);

  const reduce = useReducedMotion();
  const current = fifa.bars[active];

  const delta =
    fifa.bars.length > 1
      ? Number(
          (
            fifa.bars[fifa.bars.length - 1].value -
            fifa.bars[0].value
          ).toFixed(2)
        )
      : 0;

  const transition = reduce
    ? { duration: 0 }
    : { duration: 0.5, ease: EASE };

  return (
    <div className="relative flex h-full flex-col overflow-hidden rounded-lg bg-white p-6 ring-1 ring-[#101914]/[0.07] sm:p-8">

      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#8A1538]">
            <Activity size={14} />
            Progress overview
          </div>

          <p className="max-w-md text-[15px] font-medium leading-7 text-[#101914]">
            {fifa.progressText}
          </p>
        </div>

        {delta > 0 && (
          <motion.span
            initial={reduce ? false : { opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#8A1538]/10 px-3 py-1.5 text-xs font-semibold text-[#8A1538]"
          >
            <TrendingUp size={14} />
            +{delta} pts
          </motion.span>
        )}
      </div>

      {/* Selected score */}
      <div className="mt-7 flex items-end justify-between border-b border-[#101914]/10 pb-5">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-[#101914]/45">
            Selected audit score
          </p>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.value}
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -8 }}
              transition={transition}
              className="mt-1 flex items-baseline gap-2"
            >
              <span className="text-4xl font-semibold tracking-tight text-[#8A1538]">
                {current.value}
              </span>
              <span className="text-sm text-[#101914]/45">
                points
              </span>
            </motion.div>
          </AnimatePresence>
        </div>

        <span className="rounded-lg bg-[#F5F2EC] px-3 py-2 text-xs font-semibold text-[#101914]/70">
          {current.when}
        </span>
      </div>

      
{/* Rising animated percentage chart */}
<div className="mt-8">
  {/* Y-axis labels */}
  <div className="relative flex h-56">
    <div className="flex w-9 flex-col justify-between pb-1 text-[10px] font-medium text-[#101914]/40">
      <span>100%</span>
      <span>75%</span>
      <span>50%</span>
      <span>25%</span>
      <span>0%</span>
    </div>

    {/* Chart */}
    <div className="relative flex flex-1 items-end gap-5 border-b border-[#101914]/10 sm:gap-8">
      {/* Horizontal grid lines */}
      <div className="pointer-events-none absolute inset-0 flex flex-col justify-between">
        {[100, 75, 50, 25, 0].map((value) => (
          <div
            key={value}
            className="w-full border-t border-dashed border-[#101914]/10"
          />
        ))}
      </div>

      {fifa.bars.map((bar, index) => {
        const percentage = Math.min(100, Math.max(0, bar.value));

        return (
          <div
            key={bar.when}
            className="relative z-[1] flex h-full min-w-0 flex-1 items-end"
            onMouseEnter={() => setHovered(index)}
            onMouseLeave={() => setHovered(null)}
          >
            <div className="relative flex h-full w-full items-end">
              {/* Percentage label */}
              <motion.span
                className="absolute left-1/2 z-10 -translate-x-1/2 text-xs font-bold text-[#8A1538]"
                initial={reduce ? false : { opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                style={{ bottom: `${percentage}%` }}
              >
                {percentage}%
              </motion.span>

              {/* Percentage bar */}
              <motion.button
                type="button"
                aria-label={`${bar.when}: ${percentage}%`}
                aria-pressed={active === index}
                onClick={() => setActive(index)}
                initial={reduce ? false : { height: 0 }}
                whileInView={{ height: `${percentage}%` }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{
                  duration: reduce ? 0 : 0.85,
                  delay: reduce ? 0 : index * 0.14,
                  ease: [0.22, 1, 0.36, 1],
                }}
                animate={{
                  opacity:
                    hovered !== null && hovered !== index ? 0.55 : 1,
                }}
                className={`w-full rounded-t-lg transition-colors duration-300 ${
                  active === index || hovered === index
                    ? "bg-[#8A1538]"
                    : "bg-[#8A1538]/35 hover:bg-[#8A1538]/70"
                }`}
                style={{ maxHeight: "100%" }}
              />
            </div>
          </div>
        );
      })}
    </div>
  </div>
</div>


      {/* Clickable timeline */}
      <div className="mt-4 flex gap-5 sm:gap-8">
        {fifa.bars.map((bar, index) => {
          const selected = active === index;

          return (
            <button
              key={bar.when}
              type="button"
              onClick={() => setActive(index)}
              aria-pressed={selected}
              className="group relative flex-1 border-t-2 pt-3 text-left outline-none transition-colors duration-300 focus-visible:border-[#8A1538]"
              style={{
                borderColor: selected ? "#8A1538" : "#10191420",
              }}
            >
              <span
                className={`text-sm font-medium transition-colors ${
                  selected
                    ? "text-[#8A1538]"
                    : "text-[#101914]/50 group-hover:text-[#101914]"
                }`}
              >
                {bar.when}
              </span>

              {selected && (
                <motion.span
                  layoutId="active-period"
                  className="absolute -top-[2px] left-0 h-[2px] w-full bg-[#8A1538]"
                  transition={transition}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Dynamic insight */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? undefined : { opacity: 0, y: -8 }}
          transition={transition}
          className="mt-6 flex items-start gap-3 rounded-[16px] bg-[#F5F2EC] px-4 py-4 sm:px-5"
          aria-live="polite"
        >
          <div className="mt-0.5 rounded-full bg-[#8A1538]/10 p-2 text-[#8A1538]">
            <TrendingUp size={16} />
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#8A1538]">
              Audit insight · {current.when}
            </p>

            <p className="mt-1 text-sm leading-7 text-[#101914]/75">
              <b className="font-semibold text-[#101914]">
                {current.label}
              </b>{" "}
              ethical recruitment audit score in{" "}
              {current.when.toLowerCase()}.
            </p>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Footer */}
      <div className="mt-5 flex items-center justify-between gap-3 text-xs text-[#101914]/40">
        <span>Explore progress by selecting a period</span>
        <span className="inline-flex items-center gap-1">
          Interactive data
          <ArrowUpRight size={13} />
        </span>
      </div>
    </div>
  );
}
