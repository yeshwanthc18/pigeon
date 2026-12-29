import { Award } from "lucide-react";

export function RecognitionBanner({ text }: { text: string }) {
  return (
    <div className="relative mt-5 overflow-hidden rounded-[24px] bg-[#8A1538] p-6 text-white sm:p-9">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full border border-white/15"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-6 -top-6 h-44 w-44 rounded-full border border-white/15"
      />
      <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center">
        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white/15">
          <Award size={26} strokeWidth={1.5} aria-hidden />
        </span>
        <p className="max-w-3xl text-base leading-8 text-white/90 sm:text-lg">{text}</p>
      </div>
    </div>
  );
}
