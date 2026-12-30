"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight, CheckCircle2, ImageOff, ShieldCheck } from "lucide-react";

import { EASE } from "@/lib/motion";
import { PageHeader, Reveal } from "@/components/site/animated";
import { technicalWorkforceContent as content } from "./content";

/* One rhythm for every section: same padding on every screen size. */
const section = "py-16 sm:py-20 lg:py-28";

function enquiryHref(service?: string) {
  const query = new URLSearchParams({ division: content.divisionName });
  if (service) query.set("service", service);
  return `${content.contact.href}?${query.toString()}`;
}

/* ───────── Small pieces ───────── */

function Eyebrow({ children, light = false }: { children: string; light?: boolean }) {
  return (
    <p className={`flex items-center gap-3 text-sm font-medium ${light ? "text-[#E5A9BC]" : "text-[#8A1538]"}`}>
      <span aria-hidden className="h-px w-8 bg-current" />
      {children}
    </p>
  );
}

function Photo({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role={alt ? "img" : undefined}
        aria-label={alt || undefined}
        className={`absolute inset-0 flex items-center justify-center bg-[#DAD8CF] text-[#101914]/35 ${className}`}
      >
        <ImageOff size={28} strokeWidth={1.2} aria-hidden />
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={`absolute inset-0 h-full w-full object-cover ${className}`}
    />
  );
}

function SectionHeading({
  eyebrow,
  title,
  accent,
  description,
  light = false,
}: {
  eyebrow: string;
  title: string;
  accent: string;
  description?: string;
  light?: boolean;
}) {
  return (
    <Reveal>
      <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:gap-16">
        <div>
          <Eyebrow light={light}>{eyebrow}</Eyebrow>
          <h2 className="mt-5 font-display text-[clamp(2.1rem,4.4vw,3.8rem)] font-medium leading-[1.03] tracking-[-0.05em]">
            {title}
            <span className={`block ${light ? "text-[#E5A9BC]" : "text-[#8A1538]"}`}>{accent}</span>
          </h2>
        </div>
        {description && (
          <p className={`max-w-md text-sm leading-7 sm:text-base sm:leading-8 lg:justify-self-end ${light ? "text-white/65" : "text-[#101914]/65"}`}>
            {description}
          </p>
        )}
      </div>
    </Reveal>
  );
}

function TextLink({ href, children, light = false }: { href: string; children: string; light?: boolean }) {
  return (
    <Link
      href={href}
      className={`group/link inline-flex min-h-11 items-center gap-2.5 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8A1538] ${
        light ? "text-[#E5A9BC] hover:text-white" : "text-[#8A1538] hover:text-[#101914]"
      }`}
    >
      {children}
      <ArrowUpRight size={17} className="transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" aria-hidden />
    </Link>
  );
}

/* ───────── What we deliver: a photo background that changes as you scroll ─────────
   The section is pinned for a few screens. Each capability takes its turn, and the
   background photo changes with it. Give each item an `image` in ./content for a
   different photo per capability; without one, the section's own image is reused
   and the photo simply drifts to a new framing for each capability. */

const STEP_VH = 75; // scroll distance per capability, in screen heights
const FRAMING = [
  "object-[50%_40%]",
  "object-[15%_50%]",
  "object-[85%_55%]",
  "object-[50%_85%]",
  "object-[30%_20%]",
  "object-[70%_30%]",
];

type CapabilityItem = (typeof content.capabilities.items)[number] & { image?: string };

const imageOf = (item: CapabilityItem) =>
  item.image || (content.capabilities as { image?: string }).image || content.overview.image;

/** Pin only where it works well: a tall-enough screen and no reduced-motion preference. */
function useCanPin() {
  const [pin, setPin] = useState(true);
  useEffect(() => {
    const q = window.matchMedia("(min-height: 560px) and (prefers-reduced-motion: no-preference)");
    const update = () => setPin(q.matches);
    update();
    q.addEventListener("change", update);
    return () => q.removeEventListener("change", update);
  }, []);
  return pin;
}

function Capabilities() {
  const items = content.capabilities.items as CapabilityItem[];
  const N = items.length;
  const pin = useCanPin();
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "-6%"]);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (!pin) return;
    const i = Math.min(N - 1, Math.max(0, Math.floor(v * N)));
    setActive((old) => (old === i ? old : i));
  });

  const goTo = (i: number) => {
    setActive(i);
    const el = ref.current;
    if (!el || !pin) return;
    const range = el.offsetHeight - window.innerHeight;
    const top = el.getBoundingClientRect().top + window.scrollY + ((i + 0.5) / N) * range;
    window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
  };

  const current = items[Math.min(active, N - 1)];
  const CurrentIcon = current.icon;

  const heading = (
    <div>
      <Eyebrow light>{content.capabilities.eyebrow}</Eyebrow>
      <h2 id="cap-title" className="mt-4 font-display text-[clamp(1.9rem,3.6vw,3.2rem)] font-medium leading-[1.04] tracking-[-0.05em]">
        {content.capabilities.title}
        <span className="block text-[#E5A9BC]">{content.capabilities.accent}</span>
      </h2>
    </div>
  );

  /* Short screens and reduced motion: no pinning, just photo cards you scroll past. */
  if (!pin) {
    return (
      <section id="capabilities" aria-labelledby="cap-title" className={`${section} scroll-mt-20 bg-[#101914] text-white`}>
        <div className="container-pigeon">
          <Reveal>{heading}</Reveal>
          <ul className="mt-10 grid gap-4 md:grid-cols-2">
            {items.map((item, i) => {
              const Icon = item.icon;
              return (
                <li key={item.title}>
                  <article className="relative isolate flex min-h-[340px] flex-col justify-end overflow-hidden rounded-lg p-6 sm:p-8">
                    <Photo src={imageOf(item)} alt="" className={FRAMING[i % FRAMING.length]} />
                    <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#07100C]/95 via-[#07100C]/60 to-[#07100C]/30" />
                    <span className="relative mb-auto flex h-11 w-11 items-center justify-center rounded-lg bg-[#8A1538] text-white">
                      <Icon size={20} strokeWidth={1.5} aria-hidden />
                    </span>
                    <h3 className="relative mt-8 font-display text-2xl font-medium leading-tight tracking-[-0.03em]">{item.title}</h3>
                    <p className="relative mt-3 text-sm leading-7 text-white/75">{item.description}</p>
                    <div className="relative mt-4">
                      <TextLink href={enquiryHref(item.title)} light>
                        Discuss this service
                      </TextLink>
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={ref}
      id="capabilities"
      aria-labelledby="cap-title"
      className="relative scroll-mt-0 bg-[#101914] text-white"
      style={{ height: `${100 + (N - 1) * STEP_VH}svh` }}
    >
      <div className="sticky top-0 isolate h-svh overflow-hidden">
        {/* Photos. Only opacity and scale change, so it stays smooth on phones. */}
        <motion.div aria-hidden className="absolute -inset-y-[8%] inset-x-0 -z-20" style={reduce ? undefined : { y: bgY }}>
          {items.map((item, i) => (
            <motion.div
              key={item.title}
              className="absolute inset-0"
              initial={false}
              animate={{ opacity: i === active ? 1 : 0, scale: i === active ? 1 : 1.08 }}
              transition={{ duration: 1.1, ease: EASE }}
            >
              <Photo src={imageOf(item)} alt="" className={FRAMING[i % FRAMING.length]} />
            </motion.div>
          ))}
        </motion.div>
        <div aria-hidden className="absolute inset-0 -z-10 bg-[#07100C]/55" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-[#07100C]/90 via-[#07100C]/50 to-[#07100C]/25" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-[#07100C]/85 via-transparent to-[#07100C]/60" />

        <div className="container-pigeon flex h-full flex-col justify-between pb-6 pt-24 sm:pb-10 sm:pt-28">
          <Reveal>{heading}</Reveal>

          <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
            {/* The capability whose turn it is */}
            <div aria-live="polite" className="min-h-[15rem] sm:min-h-[17rem]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active}
                  initial={reduce ? false : { opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.45, ease: EASE }}
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#8A1538] text-white sm:h-14 sm:w-14">
                    <CurrentIcon size={24} strokeWidth={1.5} aria-hidden />
                  </span>
                  <h3 className="mt-5 max-w-xl font-display text-[clamp(2rem,4.6vw,4.2rem)] font-medium leading-[1.04] tracking-[-0.05em]">{current.title}</h3>
                  <p className="mt-4 line-clamp-5 max-w-lg text-sm leading-7 text-white/80 sm:line-clamp-none sm:text-base sm:leading-8">{current.description}</p>
                  <div className="mt-5">
                    <TextLink href={enquiryHref(current.title)} light>
                      Discuss this service
                    </TextLink>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Desktop: every capability, with the current one lit */}
            <ul className="hidden lg:block">
              {items.map((item, i) => {
                const Icon = item.icon;
                const on = i === active;
                return (
                  <li key={item.title}>
                    <button
                      type="button"
                      onClick={() => goTo(i)}
                      aria-current={on ? "true" : undefined}
                      className="group flex w-full items-center gap-4 rounded-2xl px-4 py-3.5 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#E5A9BC]"
                    >
                      <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-colors duration-500 ${on ? "bg-[#8A1538] text-white" : "bg-white/10 text-white/60 group-hover:bg-white/20"}`}>
                        <Icon size={18} strokeWidth={1.5} aria-hidden />
                      </span>
                      <span className={`font-display text-lg font-medium tracking-[-0.02em] transition-all duration-500 ${on ? "translate-x-1 text-white" : "text-white/50 group-hover:text-white/80"}`}>{item.title}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Progress: tap a segment to jump */}
          <div className="flex items-center gap-2" role="group" aria-label="Capabilities">
            {items.map((item, i) => (
              <button
                key={item.title}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Show ${item.title}`}
                aria-current={i === active ? "true" : undefined}
                className="group relative h-6 flex-1 focus-visible:outline-none"
              >
                <span className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 overflow-hidden rounded-lg bg-white/25 group-hover:bg-white/40">
                  <motion.span
                    className="absolute inset-0 origin-left rounded-lg bg-white"
                    initial={false}
                    animate={{ scaleX: i <= active ? 1 : 0 }}
                    transition={{ duration: 0.6, ease: EASE }}
                  />
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── Industries: swipeable on phones, a fitted grid everywhere else ───────── */

function Industries() {
  const items = content.industries.items;
  return (
    <section id="industries" className={`${section} scroll-mt-20`}>
      <div className="container-pigeon">
        <SectionHeading {...content.industries} />

        <div className="-mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:-mx-8 sm:px-8 md:mx-0 md:grid md:grid-cols-[repeat(auto-fit,minmax(min(100%,18.5rem),1fr))] md:gap-5 md:overflow-visible md:px-0 md:pb-0 lg:mt-14 [&::-webkit-scrollbar]:hidden">
          {items.map((sector, i) => {
            const Icon = sector.icon;
            return (
              <Reveal key={sector.id} delay={i * 0.06} y={24} className="w-[82vw] max-w-[22rem] shrink-0 snap-center md:w-auto md:max-w-none">
                <article className="group relative isolate aspect-[4/5] overflow-hidden rounded-lg bg-[#101914] text-white">
                  <Photo src={sector.image} alt={sector.title} className="transition-transform duration-[1200ms] ease-out motion-safe:group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07100C]/95 via-[#07100C]/35 to-[#07100C]/10" />

                  <span className="absolute left-5 top-5 flex h-11 w-11 items-center justify-center rounded-lg bg-[#F5F2EC] text-[#8A1538]">
                    <Icon size={20} strokeWidth={1.5} aria-hidden />
                  </span>

                  <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                    <p className="text-xs font-medium text-[#E5A9BC]">{sector.subtitle}</p>
                    <h3 className="mt-2 font-display text-2xl font-medium leading-[1.08] tracking-[-0.035em] sm:text-[1.7rem]">{sector.title}</h3>

                    {/* On devices that hover, the text opens on hover or focus. Touch screens always show it. */}
                    <div className="grid grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-out [@media(hover:hover)]:grid-rows-[0fr] [@media(hover:hover)]:group-focus-within:grid-rows-[1fr] [@media(hover:hover)]:group-hover:grid-rows-[1fr]">
                      <div className="overflow-hidden">
                        <p className="pt-3 text-sm leading-6 text-white/75">{sector.description}</p>
                      </div>
                    </div>

                    <Link
                      href={enquiryHref(sector.title)}
                      className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                    >
                      Explore this sector
                      <ArrowUpRight size={17} aria-hidden className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ───────── Quality ───────── */

function Quality() {
  return (
    <section id="quality" className={`${section} scroll-mt-20 bg-[#EAE8E0]`}>
      <div className="container-pigeon">
        <SectionHeading {...content.quality} />

        <Reveal delay={0.05}>
          <div className="relative mt-10 flex flex-col justify-between gap-8 overflow-hidden rounded-lg bg-[#101914] p-7 text-white sm:flex-row sm:items-end sm:p-10 lg:mt-14">
            <div className="relative z-10">
              <Eyebrow light>Our commitment</Eyebrow>
              <h3 className="mt-5 max-w-md font-display text-3xl font-medium leading-[1.06] tracking-[-0.04em] sm:text-4xl">
                People, quality and responsibility.
              </h3>
            </div>
            <p className="relative z-10 flex items-center gap-3 text-sm text-white/65">
              <ShieldCheck size={20} className="text-[#E5A9BC]" aria-hidden />
              Built around responsible delivery
            </p>
            <span aria-hidden className="pointer-events-none absolute -bottom-16 right-2 font-display text-[220px] font-semibold leading-none text-white/[0.035]">
              P
            </span>
          </div>
        </Reveal>

        <ul className="mt-4 grid grid-cols-[repeat(auto-fit,minmax(min(100%,17rem),1fr))] gap-4">
          {content.quality.items.map((item, i) => (
            <li key={item.title}>
              <Reveal delay={i * 0.07} y={22} className="h-full">
                <div className="group flex h-full flex-col rounded-lg bg-[#F5F2EC] p-6 transition-all duration-500 hover:-translate-y-1 hover:bg-white hover:shadow-[0_30px_60px_-40px_rgba(16,25,20,0.45)] sm:p-7">
                  <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#8A1538]/[0.08] text-[#8A1538] transition-colors duration-500 group-hover:bg-[#8A1538] group-hover:text-white">
                    <CheckCircle2 size={22} strokeWidth={1.5} aria-hidden />
                  </span>
                  <h3 className="mt-6 font-display text-xl font-medium leading-snug tracking-[-0.025em] sm:text-2xl">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#101914]/65">{item.description}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ───────── Page ───────── */

export default function ConstructionPage() {
  const o = content.overview;
  const p = content.portfolio;
  const c = content.contact;

  return (
    <main className="overflow-clip bg-[#F5F2EC] text-[#101914]">
      <PageHeader {...content.hero} />

      {/* Introduction */}
      <section className={section}>
        <div className="container-pigeon grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <Reveal>
            <Eyebrow>{o.eyebrow}</Eyebrow>
            <h2 className="mt-5 max-w-2xl font-display text-[clamp(2.1rem,4.6vw,4rem)] font-medium leading-[1.03] tracking-[-0.05em]">
              {o.title}
              <span className="block text-[#8A1538]">{o.accent}</span>
            </h2>
            <div className="mt-7 max-w-xl space-y-4 text-sm leading-7 text-[#101914]/70 sm:text-base sm:leading-8">
              {o.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-7">
              <TextLink href={enquiryHref()}>{o.action}</TextLink>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="group relative aspect-[5/4] overflow-hidden rounded-lg bg-[#DAD8CF] lg:aspect-[4/5]">
              <Photo src={o.image} alt={o.imageAlt} className="transition-transform duration-[1200ms] ease-out motion-safe:group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07100C]/80 via-[#07100C]/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-9">
                <Eyebrow light>{o.imageLabel}</Eyebrow>
                <h3 className="mt-3 max-w-sm font-display text-2xl font-medium leading-tight text-white sm:text-3xl">{o.imageCaption}</h3>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <Capabilities />
      <Industries />
      <Quality />

      {/* Portfolio */}
      <section className={section}>
        <div className="container-pigeon grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <Eyebrow>{p.eyebrow}</Eyebrow>
            <h2 className="mt-5 font-display text-[clamp(2.1rem,4.4vw,3.8rem)] font-medium leading-[1.03] tracking-[-0.05em]">
              {p.title}
              <span className="block text-[#8A1538]">{p.accent}</span>
            </h2>
            <p className="mt-6 max-w-lg text-sm leading-7 text-[#101914]/70 sm:text-base sm:leading-8">{p.description}</p>
            <div className="mt-7">
              <TextLink href={p.href}>{p.action}</TextLink>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="group relative aspect-[4/3] overflow-hidden rounded-lg bg-[#DAD8CF] sm:aspect-[5/4]">
              <Photo src={p.image} alt={p.imageAlt} className="transition-transform duration-[1200ms] ease-out motion-safe:group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07100C]/80 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-9">
                <Eyebrow light>Project experience</Eyebrow>
                <h3 className="mt-3 max-w-md font-display text-2xl font-medium leading-tight text-white sm:text-4xl">{p.imageCaption}</h3>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Final call to action */}
      <section className="pb-16 sm:pb-20 lg:pb-28">
        <div className="container-pigeon">
          <div className="relative isolate overflow-hidden rounded-lg bg-[#101914] text-white">
            <div aria-hidden className="absolute inset-0 -z-10 opacity-30">
              <Photo src={c.image} alt="" />
            </div>
            <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-[#101914] via-[#101914]/85 to-[#101914]/50" />

            <div className="grid gap-8 p-7 sm:p-12 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-16 lg:p-16">
              <div className="max-w-3xl">
                <Eyebrow light>{c.eyebrow}</Eyebrow>
                <h2 className="mt-5 font-display text-[clamp(2.1rem,4.6vw,4rem)] font-medium leading-[1.03] tracking-[-0.05em]">{c.title}</h2>
                <p className="mt-5 max-w-xl text-sm leading-7 text-white/70 sm:text-base sm:leading-8">{c.description}</p>
              </div>

              <Link
                href={enquiryHref()}
                className="group inline-flex min-h-14 items-center justify-between gap-8 rounded-lg bg-[#F5F2EC] px-7 text-sm font-semibold text-[#101914] transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                {c.action}
                <ArrowRight size={19} aria-hidden className="text-[#8A1538] transition-transform duration-300 group-hover:translate-x-1.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}