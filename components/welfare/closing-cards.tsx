"use client";

import { Reveal } from "@/components/site/animated";
import { closing } from "@/lib/welfare-data";

import { ClosingCard } from "./closing-card";

export function ClosingCards() {
  return (
    <section className="container-pigeon relative z-10 -mt-10 grid gap-4 pb-8 sm:-mt-14 md:grid-cols-2">
      {closing.map((card, index) => (
        <Reveal key={card.href} delay={index * 0.08} y={26} className="h-full">
          <ClosingCard card={card} dark={index !== 0} />
        </Reveal>
      ))}
    </section>
  );
}
