"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";

import { EASE } from "@/lib/motion";

import { DrawnLetter } from "./drawn-letter";

type LetterDialogProps = {
  open: boolean;
  onClose: () => void;
  image?: string;
};

const facts = [
  ["Issued by", "Lusail Real Estate Development Company (LREDC)"],
  ["Date", "February 2015"],
  ["Site", "Lusail Development CP5B"],
  ["For", "Workers' accommodation"],
];

export function LetterDialog({ open, onClose, image }: LetterDialogProps) {
  const reduce = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab") return;

      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable || focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const activeElement = document.activeElement;
      const focusInside = activeElement instanceof Node && dialogRef.current?.contains(activeElement);

      if (event.shiftKey) {
        if (!focusInside || activeElement === first) {
          event.preventDefault();
          last.focus();
        }
      } else if (!focusInside || activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="letter-dialog-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0 : 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-[#07100C]/92 p-4 backdrop-blur-sm sm:p-8"
        >
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: reduce ? 0 : 0.35, ease: EASE }}
            onClick={(event) => event.stopPropagation()}
            className="relative my-auto grid w-full max-w-4xl gap-6 rounded-[26px] bg-[#F5F2EC] p-5 text-[#101914] shadow-2xl sm:grid-cols-[1.05fr_0.95fr] sm:p-8"
          >
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close letter"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#101914] text-[#F5F2EC] transition-colors hover:bg-[#8A1538] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8A1538]"
            >
              <X size={17} aria-hidden />
            </button>

            <div className="mx-auto w-full max-w-[380px] pt-8 sm:pt-2">
              {image ? (
                <Image
                  src={image}
                  alt="LREDC Letter of Appreciation, February 2015"
                  width={760}
                  height={1000}
                  className="h-auto w-full rounded-md shadow-[0_30px_60px_-36px_rgba(16,25,20,0.55)]"
                />
              ) : (
                <DrawnLetter />
              )}
            </div>

            <div className="flex flex-col justify-center gap-5 pb-2">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8A1538]">
                  The record
                </p>
                <h3
                  id="letter-dialog-title"
                  className="mt-2 font-display text-2xl font-medium leading-tight tracking-[-0.03em] sm:text-3xl"
                >
                  Letter of Appreciation, February 2015
                </h3>
              </div>

              <dl className="divide-y divide-[#101914]/10 border-y border-[#101914]/10 text-sm">
                {facts.map(([label, value]) => (
                  <div key={label} className="grid grid-cols-[72px_1fr] gap-3 py-3">
                    <dt className="pt-0.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#101914]/50">
                      {label}
                    </dt>
                    <dd className="leading-6 text-[#101914]/80">{value}</dd>
                  </div>
                ))}
              </dl>

              <p className="text-xs leading-6 text-[#101914]/55">
                Inspections by LREDC and its stakeholders showed steady improvement in quality and
                HSE standards, and the letter noted the positive trend in the wellbeing and welfare
                of our workers.
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
