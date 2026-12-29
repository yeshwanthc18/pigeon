import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowRight, CalendarDays } from "lucide-react";

type NewsItem = {
  id: string;
  title: string;
  category: string;
  date: string;
  excerpt: string;
  image: string;
  slug: string;
};

const newsItems: NewsItem[] = [
  {
    id: "01",
    title: "Supporting Qatar's Next Generation of Infrastructure",
    category: "Company News",
    date: "2026-10-28",
    excerpt:
      "A look at how integrated construction and workforce solutions support the delivery of major infrastructure developments across Qatar.",
    image: "/image/634.jpeg",
    slug: "supporting-qatars-infrastructure",
  },
  {
    id: "02",
    title: "Building Stronger Teams Through Skilled Workforce Solutions",
    category: "People & Workforce",
    date: "2026-10-18",
    excerpt:
      "Discover the importance of skilled people, reliable deployment and workforce coordination in delivering successful projects.",
    image: "/image/205436.jpeg",
    slug: "skilled-workforce-solutions",
  },
  {
    id: "03",
    title: "Raising Standards in Facilities Management and Site Services",
    category: "Industry Insights",
    date: "2026-10-05",
    excerpt:
      "Why dependable facilities management, operational support and service quality matter across modern workplaces.",
    image: "/image/1688.jpeg",
    slug: "facilities-management-standards",
  },
];

const latestNews = [...newsItems]
  .sort(
    (a, b) =>
      new Date(b.date).getTime() - new Date(a.date).getTime()
  )
  .slice(0, 3);

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(`${date}T00:00:00`));
}

export default function LatestNews() {
  return (
    <section className="relative overflow-hidden bg-[#F5F2EC] py-20 md:py-28">
      <div className="container-pigeon">
        {/* Heading */}
        <div className="mb-2 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-8 bg-[#8A1538]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#8A1538]">
                News & Media
              </span>
            </div>

            <h2 className="font-display text-4xl font-medium leading-[1.05] tracking-[-0.04em] text-[#142019] md:text-6xl">
              Latest
            {" "}
              <span className="text-[#8A1538]">from Pigeon.</span>
            </h2>

            <p className="mt-5 max-w-lg text-sm leading-7 text-[#142019]/60">
              Company updates, industry perspectives and stories from
              across our projects and people.
            </p>
          </div>

          <Link
            href="/news"
            className="group inline-flex w-fit items-center gap-4 border-b border-[#8A1538]/40 pb-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8A1538] transition-colors hover:border-[#8A1538]"
          >
            View all news
            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </Link>
        </div>

        {/* News cards */}
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {latestNews.map((news, index) => (
            <article key={news.id} className="group min-w-0">
              <Link
                href={`/news/${news.slug}`}
                className="block"
              >
                {/* Image */}
                <div className="relative aspect-[5/4] overflow-hidden bg-[#142019]/10">
                  <Image
                    src={news.image}
                    alt={news.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#07100C]/35 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100" />

                  <span className="absolute left-5 top-5 bg-[#F5F2EC] px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.14em] text-[#8A1538]">
                    {news.category}
                  </span>

                  <span className="absolute bottom-5 right-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/60 text-white transition-all duration-300 group-hover:border-[#8A1538] group-hover:bg-[#8A1538]">
                    <ArrowUpRight size={17} />
                  </span>
                </div>

                {/* Content */}
                <div className="pt-6">
                  <div className="mb-4 flex items-center gap-2 text-[10px] uppercase tracking-[0.12em] text-[#142019]/45">
                    <CalendarDays size={13} />
                    {formatDate(news.date)}
                    <span className="mx-1 h-1 w-1 rounded-full bg-[#8A1538]" />
                    <span>Article {index + 1}</span>
                  </div>

                  <h3 className="max-w-md font-display text-2xl font-medium leading-snug tracking-tight text-[#142019] transition-colors duration-300 group-hover:text-[#8A1538]">
                    {news.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-[#142019]/60">
                    {news.excerpt}
                  </p>

                  <span className="mt-6 inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#8A1538]">
                    Read story
                    <ArrowRight
                      size={15}
                      className="transition-transform duration-300 group-hover:translate-x-1.5"
                    />
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>

        {/* Bottom strip */}
        <div className="mt-16 flex flex-col justify-between gap-5 border-t border-[#142019]/15 pt-7 sm:flex-row sm:items-center">
          <p className="max-w-md text-xs leading-6 text-[#142019]/50">
            Stay connected with our latest developments, insights and
            company announcements.
          </p>

          <Link
            href="/news"
            className="group inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#8A1538]"
          >
            Explore news & media
            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}