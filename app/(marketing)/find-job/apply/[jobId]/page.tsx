// app/find-job/apply/[jobId]/page.tsx

import { notFound } from "next/navigation";
import { getJob } from "@/lib/recruitment";
import ApplicationForm from "@/components/careers/ApplicationForm";

type PageProps = {
  params: Promise<{ jobId: string }>;
};

export const dynamic = "force-dynamic";

export default async function ApplyPage({ params }: PageProps) {
  const { jobId } = await params;
  const job = await getJob(jobId);

  if (!job || !job.acceptingApplications) notFound();

  return (
    <main className="min-h-screen bg-[#F5F2EC] text-[#142019]">
      <section className="bg-[#142019] py-14 text-white md:py-20">
        <div className="container-pigeon">
          <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D89BAE]">
            Careers · Application
          </span>
          <h1 className="mt-5 max-w-3xl font-display text-4xl font-medium leading-tight md:text-6xl">
            Take the next step.
          </h1>
          <p className="mt-5 text-sm text-white/60">
            Apply for the {job.title} position at Pigeon Engineering.
          </p>
        </div>
      </section>

      <section className="container-pigeon grid gap-10 py-14 md:py-20 lg:grid-cols-[minmax(0,1fr)_300px]">
        <ApplicationForm
          jobId={job.id}
          jobTitle={job.title}
        />

        <aside className="h-fit border border-[#142019]/10 bg-white/60 p-6 lg:sticky lg:top-28">
          <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#8A1538]">
            Applying for
          </span>
          <h2 className="mt-4 font-display text-2xl font-medium">
            {job.title}
          </h2>
          <p className="mt-3 text-xs leading-6 text-[#142019]/55">
            {job.department} · {job.location}
          </p>
          {/* <div className="mt-6 border-t border-[#142019]/10 pt-5">
            <p className="text-[9px] font-semibold uppercase tracking-[0.13em] text-[#142019]/40">
              Job ID
            </p>
            <p className="mt-2 text-sm font-medium">{job.id}</p>
          </div> */}
        </aside>
      </section>
    </main>
  );
}