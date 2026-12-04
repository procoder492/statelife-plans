import { renderToStream } from "@react-pdf/renderer";
import { z } from "zod";
import { buildQuote } from "@/lib/plans/quote-service";
import { ProposalPDF } from "@/components/pdf/ProposalPDF";
import type { QuoteResult } from "@/lib/plans/types";

export const runtime = "nodejs";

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
    const parsed = requestSchema.safeParse(await request.json());
    if (!parsed.success) {
      return new Response(JSON.stringify({ error: "Invalid quotation details." }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    const built = await buildQuote(parsed.data);
    if (!built.ok) {
      return new Response(JSON.stringify({ error: built.error }), {
        status: built.status,
        headers: { "Content-Type": "application/json" },
      });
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

    const stream = await renderToStream(<ProposalPDF data={result} />);

    return new Response(stream as unknown as ReadableStream, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `inline; filename="proposal-${plan.code}-${variant.code}.pdf"`,
      },
    });
  } catch (err) {
    console.error("pdf error:", err);
    return new Response(
      JSON.stringify({ error: "Unable to generate proposal PDF." }),
      { status: 500, headers: { "Content-Type": "application/json" } },
    );
  }
}