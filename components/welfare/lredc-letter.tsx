import Image from "next/image";
import { Expand } from "lucide-react";

import { DrawnLetter } from "./drawn-letter";

type LredcLetterProps = {
  image?: string;
  onOpen: (trigger: HTMLButtonElement) => void;
};

/** Shows a scanned letter when one is supplied, otherwise a drawn stand-in. */
export function LredcLetter({ image, onOpen }: LredcLetterProps) {
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      aria-label="Open the LREDC letter of appreciation"
      onClick={(event) => onOpen(event.currentTarget)}
      className="group relative mx-auto block w-full max-w-[380px] cursor-zoom-in rounded-md text-left transition-transform duration-700 hover:-translate-y-1.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[#8A1538]"
    >
      {image ? (
        <Image
          src={image}
          alt="LREDC Letter of Appreciation, February 2015"
          width={760}
          height={1000}
          className="h-auto w-full -rotate-2 rounded-md shadow-[0_40px_80px_-40px_rgba(16,25,20,0.6)] transition-transform duration-700 group-hover:rotate-0"
        />
      ) : (
        <DrawnLetter />
      )}

      <span className="pointer-events-none absolute bottom-4 right-4 inline-flex translate-y-1 items-center gap-2 rounded-full bg-[#101914] px-4 py-2 text-xs font-medium text-[#F5F2EC] opacity-0 shadow-lg transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
        <Expand size={14} aria-hidden />
        Read the letter
      </span>
    </button>
  );
}
