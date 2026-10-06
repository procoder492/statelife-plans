type PlanHeroProps = {
  planName: string;
  planCode: string;
};

export function PlanHero({
  planName,
  planCode,
}: PlanHeroProps) {
  return (
    <section className="border-b border-[var(--border)] bg-[var(--background)]">
      <div className="mx-auto max-w-7xl px-5 pb-12 pt-8 sm:px-8 sm:pb-16 sm:pt-12 lg:px-10 lg:pb-20 lg:pt-16">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[var(--accent)]" />

            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
              State Life Plan
            </span>
          </div>

          <h1 className="mt-5 font-serif text-[clamp(2.5rem,6vw,5rem)] leading-[0.98] tracking-[-0.035em] text-[var(--foreground)]">
            {planName}
          </h1>

          <p className="mt-5 max-w-xl text-sm leading-7 text-[var(--muted-foreground)] sm:text-base">
            Select an available policy term to continue with your
            plan details.
          </p>

          <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--muted-foreground)]">
            {planCode}
          </p>
        </div>
      </div>
    </section>
  );
}