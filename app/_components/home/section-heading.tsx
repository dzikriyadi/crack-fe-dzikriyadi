type SectionHeadingProps = {
  resultCount: number;
};

export function SectionHeading({ resultCount }: SectionHeadingProps) {
  return (
    <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div>
        <span className="mb-2 block text-[10px] font-bold uppercase tracking-[0.2em] text-primary">
          Available Now
        </span>
        <h3 className="text-2xl font-black tracking-normal lg:text-headline-lg">
          Recommended Events
        </h3>
      </div>
      <p className="text-sm font-bold text-primary">
        {resultCount} result{resultCount === 1 ? "" : "s"}
      </p>
    </div>
  );
}
