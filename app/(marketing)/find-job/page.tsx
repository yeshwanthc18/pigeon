"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  CalendarDays,
  MapPin,
  Search,
  Zap,
  Star,
  LockKeyhole,
  X,
} from "lucide-react";
import {
  divisions,
  jobTypes,
  formatDate,
  type Job,
  type JobsResponse,
} from "@/lib/recruitment-types";

import { compareJobs, isOpen, jobState } from "@/lib/recruitment-status";

const PAGE_SIZE = 6;
const REFRESH_MS = 15000; // Live job updates, including expired promotions.

export default function CareersPage() {
  const [keyword, setKeyword] = useState("");
  const [division, setDivision] = useState("All divisions");
  const [location, setLocation] = useState("All locations");
  const [jobType, setJobType] = useState("All types");
  const [datePosted, setDatePosted] = useState("Any time");
  const [page, setPage] = useState(1);

  const [jobs, setJobs] = useState<Job[]>([]);
  const [clock, setClock] = useState({ now: 0, offset: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    let disposed = false;
    let controller: AbortController | null = null;
    const refresh = async () => {
      if (disposed || controller || document.hidden) return;
      const request = new AbortController();
      controller = request;
      const timeout = window.setTimeout(() => request.abort(), 30000);
      try {
        const res = await fetch("/api/recruitment/jobs?includeExpired=true", {
          cache: "no-store",
          signal: request.signal,
        });
        if (!res.ok) throw new Error("Unable to load vacancies");
        const payload = (await res.json()) as JobsResponse;
        const serverNow = Date.parse(payload.meta?.serverTime);
        if (!Array.isArray(payload.data) || !Number.isFinite(serverNow)) throw new Error("Invalid vacancies response");
        if (!disposed) {
          setJobs(payload.data);
          setClock({ now: serverNow, offset: serverNow - Date.now() });
          setError("");
        }
      } catch {
        if (!disposed) {
          setError("We couldn't load the latest vacancies. Please try again.");
          setJobs([]);
        }
      } finally {
        window.clearTimeout(timeout);
        controller = null;
        if (!disposed) setLoading(false);
      }
    };
    void refresh();
    const timer = window.setInterval(refresh, REFRESH_MS);
    window.addEventListener("focus", refresh);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      disposed = true;
      controller?.abort();
      window.clearInterval(timer);
      window.removeEventListener("focus", refresh);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [retry]);

  // Advance the server-synchronised clock even between API refreshes.
  const clockReady = clock.now > 0;
  useEffect(() => {
    if (!clockReady) return;
    const tick = () => setClock((previous) => ({ ...previous, now: Date.now() + previous.offset }));
    const timer = window.setInterval(tick, 1000);
    window.addEventListener("focus", tick);
    return () => { window.clearInterval(timer); window.removeEventListener("focus", tick); };
  }, [clockReady]);

  const serverTime = clock.now;
  const locations = Array.from(new Set(jobs.map((job) => job.location)));

  const filteredJobs = useMemo(() => {
    const now = serverTime;

    return jobs.filter((job) => {
      const query = keyword.trim().toLowerCase();

      const matchesKeyword =
        !query ||
        `${job.title} ${job.referenceNumber ?? ""} ${job.id} ${job.department} ${job.location} ${job.summary}`
          .toLowerCase()
          .includes(query);

      const matchesDivision =
        division === "All divisions" || job.department === division;

      const matchesLocation =
        location === "All locations" || job.location === location;

      const matchesType =
        jobType === "All types" || job.employmentType === jobType;

      const posted = new Date(job.publishAt);
      const daysOld = (now - posted.getTime()) / (1000 * 60 * 60 * 24);

      const matchesDate =
        datePosted === "Any time" ||
        (datePosted === "Last 7 days" && daysOld >= 0 && daysOld <= 7) ||
        (datePosted === "Last 30 days" && daysOld >= 0 && daysOld <= 30);

      return (
        matchesKeyword &&
        matchesDivision &&
        matchesLocation &&
        matchesType &&
        matchesDate
      );
    }).sort((a, b) => compareJobs(a, b, now)); // Sort BEFORE pagination.
  }, [jobs, serverTime, keyword, division, location, jobType, datePosted]);

  const openCount = filteredJobs.filter((job) => isOpen(job, serverTime)).length;
  const closedCount = filteredJobs.length - openCount;
  const totalPages = Math.max(1, Math.ceil(filteredJobs.length / PAGE_SIZE));

  const currentPage = Math.min(page, totalPages);
  const visibleJobs = filteredJobs.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  function clearFilters() {
    setKeyword("");
    setDivision("All divisions");
    setLocation("All locations");
    setJobType("All types");
    setDatePosted("Any time");
    setPage(1);
  }

  function updateFilter(setter: (value: string) => void, value: string) {
    setter(value);
    setPage(1);
  }

  return (
    <main className="min-h-screen bg-[#F5F2EC] text-[#142019]">
      {/* Page hero */}
      <section className="relative isolate overflow-hidden bg-[#101914] text-white">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-20 bg-cover bg-center opacity-40"
          style={{
            backgroundImage: "url('/images/Resource.png')",
          }}
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#101914] via-[#101914]/90 to-[#101914]/45" />

        <div className="container-pigeon py-24 md:py-32">
          <span className="mb-6 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#D89BAE]">
            <span className="h-px w-8 bg-[#D89BAE]" />
            Careers at Pigeon
          </span>

          <div className="max-w-4xl">
            <h1 className="font-display text-5xl font-medium leading-[1.02] tracking-[-0.045em] md:text-7xl">
              Find your next
              <br />
              <span className="text-[#D89BAE]">opportunity.</span>
            </h1>

            <p className="mt-7 max-w-2xl text-sm leading-7 text-white/70 md:text-base md:leading-8">
              Explore opportunities across our divisions and take the next step
              in your career with Pigeon Engineering.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href="#open-positions"
              className="inline-flex h-12 items-center gap-5 bg-[#8A1538] px-6 text-xs font-semibold uppercase tracking-[0.13em] text-white transition hover:bg-[#A52A4D]"
            >
              Browse open positions
              <ArrowUpRight size={16} />
            </a>

            <a
              href="#job-alerts"
              className="inline-flex h-12 items-center gap-4 border border-white/35 px-6 text-xs font-semibold uppercase tracking-[0.13em] text-white transition hover:bg-white/10"
            >
              Contact recruitment
              <ArrowRight size={15} />
            </a>
          </div>
        </div>
      </section>

      {/* Listing area */}
      <section
        id="open-positions"
        className="container-pigeon scroll-mt-24 py-16 md:py-24"
      >
        <div className="mb-9 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8A1538]">
              Opportunities
            </span>
            <h2 className="mt-3 font-display text-3xl font-medium tracking-tight md:text-4xl">
              Current openings
            </h2>
            <p className="mt-3 text-sm text-[#142019]/55">
              Find a role that matches your skills and experience.
            </p>
          </div>

          <p className="text-sm text-[#142019]/55" aria-live="polite">
            {loading ? (
              "Loading openings…"
            ) : error ? (
              "Vacancies unavailable"
            ) : (
              <>
                <span className="font-semibold text-[#142019]">
                  {openCount}
                </span>{" "}
                {openCount === 1 ? "open role" : "open roles"}{closedCount > 0 ? ` · ${closedCount} closed` : ""}
              </>
            )}
          </p>
        </div>

        {/* Search and filters */}
        <div className="border border-[#142019]/10 bg-white/60 p-5 md:p-6">
          <div className="relative">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#142019]/40"
            />
            <input
              value={keyword}
              onChange={(e) => updateFilter(setKeyword, e.target.value)}
              placeholder="Search by job title, keyword or Job ID..."
              className="h-14 w-full border border-[#142019]/15 bg-white pl-12 pr-4 text-sm outline-none transition placeholder:text-[#142019]/35 focus:border-[#8A1538]"
            />
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <FilterSelect
              label="Division"
              value={division}
              onChange={(value) => updateFilter(setDivision, value)}
              options={["All divisions", ...divisions]}
            />

            <FilterSelect
              label="Location"
              value={location}
              onChange={(value) => updateFilter(setLocation, value)}
              options={["All locations", ...locations]}
            />

            <FilterSelect
              label="Job type"
              value={jobType}
              onChange={(value) => updateFilter(setJobType, value)}
              options={["All types", ...jobTypes]}
            />

            <FilterSelect
              label="Date posted"
              value={datePosted}
              onChange={(value) => updateFilter(setDatePosted, value)}
              options={["Any time", "Last 7 days", "Last 30 days"]}
            />
          </div>

          <div className="mt-5 flex justify-end">
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#8A1538] transition hover:text-[#6E102D]"
            >
              <X size={14} />
              Clear filters
            </button>
          </div>
        </div>

        {/* Results and alert sidebar */}
        <div className="mt-9 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div>
            {loading ? (
              <div
                role="status"
                className="space-y-4"
                aria-label="Loading vacancies"
              >
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="h-40 motion-safe:animate-pulse border border-[#142019]/10 bg-white/60"
                  />
                ))}
                <p className="text-sm text-[#142019]/60">
                  Loading current openings…
                </p>
              </div>
            ) : error ? (
              <div
                role="alert"
                className="border border-[#8A1538]/20 bg-white p-6"
              >
                <p className="text-sm text-[#8A1538]">{error}</p>
                <button
                  type="button"
                  onClick={() => {
                    setLoading(true);
                    setRetry((n) => n + 1);
                  }}
                  className="mt-4 border border-[#8A1538] px-4 py-2 text-sm text-[#8A1538]"
                >
                  Retry
                </button>
              </div>
            ) : visibleJobs.length > 0 ? (
              <>
                <div className="grid gap-4">
                  {visibleJobs.map((job) => (
                    <JobCard key={job.id} job={job} now={serverTime} />
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="mt-9 flex items-center justify-between border-t border-[#142019]/10 pt-6">
                    <span className="text-xs text-[#142019]/50">
                      Page {currentPage} of {totalPages}
                    </span>

                    <div className="flex gap-2">
                      <button
                        type="button"
                        disabled={currentPage === 1}
                        onClick={() => setPage((p) => Math.max(1, p - 1))}
                        className="h-10 border border-[#142019]/15 px-4 text-xs font-medium transition hover:border-[#8A1538] disabled:cursor-not-allowed disabled:opacity-30"
                      >
                        Previous
                      </button>

                      <button
                        type="button"
                        disabled={currentPage === totalPages}
                        onClick={() =>
                          setPage((p) => Math.min(totalPages, p + 1))
                        }
                        className="h-10 border border-[#142019]/15 px-4 text-xs font-medium transition hover:border-[#8A1538] disabled:cursor-not-allowed disabled:opacity-30"
                      >
                        Next
                      </button>
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="border border-dashed border-[#142019]/20 bg-white/40 px-6 py-16 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#8A1538]/[0.08] text-[#8A1538]">
                  <BriefcaseBusiness size={20} />
                </div>

                <h3 className="mt-6 font-display text-2xl font-medium">
                  No matching roles right now
                </h3>

                <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-[#142019]/55">
                  Try adjusting your filters or contact our recruitment team
                  about future opportunities.
                </p>

                <a
                  href="#job-alerts"
                  className="mt-7 inline-flex h-11 items-center gap-4 bg-[#8A1538] px-6 text-[10px] font-semibold uppercase tracking-[0.13em] text-white transition hover:bg-[#A52A4D]"
                >
                  Contact recruitment
                  <ArrowUpRight size={15} />
                </a>
              </div>
            )}
          </div>

          {/* Persistent alert sidebar */}
          <aside
            id="job-alerts"
            className="scroll-mt-24 bg-[#142019] p-7 text-white lg:sticky lg:top-28"
          >
            <span className="text-[9px] font-semibold uppercase tracking-[0.24em] text-[#D89BAE]">
              Stay in the loop
            </span>

            <h3 className="mt-5 font-display text-3xl font-medium leading-tight">
              The right role may be just around the corner.
            </h3>

            <p className="mt-4 text-sm leading-7 text-white/60">
              Contact our team to learn about upcoming opportunities.
            </p>

            <Link
              href="/contact"
              className="mt-7 flex min-h-12 items-center justify-between gap-3 bg-[#8A1538] px-4 py-3 text-xs font-semibold uppercase tracking-wide text-white"
            >
              Contact recruitment <ArrowUpRight size={16} />
            </Link>
          </aside>
        </div>
      </section>
    </main>
  );
}

function JobCard({ job, now }: { job: Job; now: number }) {
  const state = jobState(job, now);
  const closed = state === "expired" || state === "closed";
  const urgent = state === "urgent";
  const featured = state === "featured";
  const href = `/find-job/${encodeURIComponent(job.slug)}`;
  const classes = closed
    ? "border-[#142019]/15 border-l-[#9A9B96] bg-[#ECEAE5] text-[#142019]/75"
    : urgent
      ? "border-[#8A1538]/40 border-l-[#8A1538] bg-[#FFF8F9] shadow-[0_6px_24px_rgba(138,21,56,0.08)]"
      : featured
        ? "border-[#A77A32]/35 border-l-[#A77A32] bg-[#FFFCF4]"
        : "border-[#142019]/10 border-l-transparent bg-white/80 hover:border-[#8A1538]/35 hover:bg-white";

  return (
    <article className={`group min-w-0 border border-l-4 p-4 transition-colors sm:p-5 md:p-7 ${classes}`}>
      <div className="flex min-w-0 flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
        <div className="min-w-0 flex-1">
          <div className="mb-4 flex flex-wrap items-center gap-2">
            {urgent && <span className="inline-flex items-center gap-1.5 bg-[#8A1538] px-3 py-1.5 text-[10px] font-bold uppercase tracking-wide text-white"><Zap size={13} aria-hidden="true" /> Urgent hiring</span>}
            {featured && <span className="inline-flex items-center gap-1.5 border border-[#B98B44]/45 bg-[#F7E8C5] px-3 py-1.5 text-[10px] font-bold uppercase tracking-wide text-[#745016]"><Star size={13} aria-hidden="true" /> Featured vacancy</span>}
            {closed && <span className="inline-flex items-center gap-1.5 bg-[#DEDDD7] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wide text-[#525850]"><LockKeyhole size={13} aria-hidden="true" /> {state === "expired" ? "Expired" : "Closed"}</span>}
            <span className={`break-words px-2.5 py-1.5 text-[10px] font-semibold ${closed ? "bg-[#142019]/5 text-[#142019]/65" : "bg-[#8A1538]/[0.07] text-[#8A1538]"}`}>{job.department}</span>
            <span className="border border-[#142019]/10 px-2.5 py-1.5 text-[10px] font-medium text-[#142019]/65">{job.employmentType}</span>
          </div>
          <h3 className="break-words font-display text-xl font-medium leading-tight tracking-tight md:text-2xl">
            {closed ? job.title : <Link prefetch={false} href={href} className="transition-colors hover:text-[#8A1538] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8A1538]">{job.title}</Link>}
          </h3>
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs leading-5 text-[#142019]/70">
            <span className="inline-flex items-center gap-2"><MapPin size={14} aria-hidden="true" />{job.location}</span>
            <span className="inline-flex items-center gap-2"><CalendarDays size={14} aria-hidden="true" />Posted {formatDate(job.publishAt)}</span>
            {!closed && <span className="inline-flex items-center gap-2"><BriefcaseBusiness size={14} aria-hidden="true" />{job.vacancies} {job.vacancies === 1 ? "opening" : "openings"}</span>}
          </div>
          {closed ? <p className="mt-3 text-xs leading-5 text-[#142019]/65">{state === "expired" && job.expiresAt && Number.isFinite(Date.parse(job.expiresAt)) ? `Applications closed on ${formatDate(job.expiresAt)}.` : "This position is no longer accepting applications."}</p> : job.expiresAt && <p className="mt-3 text-xs leading-5 text-[#142019]/65">Apply by {formatDate(job.expiresAt)}</p>}
        </div>
        {closed ? (
          <button type="button" disabled className="inline-flex min-h-11 w-full shrink-0 cursor-not-allowed items-center justify-center gap-2 border border-[#142019]/15 bg-[#DEDDD7] px-4 py-3 text-[10px] font-semibold uppercase tracking-wide text-[#525850] sm:w-auto sm:self-start xl:self-center"><LockKeyhole size={14} aria-hidden="true" />Applications closed</button>
        ) : (
          <Link prefetch={false} href={href} className={`inline-flex min-h-11 w-full shrink-0 items-center justify-center gap-3 border px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.12em] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8A1538] sm:w-auto sm:self-start xl:self-center ${urgent ? "border-[#8A1538] bg-[#8A1538] text-white hover:bg-[#6E102D]" : featured ? "border-[#A77A32] text-[#745016] hover:bg-[#F7E8C5]" : "border-[#8A1538] text-[#8A1538] hover:bg-[#8A1538] hover:text-white"}`}>View & Apply <ArrowUpRight size={15} aria-hidden="true" /></Link>
        )}
      </div>
    </article>
  );
}

function FilterSelect({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-[9px] font-semibold uppercase tracking-[0.15em] text-[#142019]/45">
        {label}
      </span>

      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-12 w-full border border-[#142019]/15 bg-white px-3 text-xs text-[#142019] outline-none focus:border-[#8A1538]"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}
