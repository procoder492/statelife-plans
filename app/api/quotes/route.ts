import { NextResponse } from "next/server";
import { z } from "zod";
import { buildQuote } from "@/lib/plans/quote-service";
import type { QuoteResult } from "@/lib/plans/types";

const requestSchema = z.object({
  variantId: z.string().uuid(),
  name: z.string().trim().min(2).max(100),
  age: z.number().int().min(18).max(100),
  sumInsured: z.number().positive().max(999_999_999_999),
  riderIds: z.array(z.string().uuid()).default([]),
  isManualHLY: z.boolean().optional(),
  manualHLY: z.number().nonnegative().optional(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = requestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid quotation details." },
        { status: 400 },
      );
    }

    const built = await buildQuote(parsed.data);
    if (!built.ok) {
      return NextResponse.json({ error: built.error }, { status: built.status });
    }

    const { plan, variant, applicant, sumInsured, calculation } = built.data;

    const result: QuoteResult = {
      plan,
      variant: {
        id: variant.id,
        code: variant.code,
        displayName: variant.display_name,
        termYears: variant.term_years,
      },
      applicant,
      sumInsured,

      baseRate: calculation.baseRate,
      adjustedRate: calculation.adjustedRate,

      investmentAmount: calculation.investmentAmount,
      adb: calculation.adb,
      aib: calculation.aib,
      fib: calculation.fib,

      fibPercentage: calculation.fibPercentage,
      projectedBonus: calculation.projectedBonus,

      basePremium: calculation.basePremium,
      riderPremium: calculation.riderPremium,
      totalPremium: calculation.totalPremium,

      annualPremium: calculation.annualPremium,
      hlyPremium: calculation.hlyPremium,
      monthlySaving: calculation.monthlySaving,
      dailySaving: calculation.dailySaving,

      riders: calculation.riders,
    };

    return NextResponse.json(result);
  } catch (err) {
    console.error("quote error:", err);
    return NextResponse.json(
      { error: "Unable to generate quotation. Please try again." },
      { status: 500 },
    );
  }
}