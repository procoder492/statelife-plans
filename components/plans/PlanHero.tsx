import { Landmark, Leaf, ShieldCheck } from "lucide-react";

type PlanHeroProps = {
  planName: string;
  planCode: string;
};

const HIGHLIGHTS = [
  { icon: ShieldCheck, label: "Life Protection" },
  { icon: Leaf, label: "Savings Growth" },
  { icon: Landmark, label: "Secure Tomorrow" },
];

export function PlanHero({ planName, planCode }: PlanHeroProps) {
  return (
    <header className="relative overflow-hidden border-b border-[var(--border)] bg-[var(--background)]">
      {/* soft gold sun, decorative */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 top-6 h-56 w-56 rounded-full bg-[var(--accent)]/15 blur-2xl sm:right-24 sm:h-72 sm:w-72"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-5 py-10 sm:px-8 sm:py-14 lg:grid-cols-[1fr_auto] lg:px-10 lg:py-16">
        <div>
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="h-px w-8 bg-[var(--accent)] sm:w-12"
            />
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
              State Life Plan
            </p>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
            <h1 className="font-serif text-5xl tracking-[-0.03em] text-[var(--foreground)] sm:text-6xl lg:text-7xl">
              {planName}
            </h1>
            <span className="rounded-full bg-[var(--muted)] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--primary)]">
              Plan {planCode}
            </span>
          </div>

          <p className="mt-5 max-w-md font-serif text-lg leading-7 text-[var(--primary)]/90 sm:text-xl sm:leading-8">
            Build your future with a plan that offers financial security and
            long-term savings.
          </p>

          <ul className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            {HIGHLIGHTS.map(({ icon: Icon, label }, i) => (
              <li
                key={label}
                className={`flex items-center gap-2.5 text-sm text-[var(--foreground)] ${
                  i > 0 ? "sm:border-l sm:border-[var(--border)] sm:pl-6" : ""
                }`}
              >
                <Icon
                  size={18}
                  strokeWidth={1.6}
                  aria-hidden="true"
                  className="text-[var(--primary)]"
                />
                {label}
              </li>
            ))}
          </ul>
        </div>

        {/* plan number mark, replaces the illustration until you add one */}
        <div
          aria-hidden="true"
          className="hidden items-center gap-5 pr-6 lg:flex"
        >
          <div className="h-32 w-px bg-[var(--accent)]/60" />
          <span className="font-serif text-7xl text-[var(--accent)]">
            {planCode}
          </span>
        </div>
      </div>
    </header>
  );
}