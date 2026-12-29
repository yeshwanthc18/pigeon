"use client";

import Link from "next/link";
import { ArrowUpRight, MoveRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Reveal } from "../site/animated";

export default function FinalCTA() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden bg-[#101914] text-white">
      {/* Background image */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-cover bg-top"
        style={{
          backgroundImage: "url('/images/05.png')",
        }}
      />

      {/* Gradient depth */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-[#101914] via-[#101914]/40 to-[#101914]/45"
      />

      {/* Burgundy accent */}
      <div
        aria-hidden="true"
        className="absolute -right-32 -top-40 -z-10 h-[420px] w-[420px] rounded-full bg-[#8A1538]/20 blur-[110px]"
      />

      <div className="container-pigeon">
        <div className="relative py-24 md:py-32 lg:py-40">
          <Reveal>
            <div className="grid gap-14 lg:grid-cols-[1fr_auto] lg:items-end">
              {/* Main content */}
              <div className="max-w-4xl">
                <h2 className="font-display text-[2.8rem] font-medium leading-[1.04] tracking-[-0.045em] sm:text-6xl lg:text-[5.5rem]">
                  Empowering People.
                  <br />
                  <span className="text-[#D89BAE]">Delivering Excellence.</span>
                </h2>

                <p className="mt-8 max-w-xl text-sm leading-7 text-white/65 md:text-base md:leading-8">
                  Have a project, a workforce requirement or an opportunity to
                  collaborate? Let&apos;s start a conversation and explore what
                  we can achieve together.
                </p>
              </div>

              {/* CTA */}
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.7, delay: 0.15 }}
                className="flex flex-col items-start gap-5 lg:items-end"
              >
                <Link
                  href="/contact"
                  className="group inline-flex h-14 items-center gap-8 bg-[#8A1538] px-7 text-sm font-medium text-white transition-all duration-300 hover:bg-[#A52A4D] sm:px-9"
                >
                  <span>Start a conversation</span>

                  <ArrowUpRight
                    size={18}
                    className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </Link>

                <Link
                  href="/services"
                  className="group inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.16em] text-white/65 transition-colors hover:text-white"
                >
                  Explore our services
                  <MoveRight
                    size={15}
                    className="transition-transform duration-300 group-hover:translate-x-1.5"
                  />
                </Link>
              </motion.div>
            </div>
          </Reveal>

          {/* Bottom identity strip */}
        </div>
      </div>
    </section>
  );
}
