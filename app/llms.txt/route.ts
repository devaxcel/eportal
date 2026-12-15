import { llmsTxt } from "@/lib/agents";

export const revalidate = 14400;

export async function GET() {
  return new Response(await llmsTxt(), { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, s-maxage=14400, stale-while-revalidate=86400" } });
}
