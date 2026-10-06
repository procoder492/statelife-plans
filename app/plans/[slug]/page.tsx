import { notFound } from "next/navigation";
import { getPlanBySlug } from "@/lib/plans/queries";
import { PlanPage } from "@/components/plans/PlanPage";

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function PlanRoute({ params }: PageProps) {
  const { slug } = await params;

  console.log("ROUTE SLUG:", slug);

  const data = await getPlanBySlug(slug);

  if (!data) {
    notFound();
  }

  return (
    <PlanPage
      plan={data.plan}
      variants={data.variants}
    />
  );
}