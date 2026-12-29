import type { Job } from "./recruitment-types";

export type JobState = "urgent" | "featured" | "live" | "expired" | "closed";

export function jobState(job: Job, now: number): JobState {
  const expiry = job.expiresAt ? Date.parse(job.expiresAt) : Infinity;
  if (job.status === "expired" || expiry <= now) return "expired";
  if (!Number.isFinite(now) || (job.expiresAt && !Number.isFinite(expiry)) ||
      !job.acceptingApplications || !Number.isFinite(job.vacancies) || job.vacancies <= 0 ||
      !Number.isFinite(Date.parse(job.publishAt)) || Date.parse(job.publishAt) > now) return "closed";
  if (job.status === "urgent" || job.isUrgent) return "urgent";
  if (job.status === "featured" || job.isFeatured) return "featured";
  return "live";
}

export function isOpen(job: Job, now: number): boolean {
  const state = jobState(job, now);
  return state !== "expired" && state !== "closed";
}

const rank: Record<JobState, number> = { urgent: 0, featured: 1, live: 2, closed: 3, expired: 4 };
export function compareJobs(a: Job, b: Job, now: number): number {
  const diff = rank[jobState(a, now)] - rank[jobState(b, now)];
  return diff || (b.priority || 0) - (a.priority || 0) ||
    (Date.parse(b.publishAt) || 0) - (Date.parse(a.publishAt) || 0) || a.id.localeCompare(b.id);
}
