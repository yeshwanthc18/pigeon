
"use client";

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  Mail,
  Phone,
  Search,
  X,
  Users,
} from "lucide-react";
import { Reveal } from "@/components/site/animated";

export type TeamMember = {
  id: string;
  name: string;
  role: string;
  phone?: string;
  email?: string;
  image?: string;
  imageAlt?: string;
};

export const managementTeam: readonly TeamMember[] = [
  {
    id: "rk-sharma",
    name: "Mr. Rajendra Kumar Sharma",
    role: "Founder & CEO",
    phone: "+974 5586 4499",
    email: "sharma@pigeonengg.com",
    image: "/images/rk-sharma.jpeg",
    imageAlt: "R K Sharma, Founder and CEO of Pigeon Engineering",
  },
  {
    id: "shazia-mizan",
    name: "Mrs. Shazia Mizan",
    role: "General Manager",
    phone: "+974 7478 9295",
    email: "shazia@pigeonengg.com",
  },
  {
    id: "harendra-thagunna",
    name: "Mr. Harendra Thagunna",
    role: "Finance Manager",
    phone: "+974 6691 3499",
    email: "finance@pigeonengg.com",
  },
  {
    id: "puran-paudel",
    name: "Mr. Puran Paudel",
    role: "Human Resource Manager",
    phone: "+974 6628 1891",
    email: "puran@pigeonengg.com",
  },
  {
    id: "raj-bhattarai",
    name: "Mr. Raj Bhattarai",
    role: "Business Development Manager",
    phone: "+974 7478 9294",
    email: "admin@pigeonengg.com",
  },
  {
    id: "yubaraj-sharma",
    name: "Mr. Yubaraj Sharma",
    role: "Marketing Manager",
    phone: "+974 5506 9986",
    email: "yubaraj@pigeonengg.com",
  },
  {
    id: "binod-gautam",
    name: "Mr. Binod Gautam",
    role: "Operations Supervisor",
    phone: "+974 6614 7132",
    email: "binod@pigeonengg.com",
  },
  {
    id: "khiroj-gautam",
    name: "Mr. Khiroj Gautam",
    role: "Human Resource",
    phone: "+974 5082 4157",
    email: "hrd2@pigeonengg.com",
  },
  {
    id: "sanatan-kafle",
    name: "Mr. Sanatan Kafle",
    role: "Sr. Admin & Finance Officer",
    phone: "+974 7478 7514",
    email: "sanatan@pigeonengg.com",
  },
  {
    id: "sunil-yadav",
    name: "Mr. Sunil Yadav",
    role: "Chief Accountant",
    phone: "+974 3033 7391",
    email: "accounts@pigeonengg.com",
  },
  {
    id: "carissa-estonilo",
    name: "Ms. Carissa Estonilo",
    role: "Billing Officer",
    phone: "+974 7049 4579",
    email: "billings@pigeonengg.com",
  },
  {
    id: "sagar-ranabhat",
    name: "Mr. Sagar Ranabhat",
    role: "Operations Department",
    phone: "+974 3119 1709",
    email: "accreditation@pigeonengg.com",
  },
  {
    id: "sagar-thapa",
    name: "Mr. Sagar Thapa",
    role: "Human Resource And Admin",
    phone: "+974 6674 2586",
    email: "sagar@pigeonengg.com",
  },
  {
    id: "shek-alavudeen",
    name: "Mr. Shek Alavudeen",
    role: "Business Development Officer",
    phone: "+974 7129270",
    email: "s.alavudeen@pigeonengg.com",
  },
  {
    id: "hyacinth-besana-distajo",
    name: "Mrs. Hyacinth Besana Distajo",
    role: "Hr Assistant And Front Desk Officer",
    phone: "+974 7129 0270",
    email: "info@pigeonengg.com",
  },
  {
    id: "ameerul-islam",
    name: "Mr. Ameerul Islam",
    role: "Talent Acquisition Officer",
    phone: "+974 5531 1781",
    email: "hrd3@pigeonengg.com",
  },
  {
    id: "hema-baby",
    name: "Mrs. Hema Baby",
    role: "Talent Acquisition Officer",
    phone: "+974 5109 8240",
    email: "hrd@pigeonengg.com",
  },
  {
    id: "pooja-yadav",
    name: "Mrs. Pooja Yadav",
    role: "Talent Acquisition Officer",
    phone: "+974 7048 3187",
    email: "hrd4@pigeonengg.com",
  },
  {
    id: "fahidha-kadher",
    name: "Mrs. Fahidha Kadher",
    role: "Talent Acquisition Officer",
    phone: "+974 7048 3187",
    email: "hrd1@pigeonengg.com",
  },
  {
    id: "imtiyaz-shaik",
    name: "Mr. Imtiyaz Shaik",
    role: "Senior (P R O)",
    phone: "+974 4411 9532",
    email: "imtiyazmadhar@gmail.com",
  },
  {
    id: "syed-mohammed-ali",
    name: "Mr. Syed Mohammed Ali",
    role: "P R O",
    phone: "+974 7031 5697",
    email: "pro3pigeon@gmail.com",
  },
  {
    id: "bishnu-prasad-bhandari",
    name: "Mr. Bishnu Prasad Bhandari",
    role: "Camp Boss",
    phone: "+974 3048 4134",
    email: "pigeonlabourcity@gmail.com",
  },
  {
    id: "abinash-bista",
    name: "Mr. Abinash Bista",
    role: "Camp Boss",
    phone: "+974 5091 7388",
    email: "pigeonenggcamp19@gmail.com",
  },
];

const LEADERSHIP_IDS = [
  "rk-sharma",
  "shazia-mizan",
  "harendra-thagunna",
  "puran-paudel",
  "raj-bhattarai",
  "yubaraj-sharma",
];

const focusClass =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8A1538]";

function telephone(value: string) {
  const digits = value.replace(/\D/g, "");

  return /^974\d{8}$/.test(digits)
    ? `tel:+${digits}`
    : undefined;
}

function initials(name: string) {
  return name
    .replace(/^(Mr|Mrs|Ms)\.?\s+/i, "")
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}

function Portrait({
  member,
  size = "normal",
}: {
  member: TeamMember;
  size?: "normal" | "large";
}) {
  const [failed, setFailed] = useState(false);
  const src = member.image?.trim();
  const large = size === "large";

  return (
    <div
      className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-full ${
        large
          ? "h-20 w-20 sm:h-24 sm:w-24"
          : "h-14 w-14"
      } ${
        src && !failed
          ? "bg-[#E9E4DC]"
          : "bg-[#8A1538]/[0.08]"
      }`}
    >
      {src && !failed ? (
        <Image
          src={src}
          alt={member.imageAlt || member.name}
          fill
          sizes={large ? "96px" : "56px"}
          className="object-cover"
          onError={() => setFailed(true)}
        />
      ) : (
        <span
          aria-hidden="true"
          className={`font-display font-medium tracking-tight text-[#8A1538] ${
            large ? "text-2xl" : "text-lg"
          }`}
        >
          {initials(member.name)}
        </span>
      )}
    </div>
  );
}

function ContactDetails({
  member,
  light = false,
}: {
  member: TeamMember;
  light?: boolean;
}) {
  const tel = member.phone
    ? telephone(member.phone)
    : undefined;

  const textColor = light
    ? "text-white/70 hover:text-white"
    : "text-[#101914]/60 hover:text-[#8A1538]";

  return (
    <div
      className={`mt-5 grid gap-2.5 border-t pt-4 ${
        light ? "border-white/15" : "border-[#101914]/10"
      }`}
    >
      {member.phone && (
        <div className="flex min-w-0 items-start gap-2.5">
          <Phone
            size={14}
            aria-hidden="true"
            className={`mt-0.5 shrink-0 ${
              light ? "text-white/70" : "text-[#8A1538]"
            }`}
          />

          {tel ? (
            <a
              href={tel}
              className={`min-w-0 break-all text-xs leading-5 transition-colors ${textColor} ${focusClass}`}
            >
              {member.phone}
            </a>
          ) : (
            <span
              className={`min-w-0 break-all text-xs leading-5 ${
                light ? "text-white/70" : "text-[#101914]/60"
              }`}
            >
              {member.phone}
            </span>
          )}
        </div>
      )}

      {member.email && (
        <div className="flex min-w-0 items-start gap-2.5">
          <Mail
            size={14}
            aria-hidden="true"
            className={`mt-0.5 shrink-0 ${
              light ? "text-white/70" : "text-[#8A1538]"
            }`}
          />

          <a
            href={`mailto:${member.email}`}
            className={`min-w-0 break-all text-xs leading-5 transition-colors ${textColor} ${focusClass}`}
          >
            {member.email}
          </a>
        </div>
      )}
    </div>
  );
}

function LeadershipCard({
  member,
}: {
  member: TeamMember;
}) {
  return (
    <article className="group flex h-full flex-col border border-[#101914]/10 bg-[#FAF8F4] p-5 transition-all duration-300 hover:border-[#8A1538]/30 hover:bg-white hover:shadow-[0_16px_40px_-30px_rgba(16,25,20,0.35)] sm:p-6">
      <div className="flex items-center gap-3.5">
        <Portrait member={member} />

        <div className="min-w-0">
          <h4 className="font-display text-base font-medium leading-snug tracking-[-0.025em] text-[#101914] sm:text-lg">
            {member.name}
          </h4>

          <p className="mt-1.5 text-xs font-medium leading-5 text-[#8A1538]">
            {member.role}
          </p>
        </div>
      </div>

      <ContactDetails member={member} />
    </article>
  );
}

function EmployeeCard({
  member,
}: {
  member: TeamMember;
}) {
  return (
    <article className="flex h-full min-w-0 flex-col border border-[#101914]/10 bg-[#FAF8F4] p-5 transition-colors duration-300 hover:border-[#8A1538]/30 hover:bg-white sm:p-6">
      <div className="flex items-start gap-3.5">
        <Portrait member={member} />

        <div className="min-w-0 flex-1 pt-1">
          <h4 className="font-display text-base font-medium leading-snug tracking-[-0.025em] text-[#101914]">
            {member.name}
          </h4>

          <p className="mt-1.5 text-xs font-medium leading-5 text-[#8A1538]">
            {member.role}
          </p>
        </div>
      </div>

      <div className="mt-auto">
        <ContactDetails member={member} />
      </div>
    </article>
  );
}

export default function ManagementTeam({
  members = managementTeam,
}: {
  members?: readonly TeamMember[];
} = {}) {
  const titleId = useId();
  const searchId = useId();

  const carouselRef = useRef<HTMLDivElement>(null);

  const [query, setQuery] = useState("");
  const [canGoPrev, setCanGoPrev] = useState(false);
  const [canGoNext, setCanGoNext] = useState(false);

  const valid = members.filter(
    (member) => member.id.trim() && member.name.trim()
  );

  const leadership = valid.filter((member) =>
    LEADERSHIP_IDS.includes(member.id)
  );

  const employees = valid.filter(
    (member) => !LEADERSHIP_IDS.includes(member.id)
  );

  const founder = leadership.find(
    (member) => member.id === "rk-sharma"
  );

  const otherLeaders = leadership.filter(
    (member) => member.id !== "rk-sharma"
  );

  const normalized = query.trim().toLowerCase();

  const visibleEmployees = employees.filter((member) => {
    if (!normalized) return true;

    return [
      member.name,
      member.role,
      member.email,
      member.phone,
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase()
      .includes(normalized);
  });

  const updateCarouselState = useCallback(() => {
    const element = carouselRef.current;
    if (!element) return;

    const maxScroll =
      element.scrollWidth - element.clientWidth;

    setCanGoPrev(element.scrollLeft > 4);
    setCanGoNext(element.scrollLeft < maxScroll - 4);
  }, []);

  useEffect(() => {
    const element = carouselRef.current;
    if (!element) return;

    updateCarouselState();

    element.addEventListener("scroll", updateCarouselState, {
      passive: true,
    });

    const observer =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(updateCarouselState)
        : null;

    observer?.observe(element);

    window.addEventListener("resize", updateCarouselState);

    return () => {
      element.removeEventListener(
        "scroll",
        updateCarouselState
      );
      observer?.disconnect();
      window.removeEventListener(
        "resize",
        updateCarouselState
      );
    };
  }, [updateCarouselState, visibleEmployees.length]);

  const scrollCarousel = (direction: "prev" | "next") => {
    const element = carouselRef.current;
    if (!element) return;

    const card = element.querySelector<HTMLElement>(
      "[data-employee-card]"
    );

    const gap = 16;
    const cardWidth = card?.getBoundingClientRect().width ?? 300;

    element.scrollBy({
      left:
        direction === "next"
          ? cardWidth + gap
          : -(cardWidth + gap),
      behavior: "smooth",
    });
  };

  if (!valid.length) return null;

  return (
    <section
      id="management-team"
      aria-labelledby={titleId}
      className="relative overflow-hidden bg-[#F5F2EC] py-16 text-[#101914] sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_35%_at_50%_10%,#FFFFFF_0%,transparent_75%)]"
      />

      <div className="container-pigeon relative mx-auto px-5 sm:px-8">

        {/* Section introduction */}
        <Reveal>
          <header className="mb-12 max-w-3xl sm:mb-16">
            <p className="mb-4 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.23em] text-[#8A1538]">
              <span className="h-px w-8 bg-[#8A1538]" />
              Our people
            </p>

            <h2
              id={titleId}
              className="font-display text-[clamp(2.4rem,5vw,4.5rem)] font-medium leading-[1.02] tracking-[-0.055em]"
            >
              The people behind{" "}
              <span className="text-[#8A1538]">
                our progress.
              </span>
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-[#101914]/65 sm:text-base">
              Meet the leadership and dedicated professionals
              working together at Pigeon Engineering.
            </p>
          </header>
        </Reveal>

        {/* Leadership */}
        <section aria-labelledby="leadership-heading">
          <Reveal>
            <div className="mb-7 flex flex-wrap items-end justify-between gap-4 border-b border-[#101914]/15 pb-5">
              <div>
                <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8A1538]">
                  Leadership
                </p>

                <h3
                  id="leadership-heading"
                  className="font-display text-2xl font-medium tracking-[-0.04em] sm:text-3xl"
                >
                  Management team
                </h3>
              </div>

              <span className="text-xs tabular-nums text-[#101914]/50">
                {leadership.length} members
              </span>
            </div>
          </Reveal>

          {/* Founder profile */}
          {founder && (
            <Reveal>
              <article className="relative mb-5 overflow-hidden bg-[#8A1538] text-white">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-24 -top-32 h-96 w-96 rounded-full border border-white/[0.10]"
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full border border-white/[0.08]"
                />

                <div className="relative grid gap-7 p-6 sm:p-9 lg:grid-cols-[1fr_auto] lg:items-center lg:p-12">
                  <div className="max-w-2xl">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/65">
                      Founder & CEO
                    </p>

                    <h4 className="mt-4 font-display text-[clamp(1.8rem,3.3vw,3rem)] font-medium leading-[1.08] tracking-[-0.045em]">
                      {founder.name}
                    </h4>

                    <p className="mt-3 max-w-lg text-sm leading-7 text-white/70">
                      Founder and CEO of Pigeon Engineering.
                    </p>

                    <div className="mt-7 max-w-sm">
                      <ContactDetails member={founder} light />
                    </div>
                  </div>

                  <div className="flex items-center justify-start lg:justify-center">
                    <div className="rounded-full border border-white/20 p-2">
                      <Portrait member={founder} size="large" />
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          )}

          {/* Other management members */}
          {otherLeaders.length > 0 && (
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {otherLeaders.map((member) => (
                <Reveal key={member.id}>
                  <LeadershipCard member={member} />
                </Reveal>
              ))}
            </div>
          )}
        </section>

        {/* Employee carousel */}
        <section
          aria-labelledby="employees-heading"
          className="mt-20 sm:mt-24"
        >
          <Reveal>
            <div className="flex flex-col gap-5 border-b border-[#101914]/15 pb-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="mb-2 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8A1538]">
                  <Users size={14} />
                  Our people
                </p>

                <h3
                  id="employees-heading"
                  className="font-display text-2xl font-medium tracking-[-0.04em] sm:text-3xl"
                >
                  Meet our team.
                </h3>

                <p className="mt-2 max-w-lg text-sm leading-6 text-[#101914]/60">
                  The professionals supporting our projects and
                  day-to-day operations.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <span
                  className="text-xs tabular-nums text-[#101914]/50"
                  aria-live="polite"
                >
                  {visibleEmployees.length} members
                </span>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => scrollCarousel("prev")}
                    disabled={!canGoPrev}
                    aria-label="Previous team members"
                    className={`flex h-10 w-10 items-center justify-center border transition-all ${focusClass} ${
                      canGoPrev
                        ? "border-[#101914]/15 text-[#101914] hover:border-[#8A1538] hover:bg-[#8A1538] hover:text-white"
                        : "cursor-not-allowed border-[#101914]/10 text-[#101914]/25"
                    }`}
                  >
                    <ArrowLeft size={17} />
                  </button>

                  <button
                    type="button"
                    onClick={() => scrollCarousel("next")}
                    disabled={!canGoNext}
                    aria-label="Next team members"
                    className={`flex h-10 w-10 items-center justify-center border transition-all ${focusClass} ${
                      canGoNext
                        ? "border-[#8A1538] bg-[#8A1538] text-white hover:bg-[#6F102C]"
                        : "cursor-not-allowed border-[#101914]/10 bg-[#101914]/5 text-[#101914]/25"
                    }`}
                  >
                    <ArrowRight size={17} />
                  </button>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Search */}
          <div className="my-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-[#101914]/50">
              Browse team members by name or designation.
            </p>

            <div className="relative w-full sm:max-w-[290px]">
              <label htmlFor={searchId} className="sr-only">
                Search team members
              </label>

              <Search
                size={15}
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#8A1538]"
              />

              <input
                id={searchId}
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search team members..."
                className={`h-10 w-full border border-[#101914]/15 bg-white/60 pl-9 pr-9 text-sm placeholder:text-[#101914]/45 ${focusClass}`}
              />

              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className={`absolute right-1 top-1 flex h-8 w-8 items-center justify-center text-[#8A1538] ${focusClass}`}
                >
                  <X size={15} />
                </button>
              )}
            </div>
          </div>

          {/* Carousel cards */}
          {visibleEmployees.length > 0 ? (
            <div
              ref={carouselRef}
              onScroll={updateCarouselState}
              className="flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pb-5 [scrollbar-color:#8A1538_transparent] [scrollbar-width:thin]"
              style={{
                scrollPaddingLeft: "1px",
              }}
            >
              {visibleEmployees.map((member) => (
                <div
                  key={member.id}
                  data-employee-card
                  className="w-[88%] min-w-0 shrink-0 snap-start sm:w-[calc(50%-8px)] lg:w-[calc(33.333333%-11px)]"
                >
                  <EmployeeCard member={member} />
                </div>
              ))}
            </div>
          ) : (
            <div className="border border-[#101914]/10 bg-[#FAF8F4] px-5 py-12 text-center">
              <p className="font-display text-xl font-medium">
                No matching team members
              </p>

              <p className="mt-2 text-sm text-[#101914]/55">
                Try another name or designation.
              </p>

              <button
                type="button"
                onClick={() => setQuery("")}
                className={`mt-4 text-sm font-medium text-[#8A1538] underline underline-offset-4 ${focusClass}`}
              >
                Clear search
              </button>
            </div>
          )}
        </section>

        {/* Closing */}
        <div className="mt-16 border-t border-[#101914]/10 pt-7">
          <p className="text-center font-display text-lg tracking-[-0.02em] text-[#101914]/60 sm:text-xl">
            Together, we make every project possible.
          </p>
        </div>
      </div>
    </section>
  );
}
