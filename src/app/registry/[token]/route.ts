import { agentRegistryJson } from "@/lib/agent-export";
import { decode } from "@/lib/system-token";

/**
 * The editable counterpart to /registry.json: that static route can only
 * ever serve DEFAULT_SYSTEM, because a route handler cannot read the
 * browser's localStorage. This one takes the same token the share link
 * carries and serves the registry for whatever system is actually encoded
 * in it, reusing agent-export.ts's own builder so the two routes never
 * disagree about shape.
 */
export async function GET(_request: Request, context: RouteContext<"/registry/[token]">) {
  const { token } = await context.params;
  const system = decode(token);
  if (!system) {
    return new Response("That share link is not valid.\n", { status: 404 });
  }
  return new Response(agentRegistryJson(system), {
    headers: { "Content-Type": "application/json" },
  });
}
