import type { Plan, PlanVariant, QuoteResult } from "@/lib/plans/types";

type QuoteSummaryProps = {
  plan: Plan;
  variant: PlanVariant;
  sumInsured?: number;
  result?: QuoteResult | null;
  isLoading?: boolean;
};

function formatPKR(value: number) {
  return new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: "PKR",
    maximumFractionDigits: 0,
  }).format(value);
}

export function QuoteSummary({
  plan,
  variant,
  sumInsured,
  result,
  isLoading = false,
}: QuoteSummaryProps) {
  const amount = result?.sumInsured ?? sumInsured;

  const benefits: { label: string; value: number }[] = result
    ? [
        { label: "ADB", value: result.adb },
        { label: "AIB", value: result.aib },
        { label: "FIB", value: result.fib },
      ].filter((b) => b.value > 0)
    : [];

  return (
    <aside className="h-fit overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--card)] shadow-xl shadow-black/[0.06]">
      {/* Header */}
      <div className="relative overflow-hidden bg-[var(--primary)] px-6 pb-6 pt-6 text-[var(--primary-foreground)]">
        <div
          aria-hidden="true"
          className="absolute -right-10 -top-10 size-40 rounded-full bg-white/10"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-16 right-10 size-32 rounded-full bg-white/5"
        />
        <p className="relative text-[11px] font-semibold uppercase tracking-[0.18em] opacity-75">
          Quotation summary
        </p>
        <h2 className="relative mt-2 font-serif text-2xl sm:text-3xl">
          {plan.name}
        </h2>
      </div>

      {/* Plan facts */}
      <div className="divide-y divide-[var(--border)] px-6">
        <SummaryRow label="Plan code" value={plan.code} />
        <SummaryRow label="Selected variant" value={variant.display_name} />
        <SummaryRow
          label="Policy term"
          value={
            variant.term_years != null
              ? `${variant.term_years} years`
              : "Not specified"
          }
        />
        {amount != null && (
          <SummaryRow label="Sum insured" value={formatPKR(amount)} highlight />
        )}
      </div>

      {/* Result states */}
      <div className="px-6 pb-6 pt-5">
        {isLoading ? (
          <div
            className="space-y-3"
            aria-live="polite"
            aria-label="Calculating quotation"
          >
            <div className="h-4 w-1/3 animate-pulse rounded bg-[var(--muted)]" />
            <div className="h-10 w-2/3 animate-pulse rounded bg-[var(--muted)]" />
            <div className="h-3 w-full animate-pulse rounded bg-[var(--muted)]" />
          </div>
        ) : result ? (
          <div key="result" className="ql-pop space-y-5" aria-live="polite">
            <div className="rounded-2xl bg-[var(--secondary)] px-5 py-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--muted-foreground)]">
                Annual premium
              </p>
              <p className="mt-2 font-serif text-3xl leading-tight text-[var(--primary)] sm:text-4xl">
                {formatPKR(result.annualPremium)}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <MiniStat label="Half-yearly" value={formatPKR(result.hlyPremium)} />
              <MiniStat label="Monthly" value={formatPKR(result.monthlySaving)} />
              <MiniStat label="Daily" value={formatPKR(result.dailySaving)} />
            </div>

            <div className="divide-y divide-[var(--border)] rounded-2xl border border-[var(--border)] px-4">
              <BreakdownRow
                label="Investment amount"
                value={formatPKR(result.investmentAmount)}
              />
              {benefits.map((b) => (
                <BreakdownRow
                  key={b.label}
                  label={b.label}
                  value={formatPKR(b.value)}
                />
              ))}
            </div>
          </div>
        ) : (
          <div
            key="empty"
            className="ql-fade-up rounded-2xl border border-dashed border-[var(--border)] bg-[var(--muted)]/30 px-5 py-6 text-center"
          >
            <div className="mx-auto mb-3 flex size-10 items-center justify-center rounded-full bg-[var(--secondary)] text-[var(--primary)]">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="5" y="3" width="14" height="18" rx="2" />
                <path d="M8 7h8M8 11h2M12 11h4M8 15h2M12 15h4" />
              </svg>
            </div>
            <p className="text-sm font-medium text-[var(--foreground)]">
              Your premium will appear here
            </p>
            <p className="mt-1 text-xs leading-5 text-[var(--muted-foreground)]">
              Fill in your details and generate the quotation.
            </p>
          </div>
        )}

        <p className="mt-5 text-xs leading-5 text-[var(--muted-foreground)]">
          The selected variant determines the policy term. Final premiums
          depend on the applicable State Life rates and validated quotation
          details.
        </p>
      </div>
    </aside>
  );
}

function SummaryRow({
  label,
  value,
  highlight = false,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div className="flex items-start justify-between gap-4 py-3.5">
      <span className="text-sm text-[var(--muted-foreground)]">{label}</span>
      <span
        className={`text-right text-sm font-medium ${
          highlight ? "text-[var(--primary)]" : "text-[var(--foreground)]"
        }`}
      >
        {value}
      </span>
    </div>
  );
}

function BreakdownRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4 py-3">
      <span className="text-sm text-[var(--muted-foreground)]">{label}</span>
      <span className="text-sm font-semibold text-[var(--foreground)]">
        {value}
      </span>
    </div>
  );
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0 rounded-xl border border-[var(--border)] px-2.5 py-3 text-center transition-colors hover:border-[var(--accent)]">
      <p className="text-[10px] font-semibold uppercase tracking-wider text-[var(--muted-foreground)]">
        {label}
      </p>
      <p className="mt-1 truncate text-xs font-semibold text-[var(--foreground)] sm:text-sm">
        {value}
      </p>
    </div>
  );
}