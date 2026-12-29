"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Award, BadgeCheck, FileCheck2, FileText, Maximize2, ShieldCheck, X } from "lucide-react";
import { certifications } from "@/lib/site-data";

/* ───────────── Add the real certificate scans here ───────────── */
export type CertificateDocument = {
  image: string; // Actual scan or digital certificate exported as JPG, PNG, or WebP.
  alt?: string;
  originalUrl?: string; // Optional original PDF or higher-resolution document.
};
export type CertificateDocuments = Readonly<Record<string, CertificateDocument | undefined>>;

const CERTIFICATE_DOCUMENTS: CertificateDocuments = {
  [certifications[0]]: {
    image: "/images/isoqar.png",
  },
  [certifications[1]]: {
    image: "/images/isoqar.png",
  },
  [certifications[2]]: {
    image: "/images/certificates/icv.jpg",
  },
  [certifications[3]]: {
    image: "/images/certificates/ohsas-18001.jpg",
  },
  [certifications[4]]: {
    image: "/images/certificates/sc-security.jpg",
  },
  [certifications[5]]: {
    image: "/images/certificates/qatar-energy.jpg",
  },
};

const CONFIG = {
  previewDuration: 0.4, // Document crossfade in the left panel.
  zoomDuration: 0.48, // Expand and return animation speed.
  scrollCloseDistance: 24, // Page scroll (px) before automatically closing.
  maxViewerWidth: 880,
  maxViewerHeight: 820,
  ease: [0.22, 1, 0.36, 1] as const,
};

const certificationGroups = [
  {
    label: "Quality",
    title: "Quality & operational standards",
    description: "A commitment to consistent processes, professional delivery and the standards required across our operations.",
    icon: Award,
    items: certifications.slice(0, 2),
  },
  {
    label: "Compliance",
    title: "Compliance & accountability",
    description: "A structured approach to operational requirements, documentation and responsible service delivery.",
    icon: FileCheck2,
    items: certifications.slice(2, 4),
  },
  {
    label: "Safety",
    title: "Safety in every operation",
    description: "A focus on safe working practices, workforce awareness and responsible project execution.",
    icon: BadgeCheck,
    items: certifications.slice(4),
  },
];

type Rect = { top: number; left: number; width: number; height: number };
type OpenDocument = {
  name: string;
  document: CertificateDocument;
  origin: Rect;
  target: Rect;
};

const focusClass = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8A1538]";
const iconButton = `inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#101914]/15 text-[#101914] transition-colors hover:border-[#8A1538] hover:text-[#8A1538] ${focusClass}`;

function rectOf(el: HTMLElement): Rect {
  const { top, left, width, height } = el.getBoundingClientRect();
  return { top, left, width, height };
}

function viewerRect(): Rect {
  const width = Math.max(1, Math.min(CONFIG.maxViewerWidth, window.innerWidth - 24));
  const height = Math.max(1, Math.min(CONFIG.maxViewerHeight, window.innerHeight - 32));
  return { top: (window.innerHeight - height) / 2, left: (window.innerWidth - width) / 2, width, height };
}

function DocumentPlaceholder({ small = false }: { small?: boolean }) {
  return (
    <span className={`flex h-full w-full min-w-0 flex-col items-center justify-center gap-2 text-center text-[#101914]/55 ${small ? "p-1" : "p-6"}`}>
      <FileText aria-hidden="true" strokeWidth={1.3} size={small ? 20 : 36} className="shrink-0 text-[#8A1538]/65" />
      {!small && <><span className="text-sm font-medium text-[#101914]">Document preview unavailable</span><span className="max-w-[240px] text-xs leading-5">The original certificate scan has not been added or could not be loaded.</span></>}
    </span>
  );
}

function DocumentImage({ document, name, failed, onError, small = false }: {
  document?: CertificateDocument;
  name: string;
  failed: boolean;
  onError: (src: string) => void;
  small?: boolean;
}) {
  if (!document?.image?.trim() || failed) return <DocumentPlaceholder small={small} />;
  return (
    // A native image supports local scans without changes to next.config.js.
    // eslint-disable-next-line @next/next/no-img-element
    <img src={document.image} alt={small ? "" : document.alt || `Document: ${name}`} loading={small ? "lazy" : "eager"} decoding="async" draggable={false} onError={() => onError(document.image)} className="block h-full w-full object-contain object-center" />
  );
}

export function CertificationsSection({ documents = CERTIFICATE_DOCUMENTS }: { documents?: CertificateDocuments } = {}) {
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const [activeGroup, setActiveGroup] = useState(0);
  const [activeName, setActiveName] = useState(certificationGroups[0].items[0] || "");
  const [failedImages, setFailedImages] = useState<ReadonlySet<string>>(() => new Set());
  const [expanded, setExpanded] = useState<OpenDocument | null>(null);
  const [returnRect, setReturnRect] = useState<Rect | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const openRef = useRef(false);

  const group = certificationGroups[activeGroup];
  const current = group.items.includes(activeName) ? activeName : group.items[0] || "";
  const currentDocument = documents[current];
  const hasImage = (document?: CertificateDocument) => Boolean(document?.image?.trim() && !failedImages.has(document.image));
  const markFailed = useCallback((src: string) => {
    setFailedImages((previous) => previous.has(src) ? previous : new Set([...previous, src]));
  }, []);

  const closeDocument = useCallback((restoreFocus = false) => {
    if (!openRef.current) return;
    openRef.current = false;
    const preview = previewRef.current;
    if (preview) setReturnRect(rectOf(preview));
    setExpanded(null);
    if (restoreFocus) triggerRef.current?.focus({ preventScroll: true });
  }, []);

  const openDocument = (name: string, trigger: HTMLElement) => {
    setActiveName(name);
    const document = documents[name];
    if (!document || !hasImage(document)) return;
    const origin = rectOf(previewRef.current || trigger);
    triggerRef.current = trigger;
    openRef.current = true;
    setReturnRect(origin);
    setExpanded({ name, document, origin, target: viewerRect() });
  };

  const selectGroup = (index: number) => {
    if (expanded) closeDocument();
    setActiveGroup(index);
    setActiveName(certificationGroups[index].items[0] || "");
  };

  useEffect(() => {
    if (!expanded) return;
    const startY = window.scrollY;
    const startX = window.scrollX;
    const startTop = previewRef.current?.getBoundingClientRect().top;
    closeRef.current?.focus({ preventScroll: true });

    const outside = (event: PointerEvent) => {
      if (event.target instanceof Node && !viewerRef.current?.contains(event.target)) closeDocument();
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") { event.preventDefault(); closeDocument(true); }
    };
    const scroll = (event: Event) => {
      if (event.target instanceof Node && viewerRef.current?.contains(event.target)) return;
      const nowTop = previewRef.current?.getBoundingClientRect().top;
      const delta = Math.max(Math.abs(window.scrollY - startY), Math.abs(window.scrollX - startX), startTop !== undefined && nowTop !== undefined ? Math.abs(nowTop - startTop) : 0);
      if (delta >= CONFIG.scrollCloseDistance) closeDocument();
    };
    // Also support smooth-scroll implementations driven by wheel input.
    const wheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaY) > 0 || Math.abs(event.deltaX) > 0) closeDocument();
    };
    const resize = () => closeDocument();
    const observer = typeof IntersectionObserver !== "undefined" && sectionRef.current
      ? new IntersectionObserver(([entry]) => { if (!entry.isIntersecting) closeDocument(); }, { threshold: 0 }) : null;
    if (observer && sectionRef.current) observer.observe(sectionRef.current);
    document.addEventListener("pointerdown", outside, true);
    document.addEventListener("keydown", escape);
    window.addEventListener("scroll", scroll, { passive: true, capture: true });
    window.addEventListener("wheel", wheel, { passive: true });
    window.addEventListener("resize", resize);
    return () => {
      observer?.disconnect();
      document.removeEventListener("pointerdown", outside, true);
      document.removeEventListener("keydown", escape);
      window.removeEventListener("scroll", scroll, true);
      window.removeEventListener("wheel", wheel);
      window.removeEventListener("resize", resize);
    };
  }, [expanded, closeDocument]);

  const zoomTransition = { duration: reduce ? 0 : CONFIG.zoomDuration, ease: CONFIG.ease };
  const reveal = {
    initial: reduce ? false as const : { opacity: 0, y: 14 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: { duration: reduce ? 0 : 0.55, ease: CONFIG.ease },
  };

  return (
    <section ref={sectionRef} id="certifications" aria-labelledby="certifications-heading" className="border-t border-[#101914]/10 bg-[#F5F2EC] text-[#101914]">
      <div className="container-pigeon min-w-0 px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
        <motion.div {...reveal} className="mb-7 grid min-w-0 gap-4 border-b border-[#101914]/10 pb-6 md:mb-9 md:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] md:items-end md:gap-8">
          <div className="min-w-0">
            <p className="mb-4 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8A1538]"><span className="h-px w-8 shrink-0 bg-[#8A1538]" />Our standards</p>
            <h2 id="certifications-heading" className="font-display text-[clamp(2.1rem,4.6vw,3.8rem)] font-medium leading-[1.06] tracking-[-0.045em]">Built on trust.<br /><span className="text-[#8A1538]">Backed by standards.</span></h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-[#101914]/65 md:justify-self-end">Our certifications and compliance commitments reflect our focus on quality, accountability and responsible operations.</p>
        </motion.div>

        <div className="grid min-w-0 items-start gap-5 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-9 xl:gap-12">
          {/* Left: real certificate, not a decorative industrial photograph. */}
          <motion.div {...reveal} className="min-w-0 border border-[#101914]/10 bg-white/65 p-3 sm:p-5">
            <div className="mb-3 flex min-w-0 items-center justify-between gap-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8A1538]">
              <span className="flex min-w-0 items-center gap-2"><FileCheck2 size={15} className="shrink-0" aria-hidden="true" />Document showcase</span>
              <span className="shrink-0 text-[#101914]/50">{group.label}</span>
            </div>
            <div ref={previewRef} className="relative h-[clamp(230px,43vw,430px)] min-w-0 overflow-hidden border border-[#101914]/10 bg-[#ECE7DE] lg:h-[clamp(300px,32vw,460px)]">
              <AnimatePresence initial={false} mode="sync">
                <motion.div key={`${current}-${currentDocument?.image || "pending"}`} initial={{ opacity: reduce ? 1 : 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0 : CONFIG.previewDuration }} className="pointer-events-none absolute inset-0 p-3 sm:p-5">
                  <DocumentImage document={currentDocument} name={current} failed={Boolean(currentDocument && failedImages.has(currentDocument.image))} onError={markFailed} />
                </motion.div>
              </AnimatePresence>
              {hasImage(currentDocument) && (
                <button type="button" aria-label={`Enlarge ${current}`} aria-haspopup="dialog" onClick={(event) => openDocument(current, event.currentTarget)} className="group absolute inset-0 flex cursor-zoom-in items-end justify-end p-3 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#8A1538] sm:p-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#8A1538] text-white shadow-sm transition-transform motion-safe:group-hover:scale-105"><Maximize2 size={19} aria-hidden="true" /></span>
                </button>
              )}
            </div>
            <div className="mt-4 flex min-w-0 flex-wrap items-start justify-between gap-2">
              <div className="min-w-0 flex-1">
                {hasImage(currentDocument) ? <button type="button" aria-haspopup="dialog" onClick={(event) => openDocument(current, event.currentTarget)} className={`block max-w-full break-words text-left text-sm font-medium leading-6 hover:text-[#8A1538] ${focusClass}`}>{current}</button> : <p className="break-words text-sm font-medium leading-6">{current || "No documents in this category"}</p>}
                <p className="mt-1 text-xs leading-5 text-[#101914]/55">{hasImage(currentDocument) ? "Click the document to enlarge and inspect." : "Actual document scan to be added."}</p>
              </div>
              {currentDocument?.originalUrl && <a href={currentDocument.originalUrl} target="_blank" rel="noopener noreferrer" className={`inline-flex shrink-0 items-center gap-1 text-xs font-medium text-[#8A1538] ${focusClass}`}>Original <ArrowUpRight size={13} aria-hidden="true" /></a>}
            </div>
          </motion.div>

          {/* Right: categories and individually clickable certification titles. */}
          <motion.div {...reveal} className="min-w-0">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#101914]/55"><span>Explore our standards</span><span className="tabular-nums">{String(activeGroup + 1).padStart(2, "0")} / {String(certificationGroups.length).padStart(2, "0")}</span></div>
            <div role="group" aria-label="Certification categories" className="grid grid-cols-3 gap-1 border-b border-[#101914]/15 sm:gap-2">
              {certificationGroups.map((item, index) => {
                const Icon = item.icon;
                const active = activeGroup === index;
                return <button key={item.label} type="button" aria-pressed={active} onClick={() => selectGroup(index)} className={`relative flex min-w-0 flex-col items-start justify-center gap-2 px-1.5 py-3 text-left sm:px-3 ${active ? "text-[#8A1538]" : "text-[#101914]/65 hover:text-[#101914]"} ${focusClass}`}><Icon size={20} strokeWidth={1.5} aria-hidden="true" /><span className="max-w-full break-words text-[11px] font-semibold sm:text-sm">{item.label}</span><span className={`absolute inset-x-0 -bottom-px h-0.5 origin-left bg-[#8A1538] motion-safe:transition-transform motion-safe:duration-300 ${active ? "scale-x-100" : "scale-x-0"}`} /></button>;
              })}
            </div>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={group.label} initial={reduce ? false : { opacity: 0, y: 7 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: reduce ? 0 : -5 }} transition={{ duration: reduce ? 0 : 0.22, ease: CONFIG.ease }} className="min-w-0 pt-5">
                <h3 className="font-display text-2xl font-medium leading-tight tracking-[-0.035em] sm:text-3xl">{group.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#101914]/65">{group.description}</p>
                <ul className="mt-5 border-t border-[#101914]/10">
                  {group.items.map((name, index) => {
                    const document = documents[name];
                    const available = hasImage(document);
                    const active = name === current;
                    return <li key={`${name}-${index}`} className="min-w-0 border-b border-[#101914]/10"><button type="button" aria-pressed={active} aria-haspopup={available ? "dialog" : undefined} onMouseEnter={() => { if (!expanded) setActiveName(name); }} onFocus={() => { if (!expanded) setActiveName(name); }} onClick={(event) => openDocument(name, event.currentTarget)} className={`group grid w-full min-w-0 grid-cols-[46px_minmax(0,1fr)_20px] items-center gap-3 py-3 text-left sm:grid-cols-[58px_minmax(0,1fr)_24px] sm:gap-4 ${focusClass}`}>
                      <span className={`block aspect-[4/5] overflow-hidden border bg-white/70 p-1 ${active ? "border-[#8A1538]/50" : "border-[#101914]/10"}`}><DocumentImage document={document} name={name} small failed={Boolean(document && failedImages.has(document.image))} onError={markFailed} /></span>
                      <span className="min-w-0"><span className={`block break-words text-sm font-medium leading-6 transition-colors ${active ? "text-[#8A1538]" : "text-[#101914] group-hover:text-[#8A1538]"}`}>{name}</span><span className="mt-0.5 block text-xs leading-5 text-[#101914]/55">{available ? "View document" : "Document preview unavailable"}</span></span>
                      {available ? <Maximize2 size={17} aria-hidden="true" className="shrink-0 text-[#8A1538]" /> : <FileText size={17} aria-hidden="true" className="shrink-0 text-[#101914]/35" />}
                    </button></li>;
                  })}
                  {!group.items.length && <li className="py-4 text-sm leading-6 text-[#101914]/60">Contact our team for details about the standards applicable to your project.</li>}
                </ul>
              </motion.div>
            </AnimatePresence>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-x-5 gap-y-3 border-t border-[#101914]/10 pt-4">
              <span className="inline-flex items-center gap-2 text-xs leading-5 text-[#101914]/60"><ShieldCheck size={18} className="shrink-0 text-[#8A1538]" aria-hidden="true" />Quality · Safety · Accountability</span>
              <Link href="/contact" className={`group inline-flex items-center gap-2 text-xs font-semibold text-[#8A1538] ${focusClass}`}>Discuss compliance requirements<ArrowUpRight size={15} className="shrink-0 motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5" aria-hidden="true" /></Link>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Non-modal portal: page remains scrollable and outside clicks reach the page. */}
      {mounted && createPortal(
        <AnimatePresence custom={returnRect}>
          {expanded && <motion.div key="certificate-backdrop" aria-hidden="true" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={zoomTransition} className="pointer-events-none fixed inset-0 z-[10000] bg-[#101914]/20" />}
          {expanded && (
            <motion.div key={`certificate-${expanded.name}`} ref={viewerRef} role="dialog" aria-modal={false} aria-label={`Certificate: ${expanded.name}`} initial={{ ...(reduce ? expanded.target : expanded.origin), opacity: 0.5 }} animate={{ ...expanded.target, opacity: 1 }} exit="return" variants={{ return: (rect: Rect | null) => ({ ...(reduce ? expanded.target : rect || expanded.origin), opacity: 0 }) }} transition={zoomTransition} className="fixed z-[10001] flex min-w-0 flex-col overflow-hidden rounded-md border border-[#101914]/15 bg-[#FAF8F4] text-[#101914] shadow-[0_20px_100px_rgba(16,25,20,0.25)]" style={{ willChange: "top,left,width,height,opacity" } as CSSProperties}>
              <header className="flex shrink-0 items-start justify-between gap-3 border-b border-[#101914]/10 p-3 sm:items-center sm:px-5 sm:py-4">
                <div className="min-w-0"><p className="text-[10px] font-semibold uppercase tracking-[0.13em] text-[#8A1538]">Document viewer</p><h3 className="mt-1 break-words text-sm font-medium leading-5 sm:text-base">{expanded.name}</h3></div>
                <button ref={closeRef} type="button" onClick={() => closeDocument(true)} aria-label="Close document" className={iconButton}><X size={21} strokeWidth={1.6} aria-hidden="true" /></button>
              </header>
              <div className="min-h-0 min-w-0 flex-1 bg-[#EDE8DF] p-3 sm:p-6"><DocumentImage document={expanded.document} name={expanded.name} failed={failedImages.has(expanded.document.image)} onError={markFailed} /></div>
              <footer className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-t border-[#101914]/10 px-3 py-2.5 sm:px-5 sm:py-3"><p className="text-xs leading-5 text-[#101914]/60">Scroll or click outside to return.</p>{expanded.document.originalUrl && <a href={expanded.document.originalUrl} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-1.5 text-xs font-semibold text-[#8A1538] ${focusClass}`}>Open original document <ArrowUpRight size={15} aria-hidden="true" /></a>}</footer>
            </motion.div>
          )}
        </AnimatePresence>, document.body)}
    </section>
  );
}

export default CertificationsSection;
