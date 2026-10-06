import { createClient } from "@/lib/supabase/server";

export async function getPlans() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("plans")
    .select("id, code, name, active")
    .eq("active", true)
    .order("name");

  if (error) {
    throw new Error(`Failed to fetch plans: ${error.message}`);
  }

  return data ?? [];
}