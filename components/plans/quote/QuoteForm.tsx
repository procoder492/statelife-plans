"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";

import { RiderSelector } from "./RiderSelector";
import { QuoteSummary } from "./QuoteSummary";


import type {
  Plan,
  PlanVariant,
  PlanRider,
  QuoteResult,
} from "@/lib/plans/types";

import {
  quoteSchema,
  type QuoteFormValues,
} from "@/lib/plans/validation";

type QuoteFormProps = {
  plan: Plan;
  variant: PlanVariant;
  riders: PlanRider[];
};

export function QuoteForm({
  plan,
  variant,
  riders,
}: QuoteFormProps) {
  const [result, setResult] = useState<QuoteResult | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [maturityWithBonus, setMaturityWithBonus] = useState<4 | 5>(4);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<QuoteFormValues>({
    defaultValues: {
      name: "",
      age: undefined,
      sumInsured: undefined,
      riderIds: riders
        .filter((rider) => rider.required)
        .map((rider) => rider.id),
    },
  });

  const selectedRiderIds = watch("riderIds") ?? [];
  const currentSumInsured = watch("sumInsured");

  const onSubmit = async (values: QuoteFormValues) => {
    setIsSubmitting(true);
    setServerError(null);
    setResult(null);

    try {
      const parsed = quoteSchema.safeParse(values);

      if (!parsed.success) {
        setServerError(
          parsed.error.issues[0]?.message ??
          "Please check your information.",
        );
        return;
      }

      const response = await fetch("/api/quotes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          variantId: variant.id,
          ...parsed.data,
        }),
      });

      const data: unknown = await response.json().catch(() => null);

      if (!response.ok) {
        const message =
          typeof data === "object" &&
            data !== null &&
            "error" in data &&
            typeof data.error === "string"
            ? data.error
            : "Unable to generate quotation. Please try again.";

        setServerError(message);
        return;
      }

      if (
        typeof data !== "object" ||
        data === null ||
        !("totalPremium" in data) ||
        typeof data.totalPremium !== "number" ||
        !Number.isFinite(data.totalPremium) ||
        data.totalPremium < 0
      ) {
        setServerError(
          "The quotation response was invalid. Please try again.",
        );
        return;
      }

      setResult(data as QuoteResult);
    } catch {
      setServerError(
        "Unable to connect to the server. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
      <form
        noValidate
        onSubmit={handleSubmit(onSubmit)}
        className="min-w-0 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-8"
      >
        <div className="mb-8">
          <h2 className="font-serif text-2xl text-[var(--foreground)]">
            Your details
          </h2>

          <p className="mt-2 text-sm leading-6 text-[var(--muted-foreground)]">
            Enter your details to calculate an indicative quotation.
          </p>
        </div>

        <div className="space-y-6">
          {/* Full name */}
          <div>
            <label
              htmlFor="name"
              className="mb-2 block text-sm font-medium text-[var(--foreground)]"
            >
              Full name
            </label>

            <input
              id="name"
              type="text"
              autoComplete="name"
              maxLength={100}
              placeholder="Enter your full name"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "name-error" : undefined}
              {...register("name")}
              className="w-full rounded-xl border border-[var(--input)] bg-[var(--card)] px-4 py-3 text-sm text-[var(--foreground)] outline-none transition placeholder:text-[var(--muted-foreground)] focus:border-[var(--ring)] focus:ring-2 focus:ring-[var(--ring)]/15 aria-[invalid=true]:border-[var(--danger)]"
            />

            {errors.name && (
              <p
                id="name-error"
                role="alert"
                className="mt-2 text-xs text-[var(--danger)]"
              >
                {errors.name.message}
              </p>
            )}
          </div>

          {/* Age */}
          <div>
            <label
              htmlFor="age"
              className="mb-2 block text-sm font-medium text-[var(--foreground)]"
            >
              Age
            </label>

            <input
              id="age"
              type="number"
              min={18}
              max={100}
              step={1}
              inputMode="numeric"
              placeholder="Enter your age"
              aria-invalid={Boolean(errors.age)}
              aria-describedby={errors.age ? "age-error" : undefined}
              {...register("age", {
                setValueAs: (value) =>
                  value === "" || value == null
                    ? undefined
                    : Number(value),
              })}
              className="w-full rounded-xl border border-[var(--input)] bg-[var(--card)] px-4 py-3 text-sm text-[var(--foreground)] outline-none transition placeholder:text-[var(--muted-foreground)] focus:border-[var(--ring)] focus:ring-2 focus:ring-[var(--ring)]/15 aria-[invalid=true]:border-[var(--danger)]"
            />

            {errors.age && (
              <p
                id="age-error"
                role="alert"
                className="mt-2 text-xs text-[var(--danger)]"
              >
                {errors.age.message}
              </p>
            )}
          </div>

          {/* Sum insured */}
          <div>
            <label
              htmlFor="sumInsured"
              className="mb-2 block text-sm font-medium text-[var(--foreground)]"
            >
              Sum insured (PKR)
            </label>

            <input
              id="sumInsured"
              type="number"
              min={1}
              step={1}
              inputMode="numeric"
              placeholder="Enter sum insured"
              aria-invalid={Boolean(errors.sumInsured)}
              aria-describedby={
                errors.sumInsured ? "sum-insured-error" : undefined
              }
              {...register("sumInsured", {
                setValueAs: (value) =>
                  value === "" || value == null
                    ? undefined
                    : Number(value),
              })}
              className="w-full rounded-xl border border-[var(--input)] bg-[var(--card)] px-4 py-3 text-sm text-[var(--foreground)] outline-none transition placeholder:text-[var(--muted-foreground)] focus:border-[var(--ring)] focus:ring-2 focus:ring-[var(--ring)]/15 aria-[invalid=true]:border-[var(--danger)]"
            />

            {errors.sumInsured && (
              <p
                id="sum-insured-error"
                role="alert"
                className="mt-2 text-xs text-[var(--danger)]"
              >
                {errors.sumInsured.message}
              </p>
            )}
          </div>

          {/* Additional benefits */}
          <RiderSelector
            riders={riders}
            selectedIds={selectedRiderIds}
            onChange={(ids) => {
              setValue("riderIds", ids, {
                shouldDirty: true,
                shouldValidate: true,
              });

              setResult(null);
              setServerError(null);
            }}
            disabled={isSubmitting}
          />

          {/* Maturity with Bonus */}
          <div className="space-y-3">
            <label
              htmlFor="maturityWithBonus"
              className="block text-sm font-medium text-[var(--foreground)]"
            >
              Maturity with Bonus
            </label>

            <div className="grid grid-cols-2 gap-3">
              {[4, 5].map((value) => (
                <label
                  key={value}
                  className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl border px-4 py-4 text-sm font-semibold transition ${maturityWithBonus === value
                      ? "border-[var(--primary)] bg-[var(--secondary)] text-[var(--primary)] ring-1 ring-[var(--primary)]"
                      : "border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] hover:border-[var(--accent)]"
                    }`}
                >
                  <input
                    type="radio"
                    name="maturityWithBonus"
                    value={value}
                    checked={maturityWithBonus === value}
                    onChange={() => setMaturityWithBonus(value)}
                    disabled={isSubmitting}
                    className="accent-[var(--primary)]"
                  />

                  {value}
                </label>
              ))}
            </div>
          </div>

        </div>

        {serverError && (
          <div
            role="alert"
            className="mt-6 rounded-xl border border-[var(--danger)]/20 bg-[var(--danger)]/5 px-4 py-3 text-sm leading-6 text-[var(--danger)]"
          >
            {serverError}
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--primary)] px-5 py-3.5 text-sm font-semibold text-[var(--primary-foreground)] transition hover:bg-[var(--primary-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring)] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? (
            <>
              <span
                aria-hidden="true"
                className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
              />
              Generating quotation...
            </>
          ) : (
            "Generate quotation →"
          )}
        </button>

        <p className="mt-4 text-center text-xs leading-5 text-[var(--muted-foreground)]">
          This quotation is indicative and subject to the applicable
          policy terms and official premium rates.
        </p>
      </form>

      {/* Plan and quotation summary */}
      <div className="min-w-0 lg:sticky lg:top-28">
        <QuoteSummary
          plan={plan}
          variant={variant}
          sumInsured={
            typeof currentSumInsured === "number" &&
              Number.isFinite(currentSumInsured) &&
              currentSumInsured > 0
              ? currentSumInsured
              : undefined
          }
          result={result}
        />
      </div>
    </div>
  );
}

