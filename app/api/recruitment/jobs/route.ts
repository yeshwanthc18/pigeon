import { getJobs } from "@/lib/recruitment";
export const dynamic = "force-dynamic";
export const runtime = "nodejs";
export async function GET(request: Request) {
  const headers = { "Cache-Control": "no-store" };
  try {
    return Response.json(await getJobs({ includeExpired: new URL(request.url).searchParams.get("includeExpired") === "true" }), { headers });
  } catch (error) {
    console.error("[Recruitment jobs API]", error);
    return Response.json({ error: { message: "Unable to load vacancies. Check the server logs." } }, { status: 503, headers });
  }
}
