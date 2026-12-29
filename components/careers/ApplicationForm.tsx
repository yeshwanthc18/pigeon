"use client";

import { useRef, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CheckCircle2, UploadCloud } from "lucide-react";

type Props = { jobId: string; jobTitle: string };
const MAX_BYTES = 4 * 1024 * 1024;

export default function ApplicationForm({ jobId, jobTitle }: Props) {
  const [file, setFile] = useState<File | null>(null);
  const [reference, setReference] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);
  const inFlight = useRef(false);

  function handleFileChange(selected: File | undefined) {
    setError("");
    if (!selected) { setFile(null); return; }
    if (!/\.(pdf|doc|docx)$/i.test(selected.name) || selected.size === 0 || selected.size > MAX_BYTES) {
      setError("Please upload a PDF, DOC or DOCX file of 4 MB or less.");
      setFile(null);
      if (fileRef.current) fileRef.current.value = "";
      return;
    }
    setFile(selected);
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (inFlight.current) return;
    setError("");
    if (!file) { setError("Please attach your CV or resume before submitting."); return; }
    const data = new FormData(e.currentTarget);
    // Send the job ID to the server, never render it as a field or confirmation reference.
    data.set("jobId", jobId);
    data.set("jobTitle", jobTitle);
    data.set("resume", file);
    inFlight.current = true;
    setSubmitting(true);
    try {
      const response = await fetch("/api/job-applications", { method: "POST", body: data });
      const result = await response.json().catch(() => null);
      if (!response.ok || !result?.success || typeof result.applicationId !== "string") {
        throw new Error(result?.message || "Unable to submit your application. Please try again.");
      }
      setReference(result.applicationId);
      setFile(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to submit your application.");
    } finally {
      inFlight.current = false;
      setSubmitting(false);
    }
  }

  if (reference) return (
    <div className="border border-[#142019]/10 bg-white p-8 md:p-12">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#8A1538]/10 text-[#8A1538]"><CheckCircle2 size={28} /></div>
      <span className="mt-8 block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8A1538]">Application received</span>
      <h2 className="mt-4 font-display text-3xl font-medium md:text-4xl">Thank you for your interest.</h2>
      <p className="mt-5 max-w-xl text-sm leading-7 text-[#142019]/60">Your application has been submitted successfully. Our recruitment team will contact you if your profile matches the position.</p>
      <div className="mt-8 border border-[#142019]/10 bg-[#F5F2EC] p-5">
        <p className="text-[9px] font-semibold uppercase tracking-[0.15em] text-[#142019]/45">Application reference</p>
        <p className="mt-2 break-all text-sm font-semibold">{reference}</p>
        <p className="mt-1 text-xs text-[#142019]/55">{jobTitle}</p>
      </div>
      <Link href="/find-job" className="mt-8 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.13em] text-[#8A1538]"><ArrowLeft size={15} />Back to job listings</Link>
    </div>
  );

  return (
    <form onSubmit={handleSubmit} className="border border-[#142019]/10 bg-white p-6 md:p-9" aria-busy={submitting}>
      <div className="mb-8 border-b border-[#142019]/10 pb-6">
        <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8A1538]">Candidate information</span>
        <h2 className="mt-3 font-display text-2xl font-medium md:text-3xl">Your application</h2>
        <p className="mt-2 text-xs leading-6 text-[#142019]/50">Complete the details below to apply for this position.</p>
      </div>
      <fieldset disabled={submitting} className="min-w-0 border-0 p-0">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Full name *"><input name="name" required maxLength={150} autoComplete="name" placeholder="Your full name" className="form-input" /></Field>
          <Field label="Email address *"><input name="email" type="email" required maxLength={254} autoComplete="email" placeholder="you@example.com" className="form-input" /></Field>
          <Field label="Phone number *"><input name="phone" type="tel" required maxLength={50} autoComplete="tel" placeholder="+974 XXXXXXXX" className="form-input" /></Field>
          <Field label="Position applied for"><input value={jobTitle} readOnly className="form-input cursor-not-allowed bg-[#F5F2EC]" /></Field>
        </div>
        <div className="mt-8">
          <label className="mb-3 block text-[10px] font-semibold uppercase tracking-[0.15em] text-[#142019]/65">CV / Resume <span className="text-[#8A1538]">*</span></label>
          <button type="button" onClick={() => fileRef.current?.click()} className="flex min-h-32 w-full flex-col items-center justify-center border border-dashed border-[#142019]/25 bg-[#F5F2EC]/60 px-5 py-6 text-center transition hover:border-[#8A1538] hover:bg-[#8A1538]/[0.03]">
            <UploadCloud size={23} className="text-[#8A1538]" />
            <span className="mt-3 max-w-full break-all text-xs font-semibold">{file ? file.name : "Choose your CV or resume"}</span>
            <span className="mt-2 text-[10px] text-[#142019]/45">PDF, DOC or DOCX · Maximum 4 MB</span>
          </button>
          <input ref={fileRef} type="file" accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" className="hidden" onChange={(e) => handleFileChange(e.target.files?.[0])} />
          {file && <button type="button" onClick={() => { setFile(null); if (fileRef.current) fileRef.current.value = ""; }} className="mt-2 text-xs text-[#8A1538] underline">Remove file</button>}
        </div>
        <div className="mt-8"><Field label="Cover note (optional)"><textarea name="coverNote" rows={5} maxLength={2000} placeholder="Tell us briefly about your experience and interest in this position..." className="form-input min-h-32 resize-y py-3" /></Field></div>
        <div className="mt-8 space-y-5 border-t border-[#142019]/10 pt-7">
          <label className="flex items-start gap-3 text-xs leading-6 text-[#142019]/65">
            <input type="checkbox" name="privacyConsent" required className="mt-1 h-4 w-4 shrink-0 accent-[#8A1538]" />
            <span>I consent to Pigeon Engineering processing my personal information and CV for recruitment purposes in accordance with its applicable privacy notice. I understand that my information will be handled for the stated recruitment purpose and applicable retention period.<span className="text-[#8A1538]"> *</span></span>
          </label>
          <label className="flex items-start gap-3 text-xs leading-6 text-[#142019]/65"><input type="checkbox" name="jobAlerts" className="mt-1 h-4 w-4 shrink-0 accent-[#8A1538]" /><span>I would also like to receive notifications about future job opportunities at Pigeon Engineering. I can unsubscribe at any time.</span></label>
        </div>
      </fieldset>
      {error && <p role="alert" className="mt-6 border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700">{error}</p>}
      <button type="submit" disabled={submitting} className="mt-8 flex min-h-[52px] w-full items-center justify-between bg-[#8A1538] px-6 py-4 text-[10px] font-semibold uppercase tracking-[0.15em] text-white transition hover:bg-[#A52A4D] disabled:cursor-wait disabled:opacity-60">{submitting ? "Submitting application..." : "Submit application"}<ArrowUpRight size={17} /></button>
      <p className="mt-4 text-center text-[10px] leading-5 text-[#142019]/40">Fields marked with * are required.</p>
    </form>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return <label className="block"><span className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#142019]/65">{label}</span>{children}</label>;
}
