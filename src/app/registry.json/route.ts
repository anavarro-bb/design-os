import { agentRegistryJson, DEFAULT_AGENT_SYSTEM } from "@/lib/agent-export";

/**
 * Static export of the default system's registry. The live, edited system
 * only exists in the browser's localStorage (see system-store.ts) — there is
 * no server-side store to read it from, so this always serves the default.
 */
export function GET() {
  return new Response(agentRegistryJson(DEFAULT_AGENT_SYSTEM), {
    headers: { "Content-Type": "application/json" },
  });
}
