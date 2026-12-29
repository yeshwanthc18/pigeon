type ForumVisitorsPanelProps = {
  visitors: string[];
  years: string[];
  text: string;
};

export function ForumVisitorsPanel({ visitors, years, text }: ForumVisitorsPanelProps) {
  return (
    <div className="mt-5 rounded-[24px] bg-[#101914] p-6 text-[#F5F2EC] sm:p-9">
      <div className="flex flex-wrap items-center gap-2">
        {visitors.map((visitor) => (
          <span
            key={visitor}
            className="rounded-full border border-white/20 px-3.5 py-1.5 text-xs font-medium text-[#F5F2EC]"
          >
            {visitor}
          </span>
        ))}
        <span className="ml-auto flex gap-1.5">
          {years.map((year) => (
            <span
              key={year}
              className="rounded-full bg-[#8A1538] px-3.5 py-1.5 text-xs font-semibold text-white"
            >
              {year}
            </span>
          ))}
        </span>
      </div>

      <p className="mt-5 max-w-3xl text-sm leading-7 text-[#F5F2EC]/75 sm:text-base sm:leading-8">
        {text}
      </p>
    </div>
  );
}
