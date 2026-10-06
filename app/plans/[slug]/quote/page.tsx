import { notFound } from "next/navigation";
import { getQuotePlan } from "@/lib/plans/queries";
import { QuotePage } from "@/components/plans/quote/QuotePage";

type PageProps = {
  params: Promise<{
    slug: string;
  }>;

  searchParams: Promise<{
    variant?: string;
  }>;
};

export default async function QuoteRoute({
  params,
  searchParams,
}: PageProps) {
  const { slug } = await params;
  const { variant } = await searchParams;

  if (!variant) {
    notFound();
  }

  const data = await getQuotePlan(slug, variant);

  if (!data) {
    notFound();
  }

  return (
    <QuotePage
      plan={data.plan}
      variant={data.variant}
      riders={data.riders}
    />
  );
}