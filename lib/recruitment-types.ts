/** Public DTO returned by the supplied Pigeon Strapi 5 backend. */
export type Job = {
  id: string; slug: string; title: string; referenceNumber?: string | null;
  department: string; location: string; employmentType: string;
  vacancies: number; experienceMin?: number | null; experienceMax?: number | null;
  qualification?: string | null; summary: string; description: string;
  responsibilities?: string | null; requirements?: string | null; benefits?: string | null;
  publishAt: string; expiresAt: string | null; priority: number;
  status: "urgent" | "featured" | "live" | "expired";
  isUrgent: boolean; isFeatured: boolean; acceptingApplications: boolean;
  salaryMin?: number | null; salaryMax?: number | null; salaryCurrency?: string;
};
export type JobsResponse = { data: Job[]; meta: { serverTime: string; total: number } };
export const divisions = ["Civil Construction Works", "Technical Workforce Solutions", "Staffing Solutions", "Hospitality Services", "Event Management", "Facilities Management", "Security Services"];
export const jobTypes = ["Full-time", "Part-time", "Contract", "Temporary"];
export const formatDate = (date: string | null | undefined) => date ? new Intl.DateTimeFormat("en-GB", {day:"2-digit",month:"short",year:"numeric",timeZone:"Asia/Qatar"}).format(new Date(date)) : "Open until filled";
export const textLines = (value: string | null | undefined) => (value || "").split(/\r?\n/).map(line => line.replace(/^\s*(?:[-*•]|\d+\.)\s+/, "").trim()).filter(Boolean);
