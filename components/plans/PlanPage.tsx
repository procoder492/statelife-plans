"use client";

import { useState } from "react";
import type { Plan, PlanVariant } from "@/lib/plans/types";
import { PlanHero } from "./PlanHero";
import { PlanVariantSelector } from "./PlanVariantSelector";
import { PlanContinue } from "./PlanContinue";

type PlanPageProps = {
  plan: Plan;
  variants: PlanVariant[];
};

export function PlanPage({
  plan,
  variants,
}: PlanPageProps) {
  const [selectedVariant, setSelectedVariant] =
    useState<PlanVariant | null>(variants[0] ?? null);

  return (
    <main className="min-h-screen bg-[var(--background)]">
      <PlanHero
        planName={plan.name}
        planCode={plan.code}
      />

      <section className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14 lg:px-10 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-20">
          <div className="max-w-2xl">
            <PlanVariantSelector
              variants={variants}
              onSelect={setSelectedVariant}
            />
          </div>

          <aside className="lg:pt-1">
            <div className="lg:sticky lg:top-28">
              <PlanContinue
                plan={plan}
                variant={selectedVariant}
              />
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}