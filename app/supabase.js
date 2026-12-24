import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_KEY;
export const supabase = url && key ? createClient(url, key) : null;

// Database rows -> the shape the website uses
export async function fetchProjects() {
  if (!supabase) return null;
  const { data, error } = await supabase.from("projects").select("*").order("sort_order");
  if (error || !data.length) return null;
  return data.map(r => ({ name: r.name, text: r.description, stack: r.stack || "", tags: r.tags || [],
    note: r.note, event: r.event, url: r.repo_url, cert: r.cert_url, image: r.image_url }));
}