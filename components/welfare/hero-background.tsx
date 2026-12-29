"use client";

import { useEffect } from "react";
import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";

import { EASE } from "@/lib/motion";
import { hero } from "@/lib/welfare-data";

export function HeroBackground() {
  const reduce = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const springX = useSpring(pointerX, { stiffness: 50, damping: 20, mass: 0.6 });
  const springY = useSpring(pointerY, { stiffness: 50, damping: 20, mass: 0.6 });
  const shiftX = useTransform(springX, [-0.5, 0.5], [18, -18]);
  const shiftY = useTransform(springY, [-0.5, 0.5], [10, -10]);

  useEffect(() => {
    if (reduce || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const onMove = (event: PointerEvent) => {
      pointerX.set(event.clientX / window.innerWidth - 0.5);
      pointerY.set(event.clientY / window.innerHeight - 0.5);
    };

    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduce, pointerX, pointerY]);

  return (
    <>
      <motion.div
        initial={reduce ? false : { scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: reduce ? 0 : 1.6, ease: EASE }}
        className="absolute inset-0 -z-20 overflow-hidden"
      >
        <motion.div style={{ x: shiftX, y: shiftY }} className="absolute inset-[-4%]">
          <Image
            src={hero.image}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-[50%_35%]"
          />
        </motion.div>
      </motion.div>
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[#101914]/85" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-r from-[#101914]/75 via-[#101914]/30 to-transparent" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-t from-[#101914]/80 via-transparent to-[#101914]/25" />
    </>
  );
}
