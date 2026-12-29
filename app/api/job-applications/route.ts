import { neon } from "@neondatabase/serverless";
import { NextResponse } from "next/server";
import { getJobs } from "@/lib/recruitment";
import { isOpen } from "@/lib/recruitment-status";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const MAX_BYTES = 4 * 1024 * 1024;

const mimeTypes: Record<string, string> = {
  pdf: "application/pdf",
  doc: "application/msword",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
};

function bad(message: string, status = 400) {
  return NextResponse.json({ success: false, message }, { status });
}

export async function POST(request: Request) {
  try {
    const length = Number(request.headers.get("content-length") || "0");
    if (length > MAX_BYTES + 65536) return bad("Request is too large.", 413);
    if (!request.headers.get("content-type")?.includes("multipart/form-data")) {
      return bad("Invalid submission format.", 415);
    }
    let form: FormData;
    try { form = await request.formData(); }
    catch { return bad("Invalid form data."); }
    const read = (key: string) => {
      const value = form.get(key);
      return typeof value === "string" ? value.trim() : "";
    };
    const jobId = read("jobId");
    const jobTitle = read("jobTitle");
    const name = read("name");
    const email = read("email");
    const phone = read("phone");
    const coverNote = read("coverNote");
    const consent = read("privacyConsent") === "on";
    const alerts = read("jobAlerts") === "on";
    const resume = form.get("resume");

    if (!jobId || jobId.length > 200 || !jobTitle || jobTitle.length > 250) return bad("Invalid position.");
    if (!name || name.length > 150 || !email || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !phone || phone.length > 50 || coverNote.length > 2000) {
      return bad("Please check your candidate information.");
    }
    if (!consent) return bad("Recruitment consent is required.");
    if (!(resume instanceof File) || resume.size === 0 || resume.size > MAX_BYTES) return bad("Attach a CV of 4 MB or less.");
    const ext = resume.name.split(".").pop()?.toLowerCase() || "";
    if (!Object.hasOwn(mimeTypes, ext)) return bad("Only PDF, DOC and DOCX files are allowed.");
    const bytes = Buffer.from(await resume.arrayBuffer());
    const signatureOK = ext === "pdf" ? bytes.subarray(0, 5).toString() === "%PDF-" :
      ext === "doc" ? bytes.subarray(0, 8).toString("hex") === "d0cf11e0a1b11ae1" :
      bytes.subarray(0, 4).toString("hex") === "504b0304";
    if (!signatureOK) return bad("The CV file format does not match its extension.");
    const url = process.env.DATABASE_URL;
    if (!url) return bad("Submission service is not configured.", 503);
    // The client can submit stale or modified job IDs. Fail closed if Strapi is unavailable.
    let currentJob;
    try {
      const { data } = await getJobs();
      currentJob = data.find((job) => job.id === jobId);
    } catch {
      return bad("Unable to verify this vacancy. Please try again shortly.", 503);
    }
    if (!currentJob || !isOpen(currentJob, Date.now())) {
      return bad("This vacancy is no longer accepting applications.", 409);
    }
    const sql = neon(url);
    const [row] = await sql`
      INSERT INTO public.job_applications
      (job_id, job_title, full_name, email, phone, cover_note, privacy_consent, job_alerts, resume_name, resume_type, resume_data)
      VALUES (${currentJob.id}, ${currentJob.title}, ${name}, ${email}, ${phone}, ${coverNote || null}, ${consent}, ${alerts},
      ${resume.name.replace(/[\x00-\x1f\x7f]/g, "_").slice(0, 255)}, ${mimeTypes[ext]}, decode(${bytes.toString("base64")}, 'base64'))
      RETURNING id
    `;
    return NextResponse.json({ success: true, applicationId: row.id }, { status: 201 });
  } catch {
    // Do not log credentials, candidate details or resume contents.
    console.error("Job application insert failed.");
    return bad("Unable to save your application. Please try again.", 500);
  }
}
