import "server-only";

// Strapi 5 returns flat document fields, including documentId.
export type CmsImage = { url: string; alternativeText?: string | null; width?: number; height?: number };
export type ContentBase = {
  documentId: string; title: string; slug: string; category: string;
  featured: boolean; publishedAt: string; coverImage: CmsImage | null;
  gallery?: CmsImage[] | null; seoTitle?: string | null; seoDescription?: string | null;
};
export type Blog = ContentBase & {
  excerpt: string; author?: string | null; articleDate?: string | null;
  content?: unknown[] | null;
};
export type Project = ContentBase & {
  subtitle?: string | null; client?: string | null; location?: string | null;
  division?: string | null; projectStatus?: "ongoing" | "completed" | null;
  completionDate?: string | null; description: string; scope?: unknown[] | null;
  outcome?: string | null; displayOrder: number;
};
type CmsResponse<T> = { data: T[]; meta?: { pagination?: { pageCount: number } } };
type Kind = "blogs" | "projects";
const BLOG_FIELDS = ["title", "slug", "category", "featured", "publishedAt", "excerpt", "author", "articleDate"];
const PROJECT_FIELDS = ["title", "slug", "category", "featured", "publishedAt", "subtitle", "client", "location", "division", "projectStatus", "completionDate", "description", "outcome", "displayOrder"];
function baseUrl() {
  const value = process.env.STRAPI_URL?.trim();
  if (!value) throw new Error("STRAPI_URL is missing");
  return value.replace(/\/+$/, "");
}
export function cmsImageUrl(image?: CmsImage | null): string | null {
  if (!image?.url) return null;
  const base = process.env.STRAPI_MEDIA_URL?.trim() || baseUrl();
  const url = new URL(image.url, base.replace(/\/+$/, "") + "/");
  return ["http:", "https:"].includes(url.protocol) ? url.href : null;
}
async function request<T>(kind: Kind, params: URLSearchParams): Promise<CmsResponse<T>> {
  const token = process.env.STRAPI_CONTENT_TOKEN?.trim();
  if (!token) throw new Error("STRAPI_CONTENT_TOKEN is missing");
  params.set("status", "published");
  const response = await fetch(`${baseUrl()}/api/${kind}?${params}`, {
    headers: { Authorization: `Bearer ${token}`, Accept: "application/json" },
    cache: "no-store", signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) throw new Error(`Strapi ${kind} request failed (${response.status})`);
  const result = await response.json() as CmsResponse<T>;
  if (!Array.isArray(result.data)) throw new Error("Invalid Strapi response");
  return result;
}
function listParams(kind: Kind, featuredOnly: boolean) {
  const params = new URLSearchParams();
  (kind === "blogs" ? BLOG_FIELDS : PROJECT_FIELDS).forEach((field, i) => params.set(`fields[${i}]`, field));
  params.set("populate[0]", "coverImage");
  params.set("sort[0]", "featured:desc");
  if (kind === "projects") { params.set("sort[1]", "displayOrder:asc"); params.set("sort[2]", "publishedAt:desc"); }
  else { params.set("sort[1]", "publishedAt:desc"); }
  params.set("pagination[pageSize]", "25");
  if (featuredOnly) params.set("filters[featured][$eq]", "true");
  return params;
}
async function list<T>(kind: Kind, featuredOnly: boolean): Promise<T[]> {
  const params = listParams(kind, featuredOnly);
  const all: T[] = [];
  for (let page = 1; ; page++) {
    params.set("pagination[page]", String(page));
    const result = await request<T>(kind, params);
    all.push(...result.data);
    if (!result.data.length || page >= (result.meta?.pagination?.pageCount ?? page)) return all;
  }
}
async function bySlug<T>(kind: Kind, slug: string): Promise<T | null> {
  const params = new URLSearchParams({ "filters[slug][$eq]": slug, "populate[0]": "coverImage", "populate[1]": "gallery", "pagination[pageSize]": "1" });
  return (await request<T>(kind, params)).data[0] ?? null;
}
export const getBlogs = (featuredOnly = false) => list<Blog>("blogs", featuredOnly);
export const getProjects = (featuredOnly = false) => list<Project>("projects", featuredOnly);
export const getBlogBySlug = (slug: string) => bySlug<Blog>("blogs", slug);
export const getProjectBySlug = (slug: string) => bySlug<Project>("projects", slug);
