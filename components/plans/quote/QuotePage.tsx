import type {
  Plan,
  PlanVariant,
  PlanRider,
} from "@/lib/plans/types";
import { QuoteForm } from "./QuoteForm";

type QuotePageProps = {
  plan: Plan;
  variant: PlanVariant;
  riders: PlanRider[];
};

export function QuotePage({
  plan,
  variant,
  riders,
}: QuotePageProps) {
  return (
    <main className="min-h-screen bg-[var(--background)]">
      <section className="mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-14 lg:px-10 lg:py-16">
        <div className="mb-10 max-w-2xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
            Get your quotation
          </p>

          <h1 className="font-serif text-4xl leading-tight text-[var(--foreground)] sm:text-5xl">
            Tell us a little about yourself.
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-7 text-[var(--muted-foreground)] sm:text-base">
            Enter your details below to generate an indicative
            quotation for your selected State Life plan.
          </p>
        </div>

        <QuoteForm
          plan={plan}
          variant={variant}
          riders={riders}
        />
      </section>
    </main>
  );
}