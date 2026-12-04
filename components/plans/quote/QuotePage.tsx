import type {
  Plan,
  PlanVariant,
  PlanRider,
} from "@/lib/plans/types";
import { QuoteForm } from "./QuoteForm";

/**
 * ────────────────────────────────────────────────────────────
 *  BACKGROUND IMAGE (temporary)
 *  Change this ONE line to swap the hero image.
 *  - Remote URL:  "https://images.unsplash.com/..."
 *  - Local file:  "/images/quote-bg.jpg"  (put it in /public/images)
 * ────────────────────────────────────────────────────────────
 */
const QUOTE_BG_IMAGE =
  "/bg.png";

type QuotePageProps = {
  plan: Plan;
  variant: PlanVariant;
  riders: PlanRider[];
};

export function QuotePage({ plan, variant, riders }: QuotePageProps) {
  return (
    <main className="min-h-screen bg-[var(--background)]">
      {/* Local animation helpers (respect reduced motion) */}
      <style>{`
        @keyframes ql-fade-up {
          from { opacity: 0; transform: translateY(14px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes ql-pop {
          from { opacity: 0; transform: scale(.96); }
          to   { opacity: 1; transform: scale(1); }
        }
        .ql-fade-up { animation: ql-fade-up .6s cubic-bezier(.22,1,.36,1) both; }
        .ql-pop     { animation: ql-pop .45s cubic-bezier(.22,1,.36,1) both; }
        .ql-d1 { animation-delay: .08s; }
        .ql-d2 { animation-delay: .16s; }
        .ql-d3 { animation-delay: .24s; }
        @media (prefers-reduced-motion: reduce) {
          .ql-fade-up, .ql-pop { animation: none !important; }
        }
      `}</style>

      {/* ───────── Hero with background image ───────── */}
      <header className="relative isolate overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-20 scale-105 bg-cover bg-center"
          style={{ backgroundImage: `url("${QUOTE_BG_IMAGE}")` }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 "
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 -z-10 h-24"
        />

        <div className="mx-auto max-w-6xl px-5 pb-28 pt-12 sm:px-8 sm:pb-32 sm:pt-16 lg:px-10 lg:pb-36 lg:pt-20">
          <div className="max-w-2xl">
            <p className="ql-fade-up mb-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] backdrop-blur">
              <span className="size-1.5 rounded-full bg-white/80" />
              Get your quotation
            </p>

            <h1 className="ql-fade-up ql-d1 font-serif text-4xl leading-[1.1]  sm:text-5xl lg:text-6xl">
              Tell us a little about yourself.
            </h1>

            <p className="ql-fade-up ql-d2 mt-5 max-w-xl text-sm leading-7  sm:text-base">
              Enter your details below to generate an indicative quotation for
              your selected State Life plan.
            </p>

            <div className="ql-fade-up ql-d3 mt-7 flex flex-wrap items-center gap-2.5 text-xs">
              <span className="rounded-full bg-white px-3 py-1.5 backdrop-blur">
                {plan.name}
              </span>
              <span className="rounded-full bg-white px-3 py-1.5 backdrop-blur">
                {variant.display_name}
              </span>
              {variant.term_years != null && (
                <span className="rounded-full bg-white px-3 py-1.5 backdrop-blur">
                  {variant.term_years}-year term
                </span>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* ───────── Form + summary (overlaps hero) ───────── */}
      <section className="relative z-10 mx-auto -mt-20 max-w-6xl px-5 pb-16 sm:-mt-24 sm:px-8 lg:-mt-28 lg:px-10 lg:pb-24">
        <QuoteForm plan={plan} variant={variant} riders={riders} />
      </section>
    </main>
  );
}