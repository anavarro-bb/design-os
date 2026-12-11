import { buildLlmsTxt, DEFAULT_AGENT_SYSTEM } from "@/lib/agent-export";

/** Static export of the default system. See registry.json/route.ts for why. */
export function GET() {
  return new Response(buildLlmsTxt(DEFAULT_AGENT_SYSTEM), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
