"use client";

import { useState } from "react";
import { ShieldCheck, Star, Users } from "lucide-react";
import type { Plan, PlanVariant } from "@/lib/plans/types";
import { PlanHero } from "./PlanHero";
import { PlanVariantSelector } from "./PlanVariantSelector";
import { PlanContinue } from "./PlanContinue";

type PlanPageProps = {
  plan: Plan;
  variants: PlanVariant[];
};

const TRUST = [
  {
    icon: ShieldCheck,
    title: "Over 50 years",
    text: "of trusted service in Pakistan",
  },
  {
    icon: Users,
    title: "Millions of lives",
    text: "protected across the country",
  },
  {
    icon: Star,
    title: "A legacy of trust",
    text: "for a stronger tomorrow",
  },
];

export function PlanPage({ plan, variants }: PlanPageProps) {
  const [selectedVariant, setSelectedVariant] = useState<PlanVariant | null>(
    variants[0] ?? null
  );

  return (
    <main className="min-h-screen bg-[var(--background)]">
      <PlanHero planName={plan.name} planCode={plan.code} />

      <section className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14 lg:px-10 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-16">
          <div>
            <PlanVariantSelector
              variants={variants}
              planCode={plan.code}
              selectedId={selectedVariant?.id}
              onSelect={setSelectedVariant}
            />

            <ul className="mt-10 grid gap-5 border-t border-[var(--border)] pt-8 sm:grid-cols-3">
              {TRUST.map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex items-start gap-3">
                  <Icon
                    size={26}
                    strokeWidth={1.4}
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-[var(--accent)]"
                  />
                  <p className="text-xs leading-5 text-[var(--muted-foreground)]">
                    <span className="block text-sm font-medium text-[var(--foreground)]">
                      {title}
                    </span>
                    {text}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <aside className="lg:pt-1">
            <div className="lg:sticky lg:top-28">
              <PlanContinue plan={plan} variant={selectedVariant} />
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}