import { strapiBase } from "@/lib/recruitment";
export const runtime = "nodejs";
const headers = { "Cache-Control": "no-store" };
function fail(message: string, status: number) { return Response.json({ error: { message } }, { status, headers }); }
export async function POST(request: Request, { params }: { params: Promise<{ documentId: string }> }) {
  const { documentId } = await params;
  if (!/^[a-zA-Z0-9_-]{1,100}$/.test(documentId)) return fail("Invalid vacancy ID", 400);
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin && origin !== process.env.SITE_ORIGIN) return fail("Invalid origin", 403);
  const key = request.headers.get("Idempotency-Key") || "";
  if (!/^[a-f0-9-]{36}$/i.test(key)) return fail("Invalid request key", 400);
  if (Number(request.headers.get("content-length") || 0) > 6 * 1024 * 1024) return fail("File too large", 413);
  try {
    const form = await request.formData();
    const resume = form.get("resume");
    if (!resume || typeof resume === "string" || resume.size === 0 || resume.size > 5 * 1024 * 1024) return fail("Choose a CV of up to 5 MB", 400);
    const upstream = await fetch(`${strapiBase()}/api/jobs/${encodeURIComponent(documentId)}/apply`, {
      method: "POST", headers: { "Idempotency-Key": key }, body: form,
      cache: "no-store", signal: AbortSignal.timeout(45000),
    });
    const payload = await upstream.json().catch(() => null);
    if (!payload) return fail("Application service unavailable. Please retry.", 502);
    return Response.json(payload, { status: upstream.status, headers });
  } catch { return fail("Application service unavailable. Please retry.", 502); }
}
