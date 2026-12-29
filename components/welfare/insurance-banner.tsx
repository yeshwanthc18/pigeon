import { ShieldCheck } from "lucide-react";

export function InsuranceBanner({ text }: { text: string }) {
  return (
    <div className="mt-6 flex flex-col gap-5 rounded-lg bg-[#101914] p-6 text-[#F5F2EC] sm:flex-row sm:items-center sm:p-8">
      <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#8A1538]">
        <ShieldCheck size={26} strokeWidth={1.5} aria-hidden />
      </span>
      <p className="max-w-2xl text-sm leading-7 text-[#F5F2EC]/80 sm:text-base sm:leading-8">
        {text}
      </p>
    </div>
  );
}
