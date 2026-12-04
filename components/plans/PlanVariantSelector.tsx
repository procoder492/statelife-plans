"use client";

import { useRef, useState } from "react";
import { Check, Landmark, ShieldCheck } from "lucide-react";
import type { PlanVariant } from "@/lib/plans/types";

type PlanVariantSelectorProps = {
  variants: PlanVariant[];
  /** Controlled selection. If omitted, the component manages its own state. */
  selectedId?: string;
  /** Shown as "03 / 10" on each card. */
  planCode?: string;
  onSelect?: (variant: PlanVariant) => void;
};

function describe(index: number, total: number) {
  if (total === 1) return "The policy term currently available for this plan.";
  if (index === 0) return "Shorter term, steady growth.";
  if (index === total - 1) return "Greater maturity value for your future.";
  return "Balanced protection and savings.";
}

export function PlanVariantSelector({
  variants,
  selectedId,
  planCode,
  onSelect,
}: PlanVariantSelectorProps) {
  const [internalId, setInternalId] = useState(variants[0]?.id ?? "");
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);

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
              There are currently no active terms available for this plan.
            </p>
          </div>
        </div>
      </section>
    );
  }

  const activeId = selectedId ?? internalId;
  const activeIndex = Math.max(
    0,
    variants.findIndex((v) => v.id === activeId)
  );

  function choose(index: number, focus = false) {
    const variant = variants[index];
    if (!variant) return;
    setInternalId(variant.id);
    onSelect?.(variant);
    if (focus) itemRefs.current[index]?.focus();
  }

  function onKeyDown(event: React.KeyboardEvent) {
    const last = variants.length - 1;
    let next = activeIndex;

    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown":
        next = activeIndex === last ? 0 : activeIndex + 1;
        break;
      case "ArrowLeft":
      case "ArrowUp":
        next = activeIndex === 0 ? last : activeIndex - 1;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = last;
        break;
      default:
        return;
    }
    event.preventDefault();
    choose(next, true);
  }

  const headingId = "variant-heading";

  return (
    <section className="space-y-6" aria-labelledby={headingId}>
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
          Select your term
        </p>
        <h2
          id={headingId}
          className="mt-2 font-serif text-3xl tracking-[-0.02em] text-[var(--foreground)] sm:text-4xl"
        >
          Choose your term
        </h2>
        <p className="mt-2 max-w-xl text-sm leading-6 text-[var(--muted-foreground)] sm:text-base">
          Select from the available policy durations for this plan.
        </p>
      </div>

      <div
        role="radiogroup"
        aria-labelledby={headingId}
        onKeyDown={onKeyDown}
        className="grid gap-3 sm:grid-cols-3 sm:gap-4"
      >
        {variants.map((variant, index) => {
          const selected = index === activeIndex;
          const years = variant.term_years;
          const code = planCode && years ? `${planCode} / ${years}` : null;

          return (
            <button
              key={variant.id}
              ref={(el) => {
                itemRefs.current[index] = el;
              }}
              type="button"
              role="radio"
              aria-checked={selected}
              tabIndex={selected ? 0 : -1}
              onClick={() => choose(index)}
              className={[
                "group relative flex min-h-[116px] w-full items-stretch gap-4 overflow-hidden rounded-2xl border p-4 text-left",
                "transition-all duration-300 ease-out motion-reduce:transition-none",
                "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[var(--ring)]/25",
                "active:scale-[0.985] sm:min-h-[200px] sm:flex-col sm:justify-between sm:p-5",
                selected
                  ? "border-[var(--accent)] bg-[var(--primary)] text-[var(--primary-foreground)] shadow-[0_18px_40px_-18px_rgba(18,53,43,0.65)] sm:-translate-y-1"
                  : "border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] hover:-translate-y-0.5 hover:border-[var(--accent)]/60 hover:shadow-[0_14px_30px_-20px_rgba(24,35,30,0.35)]",
              ].join(" ")}
            >
              {/* mobile icon */}
              <Landmark
                aria-hidden="true"
                strokeWidth={1.3}
                className={`h-9 w-9 shrink-0 self-center transition-colors duration-300 sm:hidden ${
                  selected ? "text-[var(--accent)]" : "text-[var(--primary)]/70"
                }`}
              />

              <div className="min-w-0 flex-1">
                {code && (
                  <p
                    className={`text-[11px] font-semibold uppercase tracking-[0.16em] ${
                      selected
                        ? "text-[var(--primary-foreground)]/70"
                        : "text-[var(--muted-foreground)]"
                    }`}
                  >
                    {code}
                  </p>
                )}
                <p className="mt-1 font-serif text-2xl tracking-[-0.02em] sm:mt-3 sm:text-3xl">
                  {years ? `${years} years` : variant.display_name}
                </p>
                <p
                  className={`mt-1.5 text-sm leading-5 ${
                    selected
                      ? "text-[var(--primary-foreground)]/85"
                      : "text-[var(--muted-foreground)]"
                  }`}
                >
                  {describe(index, variants.length)}
                </p>
              </div>

              {/* desktop icon */}
              <Landmark
                aria-hidden="true"
                strokeWidth={1.2}
                className={`hidden h-10 w-10 transition-all duration-300 sm:block ${
                  selected
                    ? "text-[var(--accent)]"
                    : "text-[var(--primary)]/60 group-hover:text-[var(--accent)]"
                }`}
              />

              {/* radio indicator */}
              <span
                aria-hidden="true"
                className={`absolute right-4 top-4 flex h-6 w-6 items-center justify-center rounded-full border transition-all duration-300 ${
                  selected
                    ? "scale-100 border-[var(--accent)] bg-[var(--accent)] text-[var(--primary)]"
                    : "border-[var(--border)] bg-transparent text-transparent group-hover:border-[var(--accent)]"
                }`}
              >
                <Check size={14} strokeWidth={3} />
              </span>
            </button>
          );
        })}
      </div>

      <div className="flex items-start gap-3 rounded-xl border border-[var(--border)] bg-[var(--muted)]/60 px-4 py-3.5">
        <ShieldCheck
          size={18}
          strokeWidth={1.7}
          className="mt-0.5 shrink-0 text-[var(--primary)]"
        />
        <p className="text-xs leading-5 text-[var(--muted-foreground)] sm:text-sm">
          All term options come with the same core benefits and flexible rider
          options for added protection. Only active terms are shown.
        </p>
      </div>
    </section>
  );
}