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
      <div>
        <legend className="text-sm font-semibold text-[var(--foreground)]">
          Additional benefits
        </legend>

        <p className="mt-1 text-sm leading-6 text-[var(--muted-foreground)]">
          Select the additional benefits available with your
          selected policy.
        </p>
      </div>

      <div className="space-y-3">
        {riders.map((rider) => {
          const checked = selectedIds.includes(rider.id);

          return (
            <label
              key={rider.id}
              className={[
                "flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition",
                checked
                  ? "border-[var(--primary)] bg-[var(--secondary)]/30"
                  : "border-[var(--border)] bg-[var(--card)] hover:border-[var(--accent)]",
                disabled ? "cursor-not-allowed opacity-60" : "",
              ].join(" ")}
            >
              <input
                type="checkbox"
                checked={checked}
                disabled={disabled || rider.required}
                onChange={() => toggleRider(rider)}
                className="mt-1 size-4 shrink-0 accent-[var(--primary)]"
              />

              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-medium text-[var(--foreground)]">
                    {rider.name}
                  </span>

                  {rider.required && (
                    <span className="rounded-full bg-[var(--muted)] px-2 py-0.5 text-xs text-[var(--muted-foreground)]">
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
