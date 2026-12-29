"use client";

import Link from "next/link";
import {
  ArrowRight,
  MapPin,
  Briefcase,
  Clock,
  Zap,
  Mail,
  Users,
  GraduationCap,
  TrendingUp,
  ShieldCheck,
  MoveUpRight,
  Check,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

import { PageHeader, Reveal } from "@/components/site/animated";
import {
  careerOpenings,
  workerImage,
  engineersImage,
  heroImage2,
} from "@/lib/site-data";
import { theme } from "@/lib/theme";
import Openings from "./Openings";
import NextChapter from "./NextChapter";
import Introduction from "./Introduction";

const benefits = [
  {
    number: "01",
    icon: TrendingUp,
    title: "Career growth",
    description:
      "Opportunities to develop professional capabilities, expand practical experience, and grow with your responsibilities.",
  },
  {
    number: "02",
    icon: Users,
    title: "A diverse team",
    description:
      "Work alongside colleagues from different backgrounds across engineering, construction, and industrial projects.",
  },
  {
    number: "03",
    icon: GraduationCap,
    title: "Learning & development",
    description:
      "Build technical knowledge and strengthen your skills through relevant learning and development opportunities.",
  },
  {
    number: "04",
    icon: ShieldCheck,
    title: "Safety at work",
    description:
      "Contribute to a working environment where responsible site practices, safety awareness, and quality matter.",
  },
  {
    number: "05",
    icon: Briefcase,
    title: "Meaningful projects",
    description:
      "Contribute to projects across construction, infrastructure, and industrial environments.",
  },
  {
    number: "06",
    icon: GraduationCap,
    title: "Employee support",
    description:
      "Discuss the compensation, benefits, and role-specific arrangements associated with each opportunity.",
  },
];

export default function CareersPage() {
  const reduceMotion = useReducedMotion();

  return (
    <main className="overflow-hidden bg-[#F5F2EC] text-[#101914]">
      {/* HERO */}
      <PageHeader
        title="Careers at Pigeon"
        subtitle="Build your future with a team working across Qatar's engineering, construction, and industrial sectors."
        breadcrumb="Careers"
        bgImage={workerImage}
      />

      {/* INTRODUCTION */}
  <Introduction />

      {/* WHY JOIN PIGEON */}
      <section className="px-5 pb-20 sm:px-8 md:px-12 md:pb-28">
        <div className="container-pigeon">
          <div className="grid gap-px bg-[#101914]/10 md:grid-cols-2 lg:grid-cols-3">
            {benefits.map((item, index) => {
              const Icon = item.icon;

              return (
                <Reveal key={item.number} delay={index * 0.05}>
                  <article className="group relative flex h-full min-h-[250px] flex-col bg-white p-7 transition-colors duration-300 hover:bg-[#101914] sm:p-9">
                    <div className="flex items-start justify-between">
                      <span className="font-mono text-[10px] tracking-[0.2em] text-[#8A1538] transition-colors group-hover:text-[#D89BAE]">
                        {item.number}
                      </span>

                      <Icon
                        size={23}
                        strokeWidth={1.4}
                        className="text-[#8A1538] transition-colors group-hover:text-[#D89BAE]"
                      />
                    </div>

                    <h3 className="mt-10 text-xl font-medium tracking-tight text-[#101914] transition-colors group-hover:text-white sm:text-2xl">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-[#101914]/60 transition-colors group-hover:text-white/60">
                      {item.description}
                    </p>

                    <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#8A1538] transition-all duration-500 group-hover:w-full" />
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <Openings />

      {/* PEOPLE AND CULTURE */}

      <NextChapter />

      {/* GENERAL APPLICATION */}
      <section className="px-5 pb-20 sm:px-8 md:px-12 md:pb-28">
        <div className="container-pigeon">
          <div className="relative isolate overflow-hidden bg-[#8A1538]">
            <img
              src={heroImage2}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="absolute inset-0 -z-20 h-full w-full object-cover opacity-25"
            />

            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#101914]/95 via-[#101914]/85 to-[#101914]/65" />

            <div className="relative z-10 grid gap-8 p-7 sm:p-12 md:grid-cols-[1fr_auto] md:items-end md:p-16 lg:p-20">
              <Reveal>
                <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D89BAE]">
                  General applications
                </p>

                <h2 className="max-w-2xl text-3xl font-medium leading-[1.08] tracking-[-0.04em] text-white sm:text-4xl md:text-5xl">
                  Your next opportunity could start here.
                </h2>

                <p className="mt-5 max-w-xl text-sm leading-7 text-white/60 sm:text-base sm:leading-8">
                  Don't see a suitable vacancy? Send your CV to our team for
                  consideration when relevant opportunities become available.
                </p>
              </Reveal>

              <Reveal delay={0.12}>
                <div className="flex flex-col gap-3">
                  <a
                    href={`mailto:${theme.brand.email}?subject=${encodeURIComponent("General Application - Pigeon Engineering")}`}
                    className="group inline-flex min-h-14 items-center justify-center gap-4 bg-[#F5F2EC] px-6 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#101914] transition-colors hover:bg-white sm:px-8 sm:text-sm"
                  >
                    <Mail size={16} />
                    Email your CV
                    <ArrowRight
                      size={16}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </a>

                  <Link
                    href="/contact"
                    className="inline-flex min-h-12 items-center justify-center gap-3 border border-white/30 px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:border-white hover:bg-white/10"
                  >
                    Contact our team
                    <MoveUpRight size={15} />
                  </Link>
                </div>
              </Reveal>
            </div>

            <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 px-7 py-5 text-[9px] font-medium uppercase tracking-[0.16em] text-white/45 sm:px-12 sm:text-[10px] md:px-16 lg:px-20">
              <span>Pigeon Engineering</span>
              <span>Empowering People. Delivering Excellence.</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
