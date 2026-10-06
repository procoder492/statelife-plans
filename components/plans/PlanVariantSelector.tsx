"use client";

import { useId, useState } from "react";
import { Check, ChevronDown, ShieldCheck } from "lucide-react";
import type { PlanVariant } from "@/lib/plans/types";

type PlanVariantSelectorProps = {
  variants: PlanVariant[];
  onSelect?: (variant: PlanVariant) => void;
};

export function PlanVariantSelector({
  variants,
  onSelect,
}: PlanVariantSelectorProps) {
  const selectId = useId();

  const [selectedId, setSelectedId] = useState(
    variants[0]?.id ?? ""
  );

  if (variants.length === 0) {
    return (
      <section className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 sm:p-8">
        <div className="flex items-start gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--muted)] text-[var(--muted-foreground)]">
            <ShieldCheck size={18} strokeWidth={1.7} />
          </div>

          <div>
            <h2 className="font-serif text-xl text-[var(--foreground)]">
              No policy terms available
            </h2>

            <p className="mt-2 text-sm leading-6 text-[var(--muted-foreground)]">
              There are currently no active terms available for
              this plan.
            </p>
          </div>
        </div>
      </section>
    );
  }

  const selectedVariant =
    variants.find((variant) => variant.id === selectedId) ??
    variants[0];

  function handleChange(id: string) {
    setSelectedId(id);

    const variant = variants.find(
      (item) => item.id === id
    );

    if (variant) {
      onSelect?.(variant);
    }
  }

  /*
   * ONE VARIANT
   *
   * No dropdown.
   */
  if (variants.length === 1) {
    const variant = variants[0];

    return (
      <section className="space-y-5">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
            Policy term
          </p>

          <h2 className="mt-2 font-serif text-2xl tracking-[-0.02em] text-[var(--foreground)] sm:text-3xl">
            Available term
          </h2>
        </div>

        <div className="relative overflow-hidden rounded-2xl border border-[var(--primary)] bg-[var(--card)]">
          <div className="absolute left-0 top-0 h-full w-1 bg-[var(--accent)]" />

          <div className="flex items-center justify-between gap-5 p-5 sm:p-7">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.15em] text-[var(--muted-foreground)]">
                Policy duration
              </p>

              <p className="mt-2 font-serif text-3xl tracking-[-0.025em] text-[var(--primary)] sm:text-4xl">
                {variant.display_name}
              </p>
            </div>

            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--secondary)] text-[var(--primary)]">
              <Check size={18} strokeWidth={2.2} />
            </div>
          </div>
        </div>
      </section>
    );
  }

  /*
   * MULTIPLE VARIANTS
   *
   * Dropdown.
   */
  return (
    <section className="space-y-5">
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
          Policy term
        </p>

        <h2 className="mt-2 font-serif text-2xl tracking-[-0.02em] text-[var(--foreground)] sm:text-3xl">
          Choose your term
        </h2>

        <p className="mt-2 max-w-xl text-sm leading-6 text-[var(--muted-foreground)]">
          Select from the policy durations currently available
          for this plan.
        </p>
      </div>

      <div>
        <label
          htmlFor={selectId}
          className="mb-2.5 block text-sm font-medium text-[var(--foreground)]"
        >
          Policy duration
        </label>

        <div className="relative">
          <select
            id={selectId}
            value={selectedVariant.id}
            onChange={(event) =>
              handleChange(event.target.value)
            }
            className="h-14 w-full appearance-none rounded-xl border border-[var(--input)] bg-[var(--card)] px-4 pr-12 text-sm font-medium text-[var(--foreground)] outline-none transition duration-200 hover:border-[var(--muted-foreground)] focus:border-[var(--accent)] focus:ring-4 focus:ring-[var(--ring)]/10"
          >
            {variants.map((variant) => (
              <option key={variant.id} value={variant.id}>
                {variant.display_name}
              </option>
            ))}
          </select>

          <ChevronDown
            aria-hidden="true"
            size={19}
            strokeWidth={1.8}
            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)]"
          />
        </div>
      </div>

      <div className="flex items-start gap-3 rounded-xl border border-[var(--border)] bg-[var(--card)] px-4 py-3.5">
        <ShieldCheck
          size={18}
          strokeWidth={1.7}
          className="mt-0.5 shrink-0 text-[var(--primary)]"
        />

        <p className="text-xs leading-5 text-[var(--muted-foreground)]">
          Only active policy terms available for this plan are
          shown.
        </p>
      </div>
    </section>
  );
}