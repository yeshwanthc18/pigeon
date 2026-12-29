import Link from "next/link";
import { ArrowLeft } from "lucide-react";

type NoticePageProps = {
  eyebrow: string;
  title: string;
  body: string;
};

export function NoticePage({ eyebrow, title, body }: NoticePageProps) {
  return (
    <main className="flex min-h-svh flex-col bg-[#F5F2EC] text-[#101914]">
      <div className="container-pigeon flex flex-1 flex-col justify-center py-20 md:py-28">
        <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8A1538]">
          <span aria-hidden className="h-px w-7 bg-[#8A1538]/60" />
          {eyebrow}
        </p>
        <h1 className="mt-6 max-w-3xl font-display text-[clamp(2.2rem,5vw,4.2rem)] font-medium leading-[1.04] tracking-[-0.045em] text-balance">
          {title}
        </h1>
        <p className="mt-6 max-w-xl text-base leading-8 text-[#101914]/70">{body}</p>
        <Link
          href="/"
          className="group mt-10 inline-flex w-fit items-center gap-2 rounded-full bg-[#101914] px-6 py-3 text-sm font-medium text-[#F5F2EC] transition-colors duration-300 hover:bg-[#8A1538] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8A1538]"
        >
          <ArrowLeft
            size={16}
            aria-hidden
            className="transition-transform duration-300 group-hover:-translate-x-0.5"
          />
          Workers&apos; Welfare at Pigeon
        </Link>
      </div>
    </main>
  );
}
