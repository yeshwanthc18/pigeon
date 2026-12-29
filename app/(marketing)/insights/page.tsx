
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useScroll, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Clock3,
  Search,
  X,
  ChevronDown,
  BookOpen,
} from "lucide-react";
import { PageHeader, Reveal } from "@/components/site/animated";

type Insight = {
  number: string;
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  excerpt: string;
};

const insights: Insight[] = [
  {
    number: "01",
    slug: "the-future-of-infrastructure-development",
    title: "The Future of Infrastructure Development",
    category: "Industry Perspectives",
    date: "12 November 2026",
    readTime: "5 min read",
    image: "/image/634.jpeg",
    excerpt:
      "Exploring how innovation, collaboration, and long-term planning are shaping the next generation of infrastructure projects.",
  },
  {
    number: "02",
    slug: "building-safer-construction-environments",
    title: "Building Safer Construction Environments",
    category: "Health & Safety",
    date: "05 November 2026",
    readTime: "4 min read",
    image: "/image/1688.jpeg",
    excerpt:
      "Why a proactive safety culture remains essential to successful project delivery and sustainable operations.",
  },
  {
    number: "03",
    slug: "people-behind-successful-projects",
    title: "The People Behind Successful Projects",
    category: "People & Culture",
    date: "28 October 2026",
    readTime: "6 min read",
    image: "/image/205436.jpeg",
    excerpt:
      "Understanding the importance of skilled teams, leadership, and coordination in complex construction environments.",
  },
  {
    number: "04",
    slug: "sustainability-in-modern-construction",
    title: "Sustainability in Modern Construction",
    category: "Sustainability",
    date: "16 October 2026",
    readTime: "5 min read",
    image: "/images/insights/sustainability.jpg",
    excerpt:
      "How thoughtful planning, responsible resource use, and innovation can support more sustainable development.",
  },
  {
    number: "05",
    slug: "delivering-complex-infrastructure-projects",
    title: "Delivering Complex Infrastructure Projects",
    category: "Project Excellence",
    date: "08 October 2026",
    readTime: "7 min read",
    image: "/images/insights/projects.jpg",
    excerpt:
      "A closer look at the planning, communication, and technical expertise required for demanding infrastructure work.",
  },
];

const categories = [
  "All Insights",
  "Industry Perspectives",
  "Health & Safety",
  "People & Culture",
  "Sustainability",
  "Project Excellence",
];

function InsightCard({
  insight,
  index,
  reduceMotion,
}: {
  insight: Insight;
  index: number;
  reduceMotion: boolean | null;
}) {
  return (
    <motion.article
      layout={!reduceMotion}
      initial={reduceMotion ? false : { opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduceMotion ? undefined : { opacity: 0, y: 15 }}
      transition={{
        duration: reduceMotion ? 0 : 0.45,
        delay: reduceMotion ? 0 : Math.min(index * 0.06, 0.3),
      }}
      className="group min-w-0"
    >
      <Link
        href={`/insights/${insight.slug}`}
        aria-label={`Read ${insight.title}`}
        className="relative block overflow-hidden bg-[#101914]"
      >
        <div className="relative aspect-[5/4] overflow-hidden">
          <img
            src={insight.image}
            alt={insight.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#101914]/65 via-transparent to-transparent" />

          {/* <span className="absolute left-5 top-5 border border-white/30 bg-[#101914]/35 px-3 py-2 font-mono text-[10px] tracking-wider text-white backdrop-blur-md">
            INSIGHT {insight.number}
          </span> */}

          <span className="absolute bottom-5 right-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#F5F2EC] text-[#101914] transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#8A1538] group-hover:text-white">
            <ArrowUpRight size={20} />
          </span>

          <span className="absolute bottom-6 left-5 text-[10px] font-semibold uppercase tracking-[0.15em] text-white/80">
            {insight.category}
          </span>
        </div>
      </Link>

      <div className="pt-7">
        <div className="mb-4 flex items-center gap-3">
          <span className="h-px w-7 bg-[#8A1538]" />
          <span className="text-[10px] font-semibold uppercase tracking-[0.17em] text-[#8A1538]">
            {insight.category}
          </span>
        </div>

        <h3 className="max-w-xl text-2xl font-medium leading-[1.15] tracking-[-0.04em] sm:text-3xl lg:text-4xl">
          <Link
            href={`/insights/${insight.slug}`}
            className="transition-colors duration-300 hover:text-[#8A1538]"
          >
            {insight.title}
          </Link>
        </h3>

        <p className="mt-5 max-w-lg text-sm leading-7 text-[#101914]/60 sm:text-base sm:leading-8">
          {insight.excerpt}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-5 border-t border-[#101914]/15 pt-5 text-xs text-[#101914]/50">
          <span className="flex items-center gap-2">
            <CalendarDays size={15} className="text-[#8A1538]" />
            {insight.date}
          </span>

          <span className="flex items-center gap-2">
            <Clock3 size={15} className="text-[#8A1538]" />
            {insight.readTime}
          </span>
        </div>

        <Link
          href={`/insights/${insight.slug}`}
          className="mt-7 inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors hover:text-[#8A1538]"
        >
          Read article
          <ArrowRight
            size={16}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </Link>
      </div>
    </motion.article>
  );
}

export default function InsightsPage() {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  const [activeCategory, setActiveCategory] = useState("All Insights");
  const [searchQuery, setSearchQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(4);

  const featuredInsight = insights[0];

  const filteredInsights = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return insights.filter((insight) => {
      const matchesCategory =
        activeCategory === "All Insights" ||
        insight.category === activeCategory;

      const matchesSearch =
        !query ||
        [insight.title, insight.category, insight.excerpt]
          .join(" ")
          .toLowerCase()
          .includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const visibleInsights = filteredInsights.slice(0, visibleCount);
  const hasMore = visibleCount < filteredInsights.length;

  const changeCategory = (category: string) => {
    setActiveCategory(category);
    setVisibleCount(4);
  };

  return (
    <main className="overflow-x-clip bg-[#F5F2EC] text-[#101914]">
      {/* SCROLL PROGRESS */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 right-0 top-0 z-[100] h-[3px] origin-left bg-[#8A1538]"
        style={{ scaleX: scrollYProgress }}
      />

      {/* HERO */}
      <PageHeader
        title="Our Insights"
        subtitle="Ideas, perspectives, and knowledge from the industries, projects, and people shaping our work."
        breadcrumb="Insights"
        bgImage="/images/construction.png"
      />

      {/* INTRO */}
      <section className="px-5 py-16 sm:px-8 sm:py-20 md:px-12 md:py-28">
        <div className="container-pigeon">
          <Reveal>
            <div className="grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-end">
              <div>
                <div className="mb-5 flex items-center gap-3">
                  <span className="h-px w-8 bg-[#8A1538]" />
                  <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8A1538]">
                    Knowledge & Perspectives
                  </span>
                </div>

                <h2 className="max-w-3xl text-4xl font-medium leading-[1.04] tracking-[-0.05em] sm:text-5xl md:text-6xl">
                  Ideas that inspire.
                  <span className="block text-[#101914]/40">
                    Perspectives that matter.
                  </span>
                </h2>
              </div>

              <p className="max-w-md text-sm leading-7 text-[#101914]/60 sm:text-base sm:leading-8 md:justify-self-end">
                Discover perspectives on construction, infrastructure,
                innovation, and the people driving progress. Explore
                the knowledge and experiences behind our work.
              </p>
            </div>

          
          </Reveal>
        </div>
      </section>

      {/* FEATURED STORY */}
      <section className="px-5 pb-20 sm:px-8 md:px-12 md:pb-28">
        <div className="container-pigeon">
          <Reveal>
            <article className="grid items-center gap-9 md:grid-cols-2 md:gap-12 lg:gap-20">
              <Link
                href={`/insights/${featuredInsight.slug}`}
                className="group relative block overflow-hidden bg-[#101914]"
                aria-label={`Read ${featuredInsight.title}`}
              >
                <div className="relative aspect-[5/4] overflow-hidden">
                  <img
                    src={featuredInsight.image}
                    alt={featuredInsight.title}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#101914]/60 via-transparent to-transparent" />

                  <span className="absolute left-5 top-5 border border-white/40 bg-[#101914]/35 px-4 py-2 font-mono text-[10px] tracking-wider text-white backdrop-blur-md">
                    EDITOR'S PICK — 01
                  </span>

                  <span className="absolute bottom-5 right-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#F5F2EC] text-[#101914] transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#8A1538] group-hover:text-white">
                    <ArrowUpRight size={23} />
                  </span>
                </div>
              </Link>

              <div className="py-2">
                <div className="mb-5 flex items-center gap-3">
                  <span className="h-px w-7 bg-[#8A1538]" />
                  <span className="text-[10px] font-semibold uppercase tracking-[0.17em] text-[#8A1538]">
                    {featuredInsight.category}
                  </span>
                </div>

                <p className="mb-3 font-mono text-xs text-[#101914]/35">
                  FEATURED / 001
                </p>

                <h3 className="max-w-xl text-3xl font-medium leading-[1.1] tracking-[-0.045em] sm:text-4xl lg:text-5xl">
                  {featuredInsight.title}
                </h3>

                <p className="mt-6 max-w-lg text-sm leading-7 text-[#101914]/60 sm:text-base sm:leading-8">
                  {featuredInsight.excerpt}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-5 border-t border-[#101914]/15 pt-5 text-xs text-[#101914]/50">
                  <span className="flex items-center gap-2">
                    <CalendarDays size={15} className="text-[#8A1538]" />
                    {featuredInsight.date}
                  </span>
                  <span className="flex items-center gap-2">
                    <Clock3 size={15} className="text-[#8A1538]" />
                    {featuredInsight.readTime}
                  </span>
                </div>

                <Link
                  href={`/insights/${featuredInsight.slug}`}
                  className="group mt-8 inline-flex items-center gap-4 border-b border-[#8A1538]/40 pb-3 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors hover:text-[#8A1538]"
                >
                  Explore this story
                  <ArrowRight
                    size={17}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      {/* INSIGHTS EXPLORER */}
      <section
        id="explore-insights"
        className="px-5 pb-20 sm:px-8 md:px-12 md:pb-28"
      >
        <div className="container-pigeon">
          <Reveal>
            <div className="mb-10 flex flex-col justify-between gap-6 border-t border-[#101914]/15 pt-8 md:mb-12 md:flex-row md:items-end">
              <div>
                <div className="mb-5 flex items-center gap-3">
                  <span className="h-px w-8 bg-[#8A1538]" />
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8A1538]">
                    The Journal
                  </span>
                </div>

                <h2 className="text-4xl font-medium tracking-[-0.05em] sm:text-5xl md:text-6xl">
                  Explore our{" "}
                  <span className="text-[#101914]/40">thinking.</span>
                </h2>
              </div>

              <p className="max-w-sm text-sm leading-7 text-[#101914]/55">
                Discover articles, perspectives, and ideas across
                the industries and disciplines we serve.
              </p>
            </div>
          </Reveal>

          {/* SEARCH */}
          <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full lg:max-w-sm">
              <Search
                size={19}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#101914]/45"
              />

              <input
                type="search"
                value={searchQuery}
                onChange={(event) => {
                  setSearchQuery(event.target.value);
                  setVisibleCount(4);
                }}
                placeholder="Search insights..."
                aria-label="Search insights"
                className="h-13 w-full rounded-none border border-[#101914]/15 bg-transparent py-4 pl-12 pr-12 text-sm text-[#101914] outline-none transition-colors placeholder:text-[#101914]/40 focus:border-[#8A1538]"
              />

              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setVisibleCount(4);
                  }}
                  aria-label="Clear search"
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#101914]/50 hover:text-[#8A1538]"
                >
                  <X size={17} />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2 text-xs text-[#101914]/45">
              <BookOpen size={16} />
              <span>
                {filteredInsights.length}{" "}
                {filteredInsights.length === 1 ? "article" : "articles"} found
              </span>
            </div>
          </div>

          {/* CATEGORY FILTERS */}
          <div className="mb-12 flex gap-2 overflow-x-auto border-b border-[#101914]/15 pb-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {categories.map((category) => {
              const active = activeCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => changeCategory(category)}
                  aria-pressed={active}
                  className={`shrink-0 border px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.12em] transition-all duration-300 ${
                    active
                      ? "border-[#8A1538] bg-[#8A1538] text-white"
                      : "border-[#101914]/15 text-[#101914]/65 hover:border-[#8A1538] hover:text-[#8A1538]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* ARTICLE GRID */}
          {filteredInsights.length > 0 ? (
            <>
              <motion.div
                layout={!reduceMotion}
                className="grid gap-x-8 gap-y-16 md:grid-cols-2 lg:gap-x-12 lg:gap-y-20"
              >
                <AnimatePresence mode="popLayout">
                  {visibleInsights.map((insight, index) => (
                    <InsightCard
                      key={insight.slug}
                      insight={insight}
                      index={index}
                      reduceMotion={reduceMotion}
                    />
                  ))}
                </AnimatePresence>
              </motion.div>

              {hasMore && (
                <div className="mt-16 flex justify-center">
                  <button
                    type="button"
                    onClick={() =>
                      setVisibleCount((count) => count + 4)
                    }
                    className="group inline-flex min-h-12 items-center gap-4 border border-[#101914]/20 px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.14em] transition-all duration-300 hover:border-[#8A1538] hover:bg-[#8A1538] hover:text-white"
                  >
                    Load more insights
                    <ChevronDown
                      size={17}
                      className="transition-transform group-hover:translate-y-1"
                    />
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="flex flex-col items-center border-y border-[#101914]/15 px-5 py-20 text-center">
              <Search size={32} strokeWidth={1.3} className="text-[#8A1538]" />

              <h3 className="mt-6 text-2xl font-medium tracking-tight">
                No insights found.
              </h3>

              <p className="mt-3 max-w-sm text-sm leading-7 text-[#101914]/55">
                Try a different search term or explore another category.
              </p>

              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("All Insights");
                  setVisibleCount(4);
                }}
                className="mt-7 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-wider text-[#8A1538]"
              >
                Clear all filters
                <ArrowRight size={16} />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* PERSPECTIVE SECTION */}
      <section className="relative overflow-hidden bg-[#101914] px-5 py-20 text-[#F5F2EC] sm:px-8 md:px-12 md:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(245,242,236,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(245,242,236,.5) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />

        <div className="container-pigeon relative z-10">
          <Reveal>
            <div className="grid gap-10 md:grid-cols-[1fr_0.8fr] md:items-end">
              <div>
                <div className="mb-5 flex items-center gap-3">
                  <span className="h-px w-8 bg-[#D89BAE]" />
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D89BAE]">
                    Beyond The Headlines
                  </span>
                </div>

                <h2 className="max-w-2xl text-4xl font-medium leading-[1.05] tracking-[-0.05em] sm:text-5xl md:text-6xl">
                  Knowledge creates progress. Experience builds confidence.
                </h2>
              </div>

              <div>
                <p className="text-sm leading-7 text-white/55 sm:text-base sm:leading-8">
                  Every project presents opportunities to learn,
                  improve, and innovate. By sharing perspectives
                  and experience, we contribute to stronger teams,
                  smarter solutions, and better outcomes.
                </p>

                <Link
                  href="/projects"
                  className="group mt-7 inline-flex items-center gap-4 border-b border-[#D89BAE]/50 pb-3 text-xs font-semibold uppercase tracking-[0.13em] text-white transition-colors hover:text-[#D89BAE]"
                >
                  Explore our projects
                  <ArrowUpRight
                    size={17}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 py-16 sm:px-8 md:px-12 md:py-24">
        <div className="container-pigeon">
          <Reveal>
            <div className="flex flex-col justify-between gap-8 border-b border-[#101914]/15 pb-8 md:flex-row md:items-end">
              <div>
                <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8A1538]">
                  Connect With Us
                </p>

                <h2 className="max-w-2xl text-3xl font-medium leading-tight tracking-[-0.045em] sm:text-4xl md:text-5xl">
                  Have an idea worth discussing?
                </h2>
              </div>

              <Link
                href="/contact"
                className="group inline-flex min-h-12 shrink-0 items-center justify-center gap-4 bg-[#8A1538] px-6 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#101914]"
              >
                Contact our team
                <ArrowRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
