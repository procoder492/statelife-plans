import { createClient } from "@/lib/supabase/server";
import type {
  Plan,
  PlanVariant,
  PlanWithVariants,
  PlanRider,
} from "./types";

/**
 * Get one active plan and its active variants by slug.
 * Used by: /plans/[slug]
 */
export async function getPlanBySlug(
  slug: string
): Promise<PlanWithVariants | null> {
  const supabase = await createClient();

  const { data: plan, error: planError } = await supabase
    .from("plans")
    .select(`
      id,
      code,
      name,
      slug,
      active,
      created_at,
      updated_at
    `)
    .eq("slug", slug)
    .eq("active", true)
    .maybeSingle();

  if (planError) {
    console.error("getPlanBySlug plan error:", planError);
    return null;
  }

  if (!plan) {
    return null;
  }

  const { data: variants, error: variantsError } = await supabase
    .from("plan_variants")
    .select(`
      id,
      plans_id,
      code,
      display_name,
      term_years,
      active
    `)
    .eq("plans_id", plan.id)
    .eq("active", true)
    .order("term_years", {
      ascending: true,
      nullsFirst: false,
    });

  if (variantsError) {
    console.error("getPlanBySlug variants error:", variantsError);
    return null;
  }

  return {
    plan: plan as Plan,
    variants: (variants ?? []) as PlanVariant[],
  };
}

/**
 * Get an active plan, its selected active variant,
 * and the riders configured for that variant.
 * Used by: /plans/[slug]/quote
 */
export async function getQuotePlan(
  slug: string,
  variantId: string
): Promise<{
  plan: Plan;
  variant: PlanVariant;
  riders: PlanRider[];
} | null> {
  const supabase = await createClient();

  // 1. Find the active plan.
  const { data: plan, error: planError } = await supabase
    .from("plans")
    .select(`
      id,
      code,
      name,
      slug,
      active,
      created_at,
      updated_at
    `)
    .eq("slug", slug)
    .eq("active", true)
    .maybeSingle();

  if (planError) {
    console.error("getQuotePlan plan error:", planError);
    return null;
  }

  if (!plan) {
    return null;
  }

  // 2. Verify the selected variant belongs to this plan.
  const { data: variant, error: variantError } = await supabase
    .from("plan_variants")
    .select(`
      id,
      plans_id,
      code,
      display_name,
      term_years,
      active
    `)
    .eq("id", variantId)
    .eq("plans_id", plan.id)
    .eq("active", true)
    .maybeSingle();

  if (variantError) {
    console.error("getQuotePlan variant error:", variantError);
    return null;
  }

  if (!variant) {
    return null;
  }

  // 3. Load available riders.
  type RiderRow = {
    id: string;
    plan_variant_id: string;
    rider_id: string;
    required: boolean;
    active: boolean;
    riders:
      | {
          id: string;
          code: string;
          name: string;
          description: string | null;
          active: boolean;
        }
      | {
          id: string;
          code: string;
          name: string;
          description: string | null;
          active: boolean;
        }[]
      | null;
  };

  const { data: rawRiderRows, error: riderError } = await supabase
    .from("plan_variant_riders")
    .select(`
      id,
      plan_variant_id,
      rider_id,
      required,
      active,
      riders (
        id,
        code,
        name,
        description,
        active
      )
    `)
    .eq("plan_variant_id", variant.id)
    .eq("active", true);

  if (riderError) {
    console.error("getQuotePlan riders error:", riderError);
    return null;
  }

  // Supabase's inferred relationship type can be `never`
  // if your generated Database types are missing this relationship.
  const riderRows = (rawRiderRows ?? []) as unknown as RiderRow[];

  const riders: PlanRider[] = riderRows.flatMap((row) => {
    const rider = Array.isArray(row.riders)
      ? row.riders[0]
      : row.riders;

    if (!rider || !rider.active) {
      return [];
    }

    return [
      {
        id: rider.id,
        code: rider.code,
        name: rider.name,
        description: rider.description,
        required: row.required,
      },
    ];
  });

  return {
    plan: plan as Plan,
    variant: variant as PlanVariant,
    riders,
  };
}