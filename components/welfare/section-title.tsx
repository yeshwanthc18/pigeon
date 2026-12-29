type SectionTitleProps = {
  children: React.ReactNode;
  kicker?: string;
};

export function SectionTitle({ children, kicker }: SectionTitleProps) {
  return (
    <div>
      {kicker && (
        <p className="mb-4 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8A1538]">
          <span aria-hidden className="h-px w-7 bg-[#8A1538]/60" />
          {kicker}
        </p>
      )}
      <h2 className="font-display text-[clamp(1.9rem,3.6vw,3.2rem)] font-medium leading-[1.06] tracking-[-0.045em] text-balance">
        {children}
      </h2>
    </div>
  );
}
