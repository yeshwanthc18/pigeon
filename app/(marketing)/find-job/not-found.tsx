import Link from "next/link";
export default function VacancyNotFound() {
  return <section className="container-pigeon py-24 text-[#142019]"><h1 className="font-display text-3xl font-medium">This vacancy is no longer available.</h1><p className="mt-4 text-sm leading-7">It may have expired, been paused or removed from the current openings.</p><Link href="/find-job" className="mt-6 inline-flex bg-[#8A1538] px-5 py-3 text-sm text-white">Browse current openings</Link></section>;
}
