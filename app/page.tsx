import Image from "next/image";

import { getPlans } from "@/lib/data/plan"; 
export default async function Home() {
  const plans = await getPlans();
  console.log("PLANS:", plans);
  return (
    <div>
      <pre>{JSON.stringify(plans, null, 2)}</pre>
    </div>
  );
}


  