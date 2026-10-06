"use client";

import { useRouter } from "next/navigation";
import type { Plan, PlanVariant } from "@/lib/plans/types";

type PlanContinueProps = {
  plan: Plan;
  variant: PlanVariant | null;
};

export function PlanContinue({
  plan,
  variant,
}: PlanContinueProps) {
  const router = useRouter();

  const handleContinue = () => {
    if (!variant) return;

    const params = new URLSearchParams({
      variant: variant.id,
    });

    router.push(`/plans/${plan.slug}/quote?${params.toString()}`);
  };

  return (
    <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 shadow-[0_10px_35px_rgba(24,35,30,0.06)]">
      <div className="mb-6">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted-foreground)]">
          Selected plan
        </p>

        <h2 className="font-serif text-2xl text-[var(--card-foreground)]">
          {plan.name}
        </h2>

        {variant && (
          <p className="mt-2 text-sm text-[var(--muted-foreground)]">
            {variant.display_name}
            {variant.term_years
              ? ` · ${variant.term_years} Years`
              : ""}
          </p>
        )}
      </div>

      <button
        type="button"
        onClick={handleContinue}
        disabled={!variant}
        className="flex w-full items-center justify-center rounded-xl bg-[var(--primary)] px-5 py-3.5 text-sm font-semibold text-[var(--primary-foreground)] transition hover:bg-[var(--primary-hover)] disabled:cursor-not-allowed disabled:opacity-50"
      >
        Continue
        <span className="ml-2" aria-hidden="true">
          →
        </span>
      </button>

      {!variant && (
        <p className="mt-3 text-center text-xs text-[var(--muted-foreground)]">
          Please select a policy term to continue.
        </p>
      )}
    </div>
  );
}