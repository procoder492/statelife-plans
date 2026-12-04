export type Plan = {
  id: string;
  code: string;
  name: string;
  slug: string;
  active: boolean;
  created_at: string;
  updated_at: string;
};

export type PlanVariant = {
  id: string;
  plans_id: string;
  code: string;
  display_name: string;
  term_years: number | null;
  active: boolean;
};

export type PlanRider = {
  id: string;
  code: string;
  name: string;
  description: string | null;
  required: boolean;
};

export type PlanWithVariants = {
  plan: Plan;
  variants: PlanVariant[];
};

export type QuoteResult = {
  plan: { id: string; code: string; name: string };
  variant: {
    id: string;
    code: string;
    displayName: string;
    termYears: number | null; 
  };
  applicant: { name: string; age: number };
  sumInsured: number;

  // Rate detail
  baseRate: number;
  adjustedRate: number;

  // Line items
  investmentAmount: number;
  adb: number;
  aib: number;
  fib: number;

  fibPercentage: number;
  projectedBonus: number;

  // Totals
  basePremium: number;
  riderPremium: number;
  totalPremium: number;

  annualPremium: number;
  hlyPremium: number;
  monthlySaving: number;
  dailySaving: number;

  riders: {
    id: string;
    code: string;
    name: string;
    premium: number;
  }[];
};

export type QuoteInput = {
  variantId: string;
  name: string;
  age: number;
  sumInsured: number;
  riderIds: string[];
  isManualHLY?: boolean;
  manualHLY?: number;
};