"use client";



import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import {
  Award,
  Check,
  ClipboardCheck,
  FileX,
  HeartPulse,
  House,
  ImageOff,
  KeyRound,
  ShieldCheck,
  Users,
  Vote,
  type LucideIcon,
} from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

export type Commitment = { tab: string; figure: string | number; photo: number };
export type WelfarePhoto = { src: string; caption: string; when: string };
export type FifaContent = {
  points: readonly string[];
  recognition: string;
  milestonesTitle: string;
  milestones: readonly string[];
};
type Props = {
  commitments: readonly Commitment[];
  photos: readonly WelfarePhoto[];
  fifa: FifaContent;
  featureIndex?: number;
};

/* One icon per milestone, in the order of the copy. */
const MILESTONE_ICONS: readonly LucideIcon[] = [Users, House, HeartPulse, ShieldCheck, FileX, ClipboardCheck, KeyRound, Vote];
const iconFor = (i: number): LucideIcon => MILESTONE_ICONS[i] ?? Check;

/* ───────── Photo that fills its parent, with a quiet fallback ───────── */

function Photo({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) {
    return (
      <div role="img" aria-label={alt} className="absolute inset-0 flex items-center justify-center bg-[#DAD8CF] text-[#101914]/35">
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
      className="absolute inset-0 h-full w-full object-cover"
    />
  );
}

/* ───────── Milestones: rows light up as you scroll ───────── */

function MilestoneRow({
  text,
  index,
  total,
  progress,
}: {
  text: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const Icon = iconFor(index);
  const t = useTransform(progress, [index / total, (index + 0.7) / total], [0, 1]);
  const opacity = useTransform(t, [0, 1], [0.3, 1]);
  const x = useTransform(t, [0, 1], [0, 10]);
  const bg = useTransform(t, [0, 1], ["rgba(255,255,255,0.08)", "#8A1538"]);
  const color = useTransform(t, [0, 1], ["rgba(255,255,255,0.5)", "#FFFFFF"]);

  return (
    <motion.li style={{ opacity, x }} className="flex items-center gap-4 py-3.5 sm:gap-6 sm:py-5">
      <motion.span
        aria-hidden
        style={{ backgroundColor: bg, color }}
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full sm:h-14 sm:w-14"
      >
        <Icon size={22} strokeWidth={1.5} />
      </motion.span>
      <p className="font-display text-lg font-medium leading-snug tracking-[-0.025em] sm:text-2xl lg:text-[1.7rem]">{text}</p>
    </motion.li>
  );
}

function ProgressRing({ progress, active }: { progress: MotionValue<number>; active: number }) {
  const r = 52;
  const c = 2 * Math.PI * r;
  const offset = useTransform(progress, [0, 1], [c, 0]);
  const Icon = iconFor(active);
  return (
    <div aria-hidden className="relative h-24 w-24 shrink-0 sm:h-32 sm:w-32">
      <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
        <circle cx="60" cy="60" r={r} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="6" />
        <motion.circle
          cx="60"
          cy="60"
          r={r}
          fill="none"
          stroke="#E5A9BC"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={c}
          style={{ strokeDashoffset: offset }}
        />
      </svg>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={active}
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.7 }}
          transition={{ duration: 0.25 }}
          className="absolute inset-0 flex items-center justify-center text-[#E5A9BC]"
        >
          <Icon size={30} strokeWidth={1.4} />
        </motion.span>
      </AnimatePresence>
    </div>
  );
}

function Milestones({ title, items }: { title: string; items: readonly string[] }) {
  const reduce = useReducedMotion();
  const listRef = useRef<HTMLUListElement>(null);
  const lit = useMotionValue(1); // reduced motion: everything already lit
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 65%", "end 55%"] });
  const progress = reduce ? lit : scrollYProgress;
  const n = items.length;

  const [active, setActive] = useState(0);
  useMotionValueEvent(progress, "change", (v) => {
    const i = Math.min(n - 1, Math.max(0, Math.floor(v * n)));
    setActive((old) => (old === i ? old : i));
  });

  // "Key milestones | from this period": first half white, second half pink
  const words = title.split(" ");
  const cut = Math.ceil(words.length / 2);

  return (
    <div className="mt-12 overflow-clip rounded-lg bg-[#101914] p-6 text-[#F5F2EC] sm:mt-16 sm:rounded-lg sm:p-10 lg:p-14">
      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="flex items-center gap-5 self-start lg:sticky lg:top-28 lg:block">
          <ProgressRing progress={progress} active={active} />
          <h3 className="font-display text-3xl font-medium leading-[1.05] tracking-[-0.045em] sm:text-4xl lg:mt-8 lg:text-5xl">
            {words.slice(0, cut).join(" ")}
            <span className="block text-[#E5A9BC]">{words.slice(cut).join(" ")}</span>
          </h3>
        </div>

        <ul ref={listRef}>
          {items.map((m, i) => (
            <MilestoneRow key={m} text={m} index={i} total={n} progress={progress} />
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ───────── Section ───────── */

export default function FifaDetail({ commitments, photos, fifa, featureIndex = 2 }: Props) {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();

  const item = commitments[active];
  if (!item) return null;
  const photo = photos[item.photo] ?? photos[0];
  const feature = photos[featureIndex] ?? photos[0];

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    setActive((i) => (i + (e.key === "ArrowRight" ? 1 : -1) + commitments.length) % commitments.length);
  };

  return (
    <section className="bg-white py-16 sm:py-20 lg:py-28">
      <div className="container-pigeon">
        {/* Four proof points: pick one */}
        <div
          role="tablist"
          aria-label="FIFA project commitments"
          onKeyDown={onKey}
          className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4"
        >
          {commitments.map((c, i) => {
            const on = i === active;
            return (
              <button
                key={c.tab}
                type="button"
                role="tab"
                id={`fifa-tab-${i}`}
                aria-selected={on}
                aria-controls="fifa-panel"
                tabIndex={on ? 0 : -1}
                onClick={() => setActive(i)}
                className={`relative flex min-h-[7.5rem] flex-col justify-between overflow-hidden rounded-[22px] p-4 text-left transition-all duration-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8A1538] sm:min-h-[9rem] sm:p-6 ${
                  on ? "bg-[#8A1538] text-white" : "bg-[#F5F2EC] text-[#101914] hover:-translate-y-0.5 hover:bg-[#EDE7DB]"
                }`}
              >
                <span className="block break-words font-display text-2xl font-medium leading-none tracking-[-0.05em] sm:text-4xl">{c.figure}</span>
                <span className={`mt-4 block text-xs font-medium leading-5 sm:text-sm ${on ? "text-white/85" : "text-[#101914]/60"}`}>{c.tab}</span>
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          id="fifa-panel"
          aria-labelledby={`fifa-tab-${active}`}
          className="mt-8 grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14"
        >
          <figure>
            <div className="relative aspect-[3/2] overflow-hidden rounded-[24px] bg-[#EDE7DB]">
              <AnimatePresence initial={false}>
                <motion.div
                  key={photo.src}
                  className="absolute inset-0"
                  initial={reduce ? false : { opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reduce ? 0 : 0.7, ease: EASE }}
                >
                  <Photo src={photo.src} alt={photo.caption} />
                </motion.div>
              </AnimatePresence>
            </div>
            <figcaption className="mt-3 px-1 text-xs leading-5 text-[#101914]/55">
              <b className="font-semibold text-[#8A1538]">{photo.when}</b> · {photo.caption}
            </figcaption>
          </figure>

          <motion.p
            key={active}
            aria-live="polite"
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduce ? 0 : 0.5, ease: EASE }}
            className="font-display text-xl font-medium leading-snug tracking-[-0.025em] sm:text-2xl lg:text-[1.75rem] lg:leading-[1.3]"
          >
            {fifa.points[active]}
          </motion.p>
        </div>

        {/* Recognition */}
        <div className="relative isolate mt-14 flex min-h-[22rem] items-end overflow-hidden rounded-[28px] text-white sm:mt-20 lg:min-h-[28rem]">
          <div className="absolute inset-0 -z-20">
            <Photo src={feature.src} alt={feature.caption} />
          </div>
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-[#07100C]/95 via-[#07100C]/55 to-[#07100C]/10" />
          <div className="flex w-full flex-col gap-5 p-6 sm:p-10 lg:flex-row lg:items-end lg:gap-8 lg:p-12">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#8A1538]">
              <Award size={26} strokeWidth={1.5} aria-hidden />
            </span>
            <p className="max-w-3xl text-lg font-medium leading-relaxed sm:text-2xl">{fifa.recognition}</p>
          </div>
        </div>

        <Milestones title={fifa.milestonesTitle} items={fifa.milestones} />
      </div>
    </section>
  );
}