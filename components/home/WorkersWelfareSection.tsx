
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ShieldCheck } from "lucide-react";

import { band, proofTiles } from "@/lib/welfare-data";

export default function WorkersWelfareSection() {
  const reduce = useReducedMotion();

  return (
    <section className="overflow-hidden bg-[#F5F3EE] py-20 sm:py-28 lg:py-32">
      <div className="container-pigeon">

        {/* Main layout */}
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">

          {/* Image */}
          <motion.div
            initial={reduce ? false : { opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[5/4]">
              <Image
                src="/images/welfare/welfare-3.jpg"
                alt="Pigeon Engineering employees celebrating together"
                fill
                priority={false}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 hover:scale-[1.035]"
              />
            </div>

            {/* Image caption */}
            <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between bg-gradient-to-t from-[#101914]/80 to-transparent p-6 pt-20 text-white sm:p-8 sm:pt-24">
              <span className="text-xs uppercase tracking-[0.18em]">
                Our people. Our priority.
              </span>
              <ShieldCheck size={22} strokeWidth={1.5} />
            </div>

            <div className="absolute -left-1 -top-1 h-16 w-16 border-l-2 border-t-2 border-[#8A1538]" />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            <span className="mb-7 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#8A1538]">
              <span className="h-px w-8 bg-[#8A1538]" />
              {band.eyebrow}
            </span>

            <h2 className="text-2xl font-medium leading-[1.08] tracking-[-0.055em] text-[#101914] sm:text-2xl lg:text-4xl">
              Our employees are our backbone.
              <span className="mt-2 block text-[#8A1538]">
                Their welfare is our priority.
              </span>
            </h2>

            <p className="mt-2 max-w-xl text-base leading-8 text-[#101914]/65 sm:text-lg">
              {band.body}
            </p>

            {/* CTA */}
            <Link
              href="/workers-welfare"
                className="group inline-flex mt-6 min-h-12 items-center rounded-lg gap-5 bg-[#8A1538] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#A52A4D]"
            >
              {band.button}
              <ArrowUpRight
                size={19}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </Link>

            <p className="mt-5 text-xs tracking-wide text-[#101914]/40">
              Building a workplace where people matter.
            </p>
          </motion.div>
        </div>

     

      </div>
    </section>
  );
}
