"use client";
import Link from "next/link";
export default function RecruitmentError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <section className="container-pigeon py-24 text-[#142019]"><h1 className="font-display text-3xl font-medium">Unable to load this vacancy</h1><p className="mt-4 max-w-lg text-sm leading-7">The recruitment service may be temporarily unavailable. Please try again.</p><button type="button" onClick={reset} className="mt-6 bg-[#8A1538] px-5 py-3 text-sm text-white">Try again</button><Link href="/find-job" className="ml-5 text-sm text-[#8A1538] underline">All vacancies</Link></section>;
}
