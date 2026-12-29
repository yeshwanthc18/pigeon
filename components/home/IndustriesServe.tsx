import { Reveal } from "../site/animated";
import { SectionHeading } from "../site/section-heading";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { sectors } from "@/lib/site-data";

const IndustriesServe = () => {
  return (
    <section className="overflow-hidden bg-[#101914] px-5 py-20 text-[#F5F2EC] sm:px-8 md:px-12 md:py-28">
      <div className="container-pigeon">
        {/* Heading */}
        <Reveal>
          <div className="mb-12 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-9 bg-[#D89BAE]" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D89BAE] sm:text-xs">
                  Across Qatar
                </span>
              </div>

              <SectionHeading
                eyebrow=""
                title="Experience that moves across sectors."
              />
            </div>

            <Link
              href="/sectors"
              className="group inline-flex w-fit items-center gap-3 border-b border-white/25 pb-3 text-xs font-semibold uppercase tracking-[0.12em] text-white/75 transition-colors hover:border-[#D89BAE] hover:text-[#D89BAE]"
            >
              Explore all sectors
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>

        {/* Featured sector + supporting sectors */}
        <div className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
          {sectors.slice(0, 4).map((sector, index) => (
            <Reveal key={sector.title} delay={index * 0.07}>
              <Link
                href="/sectors"
                className={`group relative block overflow-hidden bg-[#1B2720] ${
                  index === 0
                    ? "min-h-[440px] sm:min-h-[580px] lg:row-span-2 lg:min-h-0"
                    : "min-h-[260px] sm:min-h-[300px]"
                }`}
              >
                <Image
                  src={sector.image}
                  alt={sector.title}
                  fill
                  sizes={
                    index === 0
                      ? "(max-width: 1024px) 100vw, 58vw"
                      : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 40vw"
                  }
                  className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.045]"
                />

                {/* Layered, restrained overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#101914]/95 via-[#101914]/30 to-[#101914]/5 transition-opacity duration-500 group-hover:from-[#101914]/90" />
                <div className="absolute inset-0 bg-[#101914]/10 transition-colors duration-500 group-hover:bg-transparent" />

                {/* Sector label */}
                <div className="absolute left-5 top-5 sm:left-7 sm:top-7">
                  <span className="inline-flex border border-white/30 px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.18em] text-white/85 backdrop-blur-sm sm:text-[10px]">
                    Sector {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                {/* Content */}
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                  <div className="mb-4 flex items-center gap-3">
                    <span className="h-px w-7 bg-[#D89BAE]" />
                    <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#D8B6C1]">
                      {sector.stats.projects}
                    </span>
                  </div>

                  <div className="flex items-end justify-between gap-4">
                    <div className="max-w-lg">
                      <h3
                        className={`font-medium leading-tight tracking-[-0.035em] text-white ${
                          index === 0
                            ? "text-3xl sm:text-4xl md:text-5xl"
                            : "text-2xl sm:text-3xl"
                        }`}
                      >
                        {sector.title}
                      </h3>

                      <p
                        className={`mt-3 max-w-lg text-sm leading-6 text-white/70 ${
                          index === 0 ? "sm:text-base sm:leading-7" : ""
                        }`}
                      >
                        {sector.description}
                      </p>
                    </div>

                    <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-white/35 text-white transition-all duration-300 group-hover:border-[#D89BAE] group-hover:bg-[#8A1538]">
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        {/* Bottom statement */}
        <Reveal delay={0.2}>
          <div className="mt-8 flex flex-col gap-4 border-t border-white/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xl text-sm leading-7 text-white/50">
              Supporting projects with engineering expertise, practical
              resources and a commitment to delivery.
            </p>

            <Link
              href="/contact"
              className="group inline-flex w-fit items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#D89BAE] transition-colors hover:text-white"
            >
              Discuss your project
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default IndustriesServe;
