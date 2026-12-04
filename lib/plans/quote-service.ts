import { createClient } from "@/lib/supabase/server";
import { calculatePremium, type PremiumCalculation } from "./calculator";
import type { Plan, PlanVariant, QuoteInput } from "./types";

export type BuiltQuote = {
  plan: Pick<Plan, "id" | "code" | "name">;
  variant: Pick<
    PlanVariant,
    "id" | "code" | "display_name" | "term_years"
  >;
  applicant: { name: string; age: number };
  sumInsured: number;
  calculation: PremiumCalculation;
};

type AllowedRider = {
  rider_id: string;
  required: boolean;
  riders: {
    id: string;
    code: string;
    name: string;
    description: string | null;
    active: boolean;
  } | null;
};

type RiderRate = {
  rider_id: string;
  rate_value: number | null;
};

export async function buildQuote(
  input: QuoteInput,
): Promise<
  | { ok: true; data: BuiltQuote }
  | { ok: false; status: number; error: string }
> {
  const supabase = await createClient();
  const { variantId, name, age, sumInsured, riderIds } = input;

  // 1. Variant
  const { data: variant, error: variantError } = await supabase
    .from("plan_variants")
    .select("id, plans_id, code, display_name, term_years, active")
    .eq("id", variantId)
    .eq("active", true)
    .maybeSingle();

  if (variantError || !variant) {
    return { ok: false, status: 404, error: "Selected policy variant is not available." };
  }
  if (variant.term_years == null) {
    return { ok: false, status: 400, error: "This policy variant does not have a valid term." };
  }

  // 2. Plan
  const { data: plan, error: planError } = await supabase
    .from("plans")
    .select("id, code, name, active")
    .eq("id", variant.plans_id)
    .eq("active", true)
    .maybeSingle();

  if (planError || !plan) {
    return { ok: false, status: 404, error: "Selected plan is not available." };
  }

  // 3. Active rate table
  const now = new Date().toISOString();
  const { data: rateTable, error: rateTableError } = await supabase
    .from("rate_tables")
    .select("id, version, effective_from, effective_to")
    .eq("plan_variant_id", variant.id)
    .eq("status", "active")
    .lte("effective_from", now)
    .or(`effective_to.is.null,effective_to.gt.${now}`)
    .order("version", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (rateTableError || !rateTable) {
    return {
      ok: false,
      status: 422,
      error: "A current premium rate is not available for this plan.",
    };
  }

  // 4. Base rate entry
  const { data: baseRate, error: baseRateError } = await supabase
    .from("rate_entries")
    .select("age, rate_value")
    .eq("rate_table_id", rateTable.id)
    .eq("age", age)
    .maybeSingle();

  if (baseRateError || !baseRate) {
    return {
      ok: false,
      status: 422,
      error: "A premium rate is not available for the entered age.",
    };
  }

  // 5. Allowed riders for this variant
  const { data: allowedRaw, error: allowedError } = await supabase
    .from("plan_variant_riders")
    .select(
      `
        rider_id,
        required,
        riders ( id, code, name, description, active )
      `,
    )
    .eq("plan_variant_id", variant.id)
    .eq("active", true);

  if (allowedError) {
    return { ok: false, status: 500, error: "Unable to load available benefits." };
  }

  const allowed = (allowedRaw ?? []) as unknown as AllowedRider[];
  const allowedMap = new Map(allowed.map((r) => [r.rider_id, r]));

  for (const rid of riderIds) {
    if (!allowedMap.has(rid)) {
      return {
        ok: false,
        status: 400,
        error: "One or more selected benefits are not available for this plan.",
      };
    }
  }

  for (const a of allowed) {
    if (a.required && !riderIds.includes(a.rider_id)) {
      return { ok: false, status: 400, error: "A required benefit has not been selected." };
    }
  }

  // 6. Rider rate entries (only for riders we actually selected)
  const effectiveRiderIds = new Set(
    allowed
      .filter((a) => a.required || riderIds.includes(a.rider_id))
      .map((a) => a.rider_id),
  );

  const rateByRiderId = new Map<string, number>();

  if (effectiveRiderIds.size > 0) {
    const { data: riderTables, error: riderTablesError } = await supabase
      .from("rider_rate_tables")
      .select("id, rider_id, version, effective_from, effective_to")
      .eq("plan_variant_id", variant.id)
      .eq("status", "active")
      .lte("effective_from", now)
      .or(`effective_to.is.null,effective_to.gt.${now}`)
      .in("rider_id", Array.from(effectiveRiderIds));

    if (riderTablesError) {
      return { ok: false, status: 500, error: "Unable to load benefit rates." };
    }

    // Keep only latest version per rider
    const latestByRider = new Map<string, { id: string; version: number }>();
    for (const t of riderTables ?? []) {
      const prev = latestByRider.get(t.rider_id);
      if (!prev || t.version > prev.version) {
        latestByRider.set(t.rider_id, { id: t.id, version: t.version });
      }
    }

    if (latestByRider.size > 0) {
      const tableIds = Array.from(latestByRider.values()).map((v) => v.id);
      const { data: entries, error: entriesError } = await supabase
        .from("rider_rate_entries")
        .select("rider_rate_table_id, age, rate_value")
        .in("rider_rate_table_id", tableIds)
        .eq("age", age);

      if (entriesError) {
        return { ok: false, status: 500, error: "Unable to load benefit rates." };
      }

      const tableIdToRider = new Map(
        Array.from(latestByRider.entries()).map(([rid, v]) => [v.id, rid]),
      );

      for (const e of entries ?? []) {
        const rid = tableIdToRider.get(e.rider_rate_table_id);
        if (rid && e.rate_value != null) {
          rateByRiderId.set(rid, Number(e.rate_value));
        }
      }
    }
  }

  // 7. Build rider inputs
  const riderInputs = Array.from(effectiveRiderIds).map((rid) => {
    const a = allowedMap.get(rid);
    const rider = a?.riders ?? null;
    return {
      id: rid,
      code: rider?.code ?? "",
      name: rider?.name ?? "",
      required: a?.required ?? false,
      ratePerThousand: rateByRiderId.get(rid),
    };
  });

  // 8. Calculate
  const calculation = calculatePremium({
    age,
    sumInsured,
    baseRate: Number(baseRate.rate_value),
    riders: riderInputs,
    isManualHLY: input.isManualHLY,
    manualHLY: input.manualHLY,
  });

  return {
    ok: true,
    data: {
      plan: { id: plan.id, code: plan.code, name: plan.name },
      variant: {
        id: variant.id,
        code: variant.code,
        display_name: variant.display_name,
        term_years: variant.term_years,
      },
      applicant: { name, age },
      sumInsured,
      calculation,
    },
  };
}