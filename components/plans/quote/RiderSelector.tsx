"use client";

import type { PlanRider } from "@/lib/plans/types";

type RiderSelectorProps = {
  riders: PlanRider[];
  selectedIds: string[];
  onChange: (ids: string[]) => void;
  disabled?: boolean;
};

export function RiderSelector({
  riders,
  selectedIds,
  onChange,
  disabled = false,
}: RiderSelectorProps) {
  if (riders.length === 0) {
    return null;
  }

  function toggleRider(rider: PlanRider) {
    if (rider.required || disabled) {
      return;
    }

    const isSelected = selectedIds.includes(rider.id);

    if (isSelected) {
      onChange(selectedIds.filter((id) => id !== rider.id));
    } else {
      onChange([...selectedIds, rider.id]);
    }
  }

  return (
    <fieldset className="space-y-4" disabled={disabled}>
      <legend className="sr-only">Additional benefits</legend>

      <p className="text-sm leading-6 text-[var(--muted-foreground)]">
        Select the additional benefits available with your selected policy.
      </p>

      <div className="space-y-3">
        {riders.map((rider) => {
          const checked = selectedIds.includes(rider.id);
          const locked = rider.required;

          return (
            <label
              key={rider.id}
              className={[
                "group flex items-start gap-4 rounded-[2px] border p-4 transition-all duration-200 has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-[var(--ring)]/20",
                locked || disabled
                  ? "cursor-not-allowed"
                  : "cursor-pointer hover:-translate-y-0.5 hover:shadow-sm active:scale-[0.995]",
                checked
                  ? "border-[var(--primary)] bg-[var(--secondary)]/40 ring-1 ring-[var(--primary)]"
                  : "border-[var(--border)] bg-[var(--card)] hover:border-[var(--accent)]",
                disabled ? "opacity-60" : "",
              ].join(" ")}
            >
              <input
                type="checkbox"
                checked={checked}
                disabled={disabled || locked}
                onChange={() => toggleRider(rider)}
                className="peer sr-only"
              />

              {/* Custom checkbox */}
              <span
                aria-hidden="true"
                className={[
                  "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md border-2 transition-all duration-200",
                  checked
                    ? "border-[var(--primary)] bg-[var(--primary)]"
                    : "border-[var(--muted-foreground)]/40 bg-[var(--card)] group-hover:border-[var(--accent)]",
                ].join(" ")}
              >
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={`transition-all duration-200 ${
                    checked ? "scale-100 opacity-100" : "scale-50 opacity-0"
                  }`}
                >
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
              </span>

              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-semibold text-[var(--foreground)]">
                    {rider.name}
                  </span>

                  {locked && (
                    <span className="rounded-full bg-[var(--muted)] px-2 py-0.5 text-[11px] font-medium text-[var(--muted-foreground)]">
                      Required
                    </span>
                  )}
                </span>

                {rider.description && (
                  <span className="mt-1 block text-sm leading-6 text-[var(--muted-foreground)]">
                    {rider.description}
                  </span>
                )}
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}