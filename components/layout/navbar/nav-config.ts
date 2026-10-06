export type NavItem = {
  label: string;
  meta?: string;
  href: string;
};

type Plan = {
  id: string;
  code: string;
  name: string;
  active: boolean;
};

export function createPlanNavigation(plans: readonly Plan[]): NavItem[] {
  return plans.map((plan) => ({
    label: plan.name,
    meta: `Table-${plan.code}`,
    href: `/plans/${getPlanSlug(plan.code)}`,
  }));
}

function getPlanSlug(code: string): string {
  switch (code) {
    case "03":
      return "endowment";

    case "19":
      return "jeevan-saathi";

    case "81":
      return "golden-endowment";

    case "91":
      return "platinum-plus";

    default:
      return code.toLowerCase().replace(/\s+/g, "-");
  }
}