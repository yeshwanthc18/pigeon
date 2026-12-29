"use client";

import { useCallback, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Reveal } from "@/components/site/animated";
import { lredc } from "@/lib/welfare-data";

import { LetterDialog } from "./letter-dialog";
import { LredcLetter } from "./lredc-letter";
import { SectionTitle } from "./section-title";

type LredcSectionProps = {
  /** Optional page or file for the uploaded letter. Otherwise the letter opens in the dialog. */
  mediaHref?: string;
  letterImage?: string;
};

const actionClassName =
  "group inline-flex items-center gap-2 border-b border-[#8A1538]/40 pb-1.5 text-sm font-medium text-[#8A1538] transition-colors hover:border-[#8A1538] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8A1538]";

export function LredcSection({ mediaHref, letterImage }: LredcSectionProps) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const openLetter = (trigger: HTMLButtonElement) => {
    triggerRef.current = trigger;
    setOpen(true);
  };

  const closeLetter = useCallback(() => {
    setOpen(false);
    triggerRef.current?.focus();
  }, []);

  return (
    <section id={lredc.id} className="scroll-mt-28">
      <div className="grid items-center gap-12 lg:grid-cols-[0.8fr_1fr] lg:gap-14">
        <Reveal y={30}>
          <LredcLetter image={letterImage} onOpen={openLetter} />
        </Reveal>

        <Reveal delay={0.08}>
          <SectionTitle kicker={lredc.nav}>{lredc.title}</SectionTitle>
          <div className="mt-6 flex flex-col gap-4 text-base leading-8 text-[#101914]/70">
            {lredc.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            {mediaHref ? (
              <Link href={mediaHref} className={actionClassName}>
                {lredc.link}
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden
                />
              </Link>
            ) : (
              <button
                type="button"
                onClick={(event) => openLetter(event.currentTarget)}
                className={actionClassName}
              >
                {lredc.link}
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden
                />
              </button>
            )}
            <p className="text-xs text-[#101914]/50">
              Lusail Development CP5B — February 2015.
            </p>
          </div>
        </Reveal>
      </div>

      <LetterDialog open={open} onClose={closeLetter} image={letterImage} />
    </section>
  );
}
