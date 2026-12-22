import { unstable_cache } from "next/cache";
import { solutions as staticSolutions, type Solution } from "./content";
import { stories } from "./stories";
import { newSlug } from "./slugs";
import { publicClient } from "./supabase/public";

/** Built-in content, used until Supabase is set up and whenever the database cannot be reached. */
const fallback = (): Solution[] =>
  staticSolutions.map((s, i) => ({ ...s, story: s.story ?? stories[s.slug], sort: s.sort ?? (i + 1) * 10 }));

async function load(): Promise<Solution[]> {
  const sb = publicClient();
  if (!sb) return fallback();
  try {
    const { data, error } = await sb
      .from("solutions")
      .select("slug, sort, published")
      .eq("status", "published")
      .order("sort", { ascending: true });
    // A database error must not be cached as if it were the content: throwing keeps the last good pages
    // (and fails a build, which leaves the live site untouched) instead of freezing the built-in fallback.
    if (error) throw new Error(`solutions: ${error.message}`);
    if (!data || data.length === 0) return fallback();
    return data
      .filter((r) => r.published)
      .map((r) => ({ ...(r.published as Solution), slug: newSlug(r.slug), sort: r.sort }));
  } catch (e) {
    throw e instanceof Error ? e : new Error("solutions: database unreachable");
  }
}

/**
 * Published solutions in display order. Cached until the dashboard publishes (which refreshes it and every page at once),
 * with no timer: a timer makes every page re-render on a schedule, which is what uses server CPU.
 * A change made straight in the database, outside the dashboard, shows after the next deploy or dashboard publish.
 */
export const getSolutions = unstable_cache(load, ["solutions-v2"], { tags: ["solutions"], revalidate: false });

export async function getSolution(slug: string): Promise<Solution | null> {
  return (await getSolutions()).find((s) => s.slug === slug) ?? null;
}
