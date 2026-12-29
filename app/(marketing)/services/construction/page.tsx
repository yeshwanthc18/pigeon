"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ShieldCheck, ImageOff } from "lucide-react";
import { PageHeader, Reveal } from "@/components/site/animated";
import { constructionContent as content } from "./content";

const sectionClass = "px-4 py-14 sm:px-8 sm:py-20 lg:px-12 lg:py-24";
const focusClass = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8A1538]";

function enquiryHref(service?: string) {
  const query = new URLSearchParams({ division: content.divisionName });
  if (service) query.set("service", service);
  return `${content.contact.href}?${query.toString()}`;
}

function Eyebrow({ children, light = false }: { children: string; light?: boolean }) {
  return (
    <p className={`flex items-center gap-3 text-[10px] font-semibold uppercase leading-relaxed tracking-[0.18em] ${light ? "text-[#F3BCCB]" : "text-[#8A1538]"}`}>
      <span aria-hidden="true" className="h-px w-7 shrink-0 bg-current" />
      {children}
    </p>
  );
}

function SectionHeading({ eyebrow, title, accent, description }: {
  eyebrow: string; title: string; accent: string; description?: string;
}) {
  return (
    <Reveal>
      <div className="grid min-w-0 gap-5 md:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] md:items-end md:gap-10">
        <div className="min-w-0">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="mt-4 font-display text-[clamp(2rem,4.4vw,3.75rem)] font-medium leading-[1.07] tracking-[-0.045em] [overflow-wrap:anywhere]">
            {title}<span className="block text-[#8A1538]">{accent}</span>
          </h2>
        </div>
        {description && <p className="max-w-md text-sm leading-7 text-[#101914]/70 sm:text-base md:justify-self-end">{description}</p>}
      </div>
    </Reveal>
  );
}

function Photo({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  return src && failedSrc !== src ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} loading="lazy" decoding="async" onError={() => setFailedSrc(src)} className={`absolute inset-0 h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.035] ${className}`} />
  ) : (
    <div className="absolute inset-0 flex items-center justify-center bg-[#DAD8CF] text-[#101914]/40" role={alt ? "img" : undefined} aria-label={alt || undefined} aria-hidden={alt ? undefined : true}>
      <ImageOff size={28} strokeWidth={1.2} aria-hidden="true" />
    </div>
  );
}

function TextLink({ href, children }: { href: string; children: string }) {
  return <Link href={href} className={`group/link inline-flex min-h-11 max-w-full items-center gap-3 text-sm font-semibold leading-snug text-[#8A1538] hover:underline hover:underline-offset-4 ${focusClass}`}>
    <span className="min-w-0 [overflow-wrap:anywhere]">{children}</span>
    <ArrowUpRight size={17} aria-hidden="true" className="shrink-0 motion-safe:transition-transform motion-safe:group-hover/link:-translate-y-0.5 motion-safe:group-hover/link:translate-x-0.5" />
  </Link>;
}

export default function ConstructionPage() {
  return (
    <main className="bg-[#F5F2EC] text-[#101914]">
      {/* Retain the site's existing hero component and video path. */}
      <PageHeader {...content.hero} />

      {/* Compact in-page index. Wraps naturally, without a horizontal scroll. */}
      <nav aria-label={content.navigationLabel} className="border-b border-[#101914]/10 bg-[#FAF8F4] px-4 sm:px-8 lg:px-12">
        <div className="container-pigeon flex flex-col gap-2 py-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <span className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#8A1538]">{content.navigationLabel}</span>
          <div className="flex flex-wrap gap-x-5 gap-y-1 sm:gap-x-7">
            {content.navigation.map((item) => <a key={item.id} href={`#${item.id}`} className={`inline-flex min-h-11 items-center text-xs font-medium text-[#101914]/75 hover:text-[#8A1538] ${focusClass}`}>{item.label}</a>)}
          </div>
        </div>
      </nav>

      <section id="overview" className={`${sectionClass} scroll-mt-32`}>
        <div className="container-pigeon grid min-w-0 gap-9 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-center lg:gap-14 xl:gap-20">
          <Reveal>
            <div className="min-w-0">
              <Eyebrow>{content.overview.eyebrow}</Eyebrow>
              <h2 className="mt-5 font-display text-[clamp(2.25rem,4.8vw,4rem)] font-medium leading-[1.04] tracking-[-0.05em] [overflow-wrap:anywhere]">{content.overview.title}<span className="block text-[#8A1538]">{content.overview.accent}</span></h2>
              <div className="mt-6 space-y-4 text-sm leading-7 text-[#101914]/70 sm:text-base sm:leading-8">
                {content.overview.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
              <div className="mt-7"><TextLink href={enquiryHref()}>{content.overview.action}</TextLink></div>
            </div>
          </Reveal>
          <div className="min-w-0">
            <Reveal delay={0.08}>
              <figure className="group overflow-hidden border border-[#101914]/10 bg-[#FAF8F4]">
                <div className="relative aspect-[4/3] overflow-hidden bg-[#DAD8CF] sm:aspect-[5/4]">
                  <Photo src={content.overview.image} alt={content.overview.imageAlt} />
                </div>
                <figcaption className="border-t border-[#101914]/10 p-4 sm:p-6">
                  <Eyebrow>{content.overview.imageLabel}</Eyebrow>
                  <p className="mt-2 font-display text-xl font-medium leading-snug tracking-tight sm:text-2xl">{content.overview.imageCaption}</p>
                </figcaption>
              </figure>
            </Reveal>
            <div className="grid grid-cols-2 divide-x divide-[#101914]/10 border-x border-b border-[#101914]/10 bg-white/60">
              {[{ count: content.capabilities.items.length, label: content.capabilities.countLabel }, { count: content.industries.items.length, label: content.industries.countLabel }].map((item) => (
                <div key={item.label} className="min-w-0 p-4 sm:p-6">
                  <p className="font-display text-3xl font-medium leading-none tracking-tight text-[#8A1538] sm:text-4xl">{String(item.count).padStart(2, "0")}</p>
                  <p className="mt-2 text-[11px] font-medium leading-snug text-[#101914]/70 sm:text-xs">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* All capabilities remain visible, including on touch devices. */}
      <section id="capabilities" className={`${sectionClass} scroll-mt-32 border-y border-[#101914]/10 bg-[#FAF8F4]`}>
        <div className="container-pigeon">
          <SectionHeading {...content.capabilities} />
          <div className="mt-8 grid min-w-0 grid-cols-1 gap-3 sm:mt-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
            {content.capabilities.items.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="group relative flex min-w-0 flex-col border border-[#101914]/10 bg-white p-5 transition-colors hover:border-[#8A1538]/40 sm:p-7">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#8A1538]/[0.07] text-[#8A1538] motion-safe:transition-colors group-hover:bg-[#8A1538] group-hover:text-white"><Icon size={24} strokeWidth={1.5} aria-hidden="true" /></span>
                  <h3 className="mt-5 font-display text-xl font-medium leading-tight tracking-tight [overflow-wrap:anywhere] sm:text-2xl">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#101914]/70">{item.description}</p>
                  <div className="mt-auto pt-5"><div className="border-t border-[#101914]/10 pt-2"><TextLink href={enquiryHref(item.title)}>{content.capabilities.action}</TextLink></div></div>
                  <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-[#8A1538] motion-safe:transition-transform motion-safe:duration-500 group-hover:scale-x-100 group-focus-within:scale-x-100" />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Image-led industries: no fixed-height interactive panel or hidden descriptions. */}
      <section id="industries" className={`${sectionClass} scroll-mt-32`}>
        <div className="container-pigeon">
          <SectionHeading {...content.industries} />
          <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:grid-cols-2 lg:gap-6">
            {content.industries.items.map((sector) => {
              const Icon = sector.icon;
              return (
                <article key={sector.id} className="group flex min-w-0 flex-col overflow-hidden border border-[#101914]/10 bg-white">
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#DAD8CF]">
                    <Photo src={sector.image} alt={sector.title} />
                    <div className="absolute left-3 top-3 flex h-11 w-11 items-center justify-center bg-[#F5F2EC] text-[#8A1538] sm:left-4 sm:top-4"><Icon size={21} strokeWidth={1.5} aria-hidden="true" /></div>
                  </div>
                  <div className="flex flex-1 flex-col p-5 sm:p-7">
                    <p className="text-[10px] font-semibold uppercase leading-relaxed tracking-[0.15em] text-[#8A1538]">{sector.subtitle}</p>
                    <h3 className="mt-2 font-display text-2xl font-medium leading-tight tracking-[-0.025em] [overflow-wrap:anywhere] sm:text-3xl">{sector.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-[#101914]/70">{sector.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quality commitments — short enough to keep all visible. */}
      <section id="quality" className={`${sectionClass} scroll-mt-32 border-y border-[#101914]/10 bg-[#FAF8F4]`}>
        <div className="container-pigeon">
          <SectionHeading {...content.quality} />
          <div className="mt-8 grid min-w-0 gap-px border border-[#101914]/10 bg-[#101914]/10 sm:mt-10 md:grid-cols-3">
            {content.quality.items.map((item) => (
              <article key={item.title} className="min-w-0 bg-white p-5 sm:p-7 lg:p-8">
                <ShieldCheck size={28} strokeWidth={1.4} className="text-[#8A1538]" aria-hidden="true" />
                <h3 className="mt-5 font-display text-xl font-medium leading-snug tracking-tight [overflow-wrap:anywhere]">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#101914]/70">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Compact editorial portfolio block; no invented project attribution. */}
      <section className={sectionClass}>
        <div className="container-pigeon">
          <div className="grid min-w-0 overflow-hidden border border-[#101914]/10 bg-white md:grid-cols-2 md:items-stretch">
            <div className="group relative aspect-[16/10] min-w-0 overflow-hidden bg-[#DAD8CF] md:aspect-auto md:min-h-[320px]">
              <Photo src={content.portfolio.image} alt={content.portfolio.imageAlt} />
              <div className="absolute bottom-3 left-3 bg-[#F5F2EC] px-3 py-2 text-xs font-medium text-[#101914]">{content.portfolio.imageCaption}</div>
            </div>
            <div className="flex min-w-0 flex-col justify-center p-6 sm:p-9 lg:p-12">
              <Eyebrow>{content.portfolio.eyebrow}</Eyebrow>
              <h2 className="mt-4 font-display text-[clamp(2rem,3.4vw,3.25rem)] font-medium leading-[1.08] tracking-[-0.04em] [overflow-wrap:anywhere]">{content.portfolio.title}<span className="block text-[#8A1538]">{content.portfolio.accent}</span></h2>
              <p className="mt-5 text-sm leading-7 text-[#101914]/70 sm:text-base">{content.portfolio.description}</p>
              <div className="mt-5"><TextLink href={content.portfolio.href}>{content.portfolio.action}</TextLink></div>
            </div>
          </div>
        </div>
      </section>

      {/* High-contrast final action, with text in normal flow. */}
      <section className="px-4 pb-14 sm:px-8 sm:pb-20 lg:px-12 lg:pb-24">
        <div className="container-pigeon">
          <div className="relative isolate overflow-hidden bg-[#101914] text-white">
            <div aria-hidden="true" className="absolute inset-0 -z-10 opacity-20"><Photo src={content.contact.image} alt="" /></div>
            <div className="grid min-w-0 gap-6 p-6 sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,auto)] lg:items-end lg:gap-12 lg:p-14">
              <div className="min-w-0">
                <Eyebrow light>{content.contact.eyebrow}</Eyebrow>
                <h2 className="mt-4 max-w-2xl font-display text-[clamp(2rem,4vw,3.5rem)] font-medium leading-[1.07] tracking-[-0.04em] [overflow-wrap:anywhere]">{content.contact.title}</h2>
                <p className="mt-4 max-w-xl text-sm leading-7 text-white/75 sm:text-base">{content.contact.description}</p>
              </div>
              <Link href={enquiryHref()} className="group inline-flex min-h-14 w-full min-w-0 items-center justify-between gap-4 bg-[#F5F2EC] px-5 py-4 text-sm font-semibold leading-snug text-[#101914] transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:w-fit">
                <span className="min-w-0 [overflow-wrap:anywhere]">{content.contact.action}</span><ArrowRight size={19} aria-hidden="true" className="shrink-0 text-[#8A1538] motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
