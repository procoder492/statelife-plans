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

export type QuoteInput = {
  variantId: string;
  name: string;
  age: number;
  sumInsured: number;
  riderIds: string[];
};

export type QuoteResult = {
  plan: {
    id: string;
    code: string;
    name: string;
  };

  variant: {
    id: string;
    code: string;
    displayName: string;
    termYears: number;
  };

  applicant: {
    name: string;
    age: number;
  };

  sumInsured: number;

  basePremium: number;
  riderPremium: number;
  totalPremium: number;

  riders: {
    id: string;
    code: string;
    name: string;
    premium: number;
  }[];
};