"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  ArrowRight,
  Lock,
  Percent,
  PiggyBank,
  ShieldCheck,
  Star,
} from "lucide-react";
import type { Plan, PlanVariant } from "@/lib/plans/types";

type PlanContinueProps = {
  plan: Plan;
  variant: PlanVariant | null;
};

const BENEFITS = [
  { icon: ShieldCheck, label: "Life protection" },
  { icon: PiggyBank, label: "Savings & maturity benefit" },
  { icon: Percent, label: "Flexible rider options" },
  { icon: Star, label: "Trusted by millions" },
];

export function PlanContinue({ plan, variant }: PlanContinueProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const years = variant?.term_years;
  const shortCode =
    variant && years ? `${plan.code} / ${years}` : variant?.display_name;

  const handleContinue = () => {
    if (!variant || loading) return;
    setLoading(true);

    const params = new URLSearchParams({ variant: variant.id });
    router.push(`/plans/${plan.slug}/quote?${params.toString()}`);
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 shadow-[0_18px_45px_-24px_rgba(24,35,30,0.35)] sm:p-7">
      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--muted-foreground)]">
        Selected plan
      </p>

      <h2 className="mt-2 font-serif text-3xl tracking-[-0.02em] text-[var(--card-foreground)]">
        {plan.name}
      </h2>

      {/* key changes with the selection, so animate on it */}
      <p
        key={variant?.id ?? "none"}
        className="mt-2 flex animate-[fadeUp_320ms_ease-out] items-center gap-2 text-sm text-[var(--muted-foreground)] motion-reduce:animate-none"
        aria-live="polite"
      >
        {variant ? (
          <>
            <span className="font-medium text-[var(--primary)]">
              {shortCode}
            </span>
            {years ? (
              <>
                <span aria-hidden="true">•</span>
                <span>{years} Years</span>
              </>
            ) : null}
          </>
        ) : (
          <span>No term selected</span>
        )}
      </p>

      <ul className="mt-6 space-y-3.5 border-t border-[var(--border)] pt-6">
        {BENEFITS.map(({ icon: Icon, label }) => (
          <li
            key={label}
            className="flex items-center gap-3 text-sm text-[var(--foreground)]"
          >
            <Icon
              size={17}
              strokeWidth={1.7}
              className="shrink-0 text-[var(--accent)]"
              aria-hidden="true"
            />
            {label}
          </li>
        ))}
      </ul>

      <div className="mt-7 border-t border-[var(--border)] pt-6">
        <button
          type="button"
          onClick={handleContinue}
          disabled={!variant || loading}
          className="group flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--primary)] px-5 py-4 font-serif text-base font-semibold text-[var(--primary-foreground)] shadow-[0_10px_24px_-12px_rgba(18,53,43,0.7)] transition duration-200 hover:bg-[var(--primary-hover)] hover:shadow-[0_14px_28px_-12px_rgba(18,53,43,0.75)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[var(--ring)]/30 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none motion-reduce:transition-none"
        >
          {loading ? "Preparing quote…" : "Build your quote"}
          {!loading && (
            <ArrowRight
              size={18}
              strokeWidth={2}
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transform-none"
            />
          )}
        </button>

        <p className="mt-3 text-center text-xs text-[var(--muted-foreground)]">
          {variant
            ? `Continue with ${shortCode}`
            : "Please select a policy term to continue."}
        </p>
      </div>

      <div className="mt-6 flex items-center justify-center gap-2 border-t border-[var(--border)] pt-5 text-[11px] text-[var(--muted-foreground)]">
        <Lock size={13} strokeWidth={1.8} aria-hidden="true" />
        <span>Secure</span>
        <span aria-hidden="true">•</span>
        <span>Official State Life Plan</span>
      </div>

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(4px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}