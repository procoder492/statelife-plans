import type {
  Plan,
  PlanVariant,
  QuoteResult,
} from "@/lib/plans/types";

type QuoteSummaryProps = {
  plan: Plan;
  variant: PlanVariant;
  sumInsured?: number;
  result?: QuoteResult | null;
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
}: QuoteSummaryProps) {
  const amount = result?.sumInsured ?? sumInsured;

  return (
    <aside className="h-fit rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted-foreground)]">
        Quotation summary
      </p>

      <h2 className="mt-3 font-serif text-2xl text-[var(--foreground)]">
        {plan.name}
      </h2>

      <div className="mt-6 divide-y divide-[var(--border)] border-y border-[var(--border)]">
        <SummaryRow label="Plan code" value={plan.code} />

        <SummaryRow
          label="Selected variant"
          value={variant.display_name}
        />

        <SummaryRow
          label="Policy term"
          value={
            variant.term_years != null
              ? `${variant.term_years} years`
              : "Not specified"
          }
        />

        {amount != null && (
          <SummaryRow
            label="Sum insured"
            value={formatPKR(amount)}
          />
        )}
      </div>

      {result && (
        <div className="mt-6 space-y-4">
          <div>
            <p className="text-sm text-[var(--muted-foreground)]">
              Base premium
            </p>
            <p className="mt-1 text-base font-medium text-[var(--foreground)]">
              {formatPKR(result.basePremium)}
            </p>
          </div>

          <div>
            <p className="text-sm text-[var(--muted-foreground)]">
              Additional benefits
            </p>
            <p className="mt-1 text-base font-medium text-[var(--foreground)]">
              {formatPKR(result.riderPremium)}
            </p>
          </div>

          {result.riders.length > 0 && (
            <div className="space-y-2">
              {result.riders.map((rider) => (
                <div
                  key={rider.id}
                  className="flex justify-between gap-3 text-sm"
                >
                  <span className="text-[var(--muted-foreground)]">
                    {rider.name}
                  </span>

                  <span className="font-medium text-[var(--foreground)]">
                    {formatPKR(rider.premium)}
                  </span>
                </div>
              ))}
            </div>
          )}

          <div className="border-t border-[var(--border)] pt-4">
            <p className="text-sm text-[var(--muted-foreground)]">
              Total premium
            </p>

            <p className="mt-1 font-serif text-3xl text-[var(--primary)]">
              {formatPKR(result.totalPremium)}
            </p>
          </div>
        </div>
      )}

      <p className="mt-5 text-xs leading-5 text-[var(--muted-foreground)]">
        The selected variant determines the policy term. Final
        premiums depend on the applicable State Life rates and
        validated quotation details.
      </p>
    </aside>
  );
}

type SummaryRowProps = {
  label: string;
  value: string;
};

function SummaryRow({ label, value }: SummaryRowProps) {
  return (
    <div className="flex items-start justify-between gap-4 py-4">
      <span className="text-sm text-[var(--muted-foreground)]">
        {label}
      </span>

      <span className="text-right text-sm font-medium text-[var(--foreground)]">
        {value}
      </span>
    </div>
  );
}
