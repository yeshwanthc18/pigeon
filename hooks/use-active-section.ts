"use client";

import { useEffect, useState } from "react";

/** Tracks the last section whose top has crossed the reading line near the upper third of the viewport. */
export function useActiveSection(sectionIds: string[]) {
  const [active, setActive] = useState(sectionIds[0] ?? "");

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);

    if (!elements.length) return;

    let frame = 0;

    const update = () => {
      frame = 0;
      const readingLine = window.innerHeight * 0.4;
      let current = elements[0].id;

      for (const element of elements) {
        if (element.getBoundingClientRect().top <= readingLine) {
          current = element.id;
        }
      }

      setActive(current);
    };

    const schedule = () => {
      if (frame) return;
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [sectionIds]);

  return active;
}
