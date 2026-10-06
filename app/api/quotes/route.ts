import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
// import type { QuoteResult } from "@/lib/plans/types";

const requestSchema = z.object({
  variantId: z.string().uuid(),

  name: z
    .string()
    .trim()
    .min(2)
    .max(100),

  age: z
    .number()
    .int()
    .min(18)
    .max(100),

  sumInsured: z
    .number()
    .positive()
    .max(999999999999),

  riderIds: z
    .array(z.string().uuid())
    .default([]),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const parsed = requestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Invalid quotation details.",
        },
        { status: 400 }
      );
    }

    const {
      variantId,
      name,
      age,
      sumInsured,
      riderIds,
    } = parsed.data;

    const supabase = await createClient();

    /*
     * 1. Load variant
     */
    const { data: variant, error: variantError } =
      await supabase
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
        .eq("active", true)
        .maybeSingle();

    if (variantError || !variant) {
      return NextResponse.json(
        {
          error: "Selected policy variant is not available.",
        },
        { status: 404 }
      );
    }

    if (!variant.term_years) {
      return NextResponse.json(
        {
          error: "This policy variant does not have a valid term.",
        },
        { status: 400 }
      );
    }

    /*
     * 2. Load parent plan
     */
    const { data: plan, error: planError } =
      await supabase
        .from("plans")
        .select(`
          id,
          code,
          name,
          active
        `)
        .eq("id", variant.plans_id)
        .eq("active", true)
        .maybeSingle();

    if (planError || !plan) {
      return NextResponse.json(
        {
          error: "Selected plan is not available.",
        },
        { status: 404 }
      );
    }

    /*
     * 3. Load currently effective rate table
     */
    const now = new Date().toISOString();

    const { data: rateTable, error: rateTableError } =
      await supabase
        .from("rate_tables")
        .select(`
          id,
          plan_variant_id,
          version,
          effective_from,
          effective_to,
          status
        `)
        .eq("plan_variant_id", variant.id)
        .eq("status", "active")
        .lte("effective_from", now)
        .or(
          `effective_to.is.null,effective_to.gt.${now}`
        )
        .order("version", {
          ascending: false,
        })
        .limit(1)
        .maybeSingle();

    if (rateTableError || !rateTable) {
      return NextResponse.json(
        {
          error:
            "A current premium rate is not available for this plan.",
        },
        { status: 422 }
      );
    }

    /*
     * 4. Find age rate
     */
    const { data: baseRate, error: baseRateError } =
      await supabase
        .from("rate_entries")
        .select(`
          id,
          age,
          rate_value
        `)
        .eq("rate_table_id", rateTable.id)
        .eq("age", age)
        .maybeSingle();

    if (baseRateError || !baseRate) {
      return NextResponse.json(
        {
          error:
            "A premium rate is not available for the entered age.",
        },
        { status: 422 }
      );
    }

    /*
     * IMPORTANT:
     *
     * The exact meaning of rate_value must be confirmed
     * against your State Life rate table.
     *
     * For now we do not invent the formula.
     *
     * Replace this calculation once the rate-table
     * convention is confirmed.
     */
    const basePremium = calculateBasePremium(
      sumInsured,
      Number(baseRate.rate_value)
    );

    /*
     * 5. Validate requested riders against this variant
     */
    const {
      data: allowedRiders,
      error: allowedRidersError,
    } = await supabase
      .from("plan_variant_riders")
      .select(`
        rider_id,
        required,
        active
      `)
      .eq("plan_variant_id", variant.id)
      .eq("active", true);

    if (allowedRidersError) {
      return NextResponse.json(
        {
          error: "Unable to load available benefits.",
        },
        { status: 500 }
      );
    }

    const allowedRiderIds = new Set(
      (allowedRiders ?? []).map(
        (rider) => rider.rider_id
      )
    );

    const invalidRider = riderIds.some(
      (riderId) => !allowedRiderIds.has(riderId)
    );

    if (invalidRider) {
      return NextResponse.json(
        {
          error:
            "One or more selected benefits are not available for this plan.",
        },
        { status: 400 }
      );
    }

    /*
     * 6. Required riders
     */
    const requiredRiderIds = (allowedRiders ?? [])
      .filter((rider) => rider.required)
      .map((rider) => rider.rider_id);

    const missingRequiredRider = requiredRiderIds.some(
      (riderId) => !riderIds.includes(riderId)
    );

    if (missingRequiredRider) {
      return NextResponse.json(
        {
          error:
            "A required benefit has not been selected.",
        },
        { status: 400 }
      );
    }

    /*
     * Rider calculation will be added after the rider
     * rate convention is confirmed.
     */
    const riderPremium = 0;

    const totalPremium =
      basePremium + riderPremium;

    // const result: QuoteResult = {
    //   plan: {
    //     id: plan.id,
    //     code: plan.code,
    //     name: plan.name,
    //   },

    //   variant: {
    //     id: variant.id,
    //     code: variant.code,
    //     displayName: variant.display_name,
    //     termYears: variant.term_years,
    //   },

    //   applicant: {
    //     name,
    //     age,
    //   },

    //   sumInsured,

    //   basePremium,
    //   riderPremium,
    //   totalPremium,

    //   riders: [],
    // };

    // return NextResponse.json(result);
  } catch {
    return NextResponse.json(
      {
        error:
          "Unable to generate quotation. Please try again.",
      },
      { status: 500 }
    );
  }
}

/**
 * IMPORTANT:
 *
 * Do not change this formula blindly.
 *
 * Your actual State Life rate table needs to tell us
 * whether rate_value means:
 *
 * - premium per Rs. 1,000 sum assured
 * - premium per Rs. 100,000
 * - annual rate percentage
 * - something else
 *
 * Once your actual rate data is provided, this function
 * will contain the exact calculation.
 */
function calculateBasePremium(
  sumInsured: number,
  rateValue: number
): number {
  return Math.round(
    (sumInsured / 1000) * rateValue
  );
}