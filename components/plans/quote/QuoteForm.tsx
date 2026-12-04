"use client";

import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";

import { RiderSelector } from "./RiderSelector";
import { QuoteSummary } from "./QuoteSummary";
import { DownloadProposalButton } from "./DownloadProposalButton";

import type {
  Plan,
  PlanVariant,
  PlanRider,
  QuoteResult,
} from "@/lib/plans/types";

import { quoteSchema, type QuoteFormValues } from "@/lib/plans/validation";

type QuoteFormProps = {
  plan: Plan;
  variant: PlanVariant;
  riders: PlanRider[];
};

const inputClass =
  "peer w-full min-h-12 rounded-xl border border-[varinput)] bg-[var(--card)] py-3.5 pl-12 pr-4 text-sm text-[var(--foreground)] outline-none transition-all duration-200 placeholder:text-[var(--muted-foreground)]/70 hover:border-[var(--accent)] focus:border-[var(--ring)] focus:ring-1 focus:ring-[var(--ring)]/10 aria-[invalid=true]:border-[var(--danger)] aria-[invalid=true]:ring-[var(--danger)]/10";

function formatPKR(value: number) {
  return new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: "PKR",
    maximumFractionDigits: 0,
  }).format(value);
}

/* ───────── Small inline icons ───────── */

const iconProps = {
  width: 18,
  height: 18,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

const UserIcon = () => (
  <svg {...iconProps}>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21c0-4 3.6-7 8-7s8 3 8 7" />
  </svg>
);

const CalendarIcon = () => (
  <svg {...iconProps}>
    <rect x="3" y="5" width="18" height="16" rx="3" />
    <path d="M8 3v4M16 3v4M3 10h18" />
  </svg>
);

const CoinsIcon = () => (
  <svg {...iconProps}>
    <circle cx="12" cy="12" r="9" />
    <path d="M14.5 9.2c-.6-.8-1.5-1.2-2.5-1.2-1.4 0-2.5.8-2.5 2s1.1 1.7 2.5 2 2.5.8 2.5 2-1.1 2-2.5 2c-1 0-1.9-.4-2.5-1.2M12 6.5V8m0 8v1.5" />
  </svg>
);

const LockIcon = () => (
  <svg
    {...iconProps}
    width={14}
    height={14}
  >
    <rect x="4" y="11" width="16" height="10" rx="2" />
    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
  </svg>
);

/* ───────── Field wrapper ───────── */

function Field({
  id,
  label,
  icon,
  error,
  hint,
  children,
}: {
  id: string;
  label: string;
  icon: React.ReactNode;
  error?: string;
  hint?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="min-w-0">
      <label
        htmlFor={id}
        className="mb-2 block text-sm font-medium text-[var(--foreground)]"
      >
        {label}
      </label>

      <div className="relative">
        {children}

        {/* Fixed icon column keeps icons perfectly aligned on mobile */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 flex w-12 items-center justify-center text-[var(--muted-foreground)] transition-colors duration-200 peer-focus:text-[var(--primary)]"
        >
          {icon}
        </span>
      </div>

      {error ? (
        <p
          id={`${id}-error`}
          role="alert"
          className="ql-fade-up mt-2 text-xs leading-5 text-[var(--danger)]"
        >
          {error}
        </p>
      ) : hint ? (
        <p className="mt-2 text-xs leading-5 text-[var(--muted-foreground)]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

function SectionTitle({
  step,
  title,
}: {
  step: number;
  title: string;
}) {
  return (
    <div className="mb-5 flex min-w-0 items-center gap-3">
      <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[var(--primary)] text-xs font-semibold text-[var(--primary-foreground)]">
        {step}
      </span>

      <h3 className="min-w-0 text-sm font-semibold uppercase tracking-[0.12em] text-[var(--foreground)]">
        {title}
      </h3>

      <span className="h-px min-w-0 flex-1 bg-[var(--border)]" />
    </div>
  );
}

export function QuoteForm({
  plan,
  variant,
  riders,
}: QuoteFormProps) {
  const [result, setResult] = useState<QuoteResult | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [maturityWithBonus, setMaturityWithBonus] =
    useState<4 | 5>(4);

  const summaryRef = useRef<HTMLDivElement>(null);

  const [lastPayload, setLastPayload] = useState<{
    variantId: string;
    name: string;
    age: number;
    sumInsured: number;
    riderIds: string[];
  } | null>(null);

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
  const watchedName = watch("name");
  const watchedAge = watch("age");

  const validSum =
    typeof currentSumInsured === "number" &&
      Number.isFinite(currentSumInsured) &&
      currentSumInsured > 0
      ? currentSumInsured
      : undefined;

  /* ───────── Progress ───────── */

  const filled = [
    Boolean(watchedName?.trim()),
    typeof watchedAge === "number" &&
    Number.isFinite(watchedAge),
    validSum !== undefined,
  ].filter(Boolean).length;

  const progress = Math.round((filled / 3) * 100);

  /* ───────── Scroll quotation into view on mobile ───────── */

  useEffect(() => {
    if (!result) return;

    if (
      window.matchMedia("(max-width: 1023px)").matches
    ) {
      summaryRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [result]);

  /* ───────── Submit ───────── */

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

      setLastPayload({
        variantId: variant.id,
        name: parsed.data.name,
        age: parsed.data.age,
        sumInsured: parsed.data.sumInsured,
        riderIds: parsed.data.riderIds,
      });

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

      const data: unknown = await response
        .json()
        .catch(() => null);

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
    <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-8">
      <form
        noValidate
        onSubmit={handleSubmit(onSubmit)}
        className="ql-fade-up ql-d1 min-w-0 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)] shadow-xl shadow-black/[0.06] sm:rounded-3xl"
      >
        {/* ───────── Header + progress ───────── */}

        <div className="border-b border-[var(--border)] px-4 pb-5 pt-6 sm:px-8 sm:pt-8">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <h2 className="font-serif text-2xl text-[var(--foreground)] sm:text-3xl">
                Your details
              </h2>

              <p className="mt-2 text-sm leading-6 text-[var(--muted-foreground)]">
                Enter your details to calculate an indicative quotation.
              </p>
            </div>

            <span className="shrink-0 rounded-full bg-[var(--secondary)] px-3 py-1 text-xs font-semibold tabular-nums text-[var(--primary)]">
              {filled}/3
            </span>
          </div>

          <div
            className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-[var(--muted)]"
            role="progressbar"
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Form completion"
          >
            <div
              className="h-full rounded-full bg-[var(--primary)] transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="space-y-8 px-4 py-6 sm:space-y-9 sm:px-8 sm:py-9">
          {/* ───────── 1 — Personal ───────── */}

          <section>
            <SectionTitle
              step={1}
              title="Personal information"
            />

            <div className="grid min-w-0 gap-5 sm:grid-cols-2">
              <div className="min-w-0 sm:col-span-2">
                <Field
                  id="name"
                  label="Full name"
                  icon={<UserIcon />}
                  error={errors.name?.message}
                >
                  <input
                    id="name"
                    type="text"
                    autoComplete="name"
                    maxLength={100}
                    placeholder="Enter your full name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={
                      errors.name
                        ? "name-error"
                        : undefined
                    }
                    {...register("name")}
                    className={inputClass}
                  />
                </Field>
              </div>

              <Field
                id="age"
                label="Age"
                icon={<CalendarIcon />}
                error={errors.age?.message}
                hint="Between 18 and 100 years"
              >
                <input
                  id="age"
                  type="number"
                  min={18}
                  max={100}
                  step={1}
                  inputMode="numeric"
                  placeholder="Enter your age"
                  aria-invalid={Boolean(errors.age)}
                  aria-describedby={
                    errors.age
                      ? "age-error"
                      : undefined
                  }
                  {...register("age", {
                    setValueAs: (value) =>
                      value === "" || value == null
                        ? undefined
                        : Number(value),
                  })}
                  className={inputClass}
                />
              </Field>

              <Field
                id="sumInsured"
                label="Sum insured (PKR)"
                icon={<CoinsIcon />}
                error={errors.sumInsured?.message}
                hint={
                  validSum ? (
                    <span className="font-medium text-[var(--primary)]">
                      {formatPKR(validSum)}
                    </span>
                  ) : (
                    "Total cover amount in rupees"
                  )
                }
              >
                <input
                  id="sumInsured"
                  type="number"
                  min={1}
                  step={1}
                  inputMode="numeric"
                  placeholder="Enter sum insured"
                  aria-invalid={Boolean(
                    errors.sumInsured,
                  )}
                  aria-describedby={
                    errors.sumInsured
                      ? "sumInsured-error"
                      : undefined
                  }
                  {...register("sumInsured", {
                    setValueAs: (value) =>
                      value === "" || value == null
                        ? undefined
                        : Number(value),
                  })}
                  className={inputClass}
                />
              </Field>
            </div>
          </section>

          {/* ───────── 2 — Benefits ───────── */}

          {riders.length > 0 && (
            <section>
              <SectionTitle
                step={2}
                title="Additional benefits"
              />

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
            </section>
          )}

          {/* ───────── 3 — Maturity ───────── */}

          <section>
            <SectionTitle
              step={riders.length > 0 ? 3 : 2}
              title="Maturity with bonus"
            />

            <fieldset disabled={isSubmitting}>
              <legend className="sr-only">
                Maturity with Bonus
              </legend>

              <div className="grid grid-cols-2 gap-3">
                {([4, 5] as const).map((value) => {
                  const active = maturityWithBonus === value;

                  return (
                    <label
                      key={value}
                      className={`flex min-h-14 cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 py-3 text-sm font-semibold ${active
                          ? "border-[var(--primary)] bg-[var(--secondary)] text-[var(--primary)]"
                          : "border-[var(--border)] bg-[var(--card)] text-[var(--foreground)]"
                        }`}
                    >
                      <input
                        type="radio"
                        name="maturityWithBonus"
                        value={value}
                        checked={active}
                        onChange={() => setMaturityWithBonus(value)}
                        className="h-4 w-4 accent-[var(--primary)]"
                      />

                      <span className="text-base tabular-nums sm:text-lg">
                        {value}
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
          </section>

          {/* ───────── Server error ───────── */}

          {serverError && (
            <div
              role="alert"
              className="ql-pop flex items-start gap-3 rounded-xl border border-[var(--danger)]/20 bg-[var(--danger)]/5 px-4 py-3 text-sm leading-6 text-[var(--danger)]"
            >
              <svg
                {...iconProps}
                className="mt-0.5 shrink-0"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M12 8v5M12 16.5v.01" />
              </svg>

              <span>{serverError}</span>
            </div>
          )}

          {/* ───────── Submit ───────── */}

          <div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="group flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--primary)] px-5 py-4 text-sm font-semibold text-[var(--primary-foreground)] shadow-lg shadow-[var(--primary)]/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--primary-hover)] hover:shadow-xl hover:shadow-[var(--primary)]/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring)] active:translate-y-0 active:scale-[0.99] disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60 disabled:shadow-none"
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
                <>
                  Generate quotation

                  <span
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </>
              )}
            </button>

            <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-xs leading-5 text-[var(--muted-foreground)]">
              <LockIcon />

              <span>
                This quotation is indicative and subject to
                the applicable policy terms and official
                premium rates.
              </span>
            </p>
          </div>
        </div>
      </form>

      {/* ───────── Plan and quotation summary ───────── */}

      <div
        ref={summaryRef}
        className="ql-fade-up ql-d2 min-w-0 scroll-mt-6 lg:sticky lg:top-8"
      >
        <QuoteSummary
          plan={plan}
          variant={variant}
          sumInsured={validSum}
          result={result}
          isLoading={isSubmitting}
        />

        {lastPayload && result && (
          <div className="ql-pop mt-4">
            <DownloadProposalButton
              payload={lastPayload}
            />
          </div>
        )}
      </div>
    </div>
  );
}
