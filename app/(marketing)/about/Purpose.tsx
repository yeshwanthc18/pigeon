"use client";

import { useEffect, useRef } from "react";
import { Reveal } from "@/components/site/animated";
import { values } from "@/lib/site-data";
import {
  Target,
  Eye,
  HeartHandshake,
  ArrowDown,
} from "lucide-react";
import {
  motion,
  useReducedMotion,
  useInView,
} from "framer-motion";

const icons = [Target, Eye, HeartHandshake];

// Change your video paths here
const videos = [
  "/videos/mep.mp4",
  "/videos/Construction.mp4",
  "/videos/Security.mp4",
];

function ValueVideo({ src }: { src: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduceMotion = useReducedMotion();

  const isInView = useInView(videoRef, {
    amount: 0.35,
  });

  useEffect(() => {
    const video = videoRef.current;

    if (!video) return;

    if (isInView && !reduceMotion) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [isInView, reduceMotion]);

  return (
    <motion.div
      initial={
        reduceMotion
          ? false
          : { opacity: 0, y: 20 }
      }
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: reduceMotion ? 0 : 0.7,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="relative mt-8 aspect-[16/10] w-full overflow-hidden bg-[#142019]/5 sm:aspect-video"
    >
      <video
        ref={videoRef}
        src={src}
        muted
        loop
        playsInline
        preload="metadata"
        controls={Boolean(reduceMotion)}
        className="h-full w-full object-cover"
      />
    </motion.div>
  );
}

const Purpose = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative bg-[#F5F2EC] px-5 py-16 sm:px-8 sm:py-24 md:px-12 lg:py-32">
      <div className="container-pigeon">

        <div className="grid items-start gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 xl:gap-24">

          {/* Sticky introduction */}
          <div className="min-w-0 lg:sticky lg:top-32 lg:self-start xl:top-40">
            <Reveal>
              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-9 bg-[#8A1538]" />

                <span className="text-[10px] font-semibold uppercase tracking-[0.23em] text-[#8A1538]">
                  Our Purpose & Values
                </span>
              </div>

              <h2 className="max-w-xl font-display text-4xl font-medium leading-[1.04] tracking-[-0.05em] text-[#142019] sm:text-5xl md:text-6xl xl:text-7xl">
                What defines

                <span className="block text-[#8A1538]">
                  the way we work.
                </span>
              </h2>

              <p className="mt-7 max-w-md text-sm leading-7 text-[#142019]/60 sm:text-base sm:leading-8">
                Our values are more than words. They influence how
                we approach challenges, build relationships and
                deliver meaningful work.
              </p>

              <div className="mt-10 hidden items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.17em] text-[#142019]/40 lg:flex">
                <ArrowDown
                  size={15}
                  className="motion-safe:animate-bounce"
                />
                Scroll to explore
              </div>
            </Reveal>
          </div>

          {/* Values timeline */}
          <div className="relative min-w-0">

            {/* Vertical timeline */}
            <div className="absolute bottom-10 left-[22px] top-6 hidden w-px bg-[#142019]/10 sm:block" />

            <div className="space-y-10 md:space-y-14">
              {values.map((value, index) => {
                const Icon = icons[index % icons.length];
                const videoSrc = videos[index];

                return (
                  <motion.article
                    key={value.title}
                    initial={
                      reduceMotion
                        ? false
                        : { opacity: 0, y: 35 }
                    }
                    whileInView={{
                      opacity: 1,
                      y: 0,
                    }}
                    viewport={{
                      once: true,
                      amount: 0.15,
                    }}
                    transition={{
                      duration: reduceMotion ? 0 : 0.75,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="group relative min-w-0 border-b border-[#142019]/15 pb-10 last:border-b-0 last:pb-0 sm:pl-16 sm:pb-14"
                  >

                    {/* Icon marker */}
                    <div className="relative z-10 mb-6 flex h-[45px] w-[45px] shrink-0 items-center justify-center rounded-full border border-[#8A1538]/25 bg-[#F5F2EC] text-[#8A1538] transition-colors duration-500 group-hover:border-[#8A1538] group-hover:bg-[#8A1538] group-hover:text-white sm:absolute sm:left-0 sm:top-0 sm:mb-0">
                      <Icon
                        size={20}
                        strokeWidth={1.5}
                      />
                    </div>

                    {/* Content */}
                    <div className="min-w-0">
                      <span className="mb-4 block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8A1538]">
                        {value.title}
                      </span>

                      <h3 className="max-w-xl font-display text-3xl font-medium leading-[1.12] tracking-[-0.045em] text-[#142019] transition-colors duration-300 group-hover:text-[#8A1538] sm:text-4xl md:text-5xl">
                        {value.title}
                      </h3>

                      <p className="mt-5 max-w-lg text-sm leading-7 text-[#142019]/60 sm:mt-6 sm:text-base sm:leading-8">
                        {value.description}
                      </p>

                      {/* Burgundy divider */}
                      <div className="mt-8 h-px w-12 bg-[#8A1538]/50 transition-all duration-500 group-hover:w-24" />

                      {/* Video after divider */}
                      {videoSrc && (
                        <ValueVideo src={videoSrc} />
                      )}
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Purpose;