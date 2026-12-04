/**
 * Pure premium calculator.
 *
 * Mirrors the source `calculatePremuium` + `recalculate` helpers.
 *
 * All rates are expressed per Rs. 1,000 of sum insured,
 * unless stated otherwise.
 */

export const FIXED_RIDER_RATES = {
  ADB: 1.25,
  AIB: 4,
} as const;

export const LARGE_SUM_INSURED_THRESHOLD = 300_000;
export const LARGE_SUM_INSURED_DISCOUNT = 0.5;
export const BASE_POLICY_FEE = 100;
export const HLY_FACTOR = 0.52;
export const MONTHS_PER_YEAR = 12;
export const DAYS_PER_MONTH = 30;

export type RiderRateInput = {
  id: string;
  code: string;
  name: string;
  required: boolean;
  /**
   * Per-1000 rate for this rider at the applicant's age.
   * If omitted, FIXED_RIDER_RATES[code] is used when available.
   */
  ratePerThousand?: number;
};

export type CalculatorInput = {
  age: number;
  sumInsured: number;
  /** Base plan rate per 1000 sum insured at this age. */
  baseRate: number;
  riders: RiderRateInput[];
  isManualHLY?: boolean;
  manualHLY?: number;
  /** Optional projected bonus from source data. */
  projectedBonus?: number;
};

export type CalculatedRider = {
  id: string;
  code: string;
  name: string;
  premium: number;
};

export type PremiumCalculation = {
  age: number;
  sumInsured: number;

  baseRate: number;
  adjustedRate: number;
  baseRatio: number;

  investmentAmount: number;

  adb: number;
  aib: number;
  fib: number;

  fibRate: number;
  /** Decimal — e.g. 0.10 = 10%. */
  fibPercentage: number;

  riders: CalculatedRider[];

  /** investment amount (a.k.a. base premium) */
  basePremium: number;
  /** adb + aib + fib */
  riderPremium: number;
  /** investment + riders */
  totalPremium: number;

  annualPremium: number;
  hlyPremium: number;
  monthlySaving: number;
  dailySaving: number;

  projectedBonus: number;
};

const FIB_PERCENTAGE = 0.1; // FIB 10%

export function calculatePremium(
  input: CalculatorInput,
): PremiumCalculation {
  const {
    age,
    sumInsured,
    baseRate,
    riders,
    isManualHLY = false,
    manualHLY,
    projectedBonus = 0,
  } = input;

  let adjustedRate = baseRate;

  if (sumInsured >= LARGE_SUM_INSURED_THRESHOLD) {
    adjustedRate -= LARGE_SUM_INSURED_DISCOUNT;
  }

  if (adjustedRate < 0) adjustedRate = 0;

  const baseRatio = sumInsured / 1000;

  const investmentAmount = Math.round(
    adjustedRate * baseRatio + BASE_POLICY_FEE,
  );

  let adb = 0;
  let aib = 0;
  let fib = 0;
  let fibRate = 0;

  const calculatedRiders: CalculatedRider[] = [];

  for (const rider of riders) {
    const upper = rider.code.toUpperCase();

    const rate =
      typeof rider.ratePerThousand === "number"
        ? rider.ratePerThousand
        : (FIXED_RIDER_RATES as Record<string, number>)[upper] ?? 0;

    const premium = Math.round(baseRatio * rate);

    if (upper === "ADB") adb = premium;
    else if (upper === "AIB") aib = premium;
    else if (upper === "FIB") {
      fib = premium;
      fibRate = rate;
    }

    calculatedRiders.push({
      id: rider.id,
      code: rider.code,
      name: rider.name,
      premium,
    });
  }

  const riderPremium = adb + aib + fib;
  const annualPremium = investmentAmount + riderPremium;

  const hlyPremium = isManualHLY
    ? Math.round(manualHLY ?? 0)
    : Math.round(annualPremium * HLY_FACTOR);

  const monthlySaving = Math.round(annualPremium / MONTHS_PER_YEAR);
  const dailySaving = Math.round(monthlySaving / DAYS_PER_MONTH);

  return {
    age,
    sumInsured,
    baseRate,
    adjustedRate,
    baseRatio,

    investmentAmount,
    adb,
    aib,
    fib,
    fibRate,
    fibPercentage: fibRate > 0 ? FIB_PERCENTAGE : 0,

    riders: calculatedRiders,

    basePremium: investmentAmount,
    riderPremium,
    totalPremium: annualPremium,

    annualPremium,
    hlyPremium,
    monthlySaving,
    dailySaving,

    projectedBonus,
  };
}