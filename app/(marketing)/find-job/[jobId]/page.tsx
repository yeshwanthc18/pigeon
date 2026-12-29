import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  MapPin,
} from "lucide-react";
import { getJob, getJobs } from "@/lib/recruitment";
import { formatDate, textLines } from "@/lib/recruitment-types";

type PageProps = {
  params: Promise<{ jobId: string }>;
};

export const dynamic = "force-dynamic";

export default async function JobDetailPage({ params }: PageProps) {
  const { jobId } = await params;
  const job = await getJob(jobId);

  if (!job) notFound();

  const relatedJobs = await getJobs().then(({data}) => data.filter(item => item.id !== job.id && item.department === job.department).slice(0, 3)).catch(() => []);

  return (
    <main className="min-h-screen bg-[#F5F2EC] text-[#142019]">
      <section className="bg-[#142019] py-16 text-white md:py-24">
        <div className="container-pigeon">
          <Link
            href="/find-job"
            className="mb-12 inline-flex items-center gap-3 text-xs text-white/60 transition hover:text-white"
          >
            <ArrowLeft size={15} />
            Back to careers
          </Link>

          <div className="max-w-4xl">
            <div className="mb-6 flex flex-wrap gap-2">
              {job.isUrgent ? <span className="bg-white px-3 py-1.5 text-xs font-semibold text-[#8A1538]">Urgent hiring</span> : job.isFeatured ? <span className="border border-white/50 px-3 py-1.5 text-xs text-white">Featured vacancy</span> : null}
              <span className="bg-[#8A1538] px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.13em]">
                {job.department}
              </span>
              <span className="border border-white/25 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.13em] text-white/75">
                {job.employmentType}
              </span>
            </div>

            <h1 className="font-display text-4xl font-medium leading-tight tracking-tight md:text-6xl">
              {job.title}
            </h1>

            <div className="mt-7 flex flex-wrap gap-x-7 gap-y-3 text-xs text-white/60">
              <span className="flex items-center gap-2">
                <MapPin size={15} />
                {job.location}
              </span>
              <span className="flex items-center gap-2">
                <CalendarDays size={15} />
                Posted {formatDate(job.publishAt)}
              </span>
              {/* <span className="flex items-center gap-2">
                <BriefcaseBusiness size={15} />
                Job ID: {job.id}
              </span> */}
            </div>

            <Link
              prefetch={false}
              href={`/find-job/apply/${encodeURIComponent(job.slug)}`}
              className="mt-9 inline-flex h-13 items-center gap-7 bg-[#8A1538] px-7 py-4 text-[10px] font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-[#A52A4D]"
            >
              Apply for this position
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="container-pigeon grid gap-14 py-16 md:py-24 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="max-w-3xl">
          <div>
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8A1538]">
              About the role
            </span>
            <h2 className="mt-3 font-display text-3xl font-medium">
              Role summary
            </h2>
            <p className="mt-5 text-sm leading-8 text-[#142019]/65">
              {job.summary}
            </p>
            {job.description && job.description !== job.summary && <p className="mt-4 whitespace-pre-line text-sm leading-8 text-[#142019]/65">{job.description}</p>}
          </div>

          {textLines(job.responsibilities).length > 0 && <div className="mt-12">
            <h2 className="font-display text-2xl font-medium">
              Key responsibilities
            </h2>
            <ul className="mt-6 space-y-4">
              {textLines(job.responsibilities).map((item, index) => (
                <li key={index} className="flex gap-4 text-sm leading-7 text-[#142019]/65">
                  <span className="mt-3 h-1.5 w-1.5 shrink-0 bg-[#8A1538]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>}

          {textLines(job.requirements).length > 0 && <div className="mt-12">
            <h2 className="font-display text-2xl font-medium">
              Requirements
            </h2>
            <ul className="mt-6 space-y-4">
              {textLines(job.requirements).map((item, index) => (
                <li key={index} className="flex gap-4 text-sm leading-7 text-[#142019]/65">
                  <span className="mt-3 h-1.5 w-1.5 shrink-0 bg-[#8A1538]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>}
          {job.benefits && <div className="mt-12"><h2 className="font-display text-2xl font-medium">Benefits</h2><p className="mt-5 whitespace-pre-line text-sm leading-7 text-[#142019]/65">{job.benefits}</p></div>}
        </div>

        <aside className="h-fit border border-[#142019]/10 bg-white/60 p-6 lg:sticky lg:top-28">
          <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#8A1538]">
            Position details
          </span>

          <div className="mt-6 space-y-5">
            <Detail label="Division" value={job.department} />
            <Detail label="Location" value={job.location} />
            <Detail label="Employment type" value={job.employmentType} />
            <Detail label="Date posted" value={formatDate(job.publishAt)} />
            <Detail label="Closing date" value={formatDate(job.expiresAt)} />
            <Detail label="Vacancies" value={String(job.vacancies)} />
            {job.qualification && <Detail label="Qualification" value={job.qualification} />}
            {job.experienceMin != null && <Detail label="Experience" value={`${job.experienceMin}${job.experienceMax != null ? `–${job.experienceMax}` : "+"} years`} />}
            {job.salaryMin != null && <Detail label="Salary" value={`${job.salaryCurrency || "QAR"} ${job.salaryMin}${job.salaryMax != null ? `–${job.salaryMax}` : ""}`} />}
            <Detail label="Job ID" value={job.referenceNumber || job.id} />
          </div>

          <Link
            prefetch={false}
              href={`/find-job/apply/${encodeURIComponent(job.slug)}`}
            className="mt-8 flex h-12 w-full items-center justify-between bg-[#8A1538] px-4 text-[10px] font-semibold uppercase tracking-[0.13em] text-white transition hover:bg-[#A52A4D]"
          >
            Apply now
            <ArrowUpRight size={16} />
          </Link>
        </aside>
      </section>

      {relatedJobs.length > 0 && (
        <section className="border-t border-[#142019]/10 bg-white/40 py-16 md:py-20">
          <div className="container-pigeon">
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8A1538]">
              More opportunities
            </span>
            <h2 className="mt-3 font-display text-3xl font-medium">
              Related openings
            </h2>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {relatedJobs.map((related) => (
                <Link
                  key={related.id}
                  prefetch={false}
                  href={`/find-job/${encodeURIComponent(related.slug)}`}
                  className="group border border-[#142019]/10 bg-[#F5F2EC] p-6 transition hover:border-[#8A1538]/40"
                >
                  <span className="text-[9px] font-semibold uppercase tracking-[0.15em] text-[#8A1538]">
                    {related.department}
                  </span>
                  <h3 className="mt-4 font-display text-xl font-medium group-hover:text-[#8A1538]">
                    {related.title}
                  </h3>
                  <p className="mt-3 text-xs text-[#142019]/55">
                    {related.location} · {related.employmentType}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#8A1538]">
                    View position <ArrowUpRight size={14} />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-b border-[#142019]/10 pb-4 last:border-0">
      <p className="text-[9px] font-semibold uppercase tracking-[0.13em] text-[#142019]/40">
        {label}
      </p>
      <p className="mt-2 text-sm font-medium">{value}</p>
    </div>
  );
}

