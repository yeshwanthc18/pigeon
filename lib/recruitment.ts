import "server-only";
import type { Job, JobsResponse } from "./recruitment-types";

export function strapiBase() {
  const url = process.env.STRAPI_URL?.trim().replace(/\/+$/, "");
  if (!url) throw new Error("STRAPI_URL is not configured");
  const parsed = new URL(url);
  if (!["http:", "https:"].includes(parsed.protocol) || parsed.username || parsed.password) throw new Error("Invalid STRAPI_URL");
  return url;
}
async function get(path: string) {
  return fetch(`${strapiBase()}${path}`, { cache: "no-store", signal: AbortSignal.timeout(12000), headers: { Accept: "application/json" } });
}
type Page = { data: Job[]; meta: { page: number; pageSize: number; total: number; pageCount: number; serverTime: string } };
export async function getJobs(options: { includeExpired?: boolean } = {}): Promise<JobsResponse> {
  // Original UI filters/paginates locally. Collect every API page, in API order.
  // Bounded to protect the site from accidentally fetching huge datasets.
  const jobs = new Map<string, Job>();
  let serverTime = "";
  let pageCount = 1;
  for (let page = 1; page <= pageCount; page++) {
    const response = await get(`/api/jobs?page=${page}&pageSize=100${options.includeExpired ? "&includeExpired=true" : ""}`);
    if (!response.ok) throw new Error(`Strapi jobs endpoint returned HTTP ${response.status} (page ${page})`);
    const result = await response.json() as Page;
    if (!Array.isArray(result.data) || !Number.isInteger(result.meta?.pageCount) || result.meta.pageCount < 0 || !Number.isFinite(Date.parse(result.meta.serverTime))) throw new Error("Invalid vacancies response");
    pageCount = result.meta.pageCount;
    if (pageCount > 20) throw new Error("Too many vacancies for the local-filter interface");
    serverTime = result.meta.serverTime;
    for (const job of result.data) jobs.set(job.id, job);
  }
  return { data: [...jobs.values()], meta: { serverTime, total: jobs.size } };
}
export async function getJob(slug: string): Promise<Job | null> {
  const response = await get(`/api/jobs/${encodeURIComponent(slug)}`);
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`Strapi job detail returned HTTP ${response.status}`);
  const {data} = await response.json() as {data: Job};
  if (!data?.id || !data.slug) throw new Error("Invalid vacancy response");
  return data;
}
