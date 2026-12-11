import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { COMPONENTS } from "@/lib/nav";

/** Every component's canonical usage: the demo this app renders for it. An
 *  agent reads this instead of guessing the component's API. */
export function generateStaticParams() {
  return COMPONENTS.map((slug) => ({ slug }));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  if (!(COMPONENTS as readonly string[]).includes(slug)) {
    return new Response("No such component here\n", { status: 404 });
  }

  const path = join(process.cwd(), "src/components/preview/demos", `${slug}.tsx`);
  try {
    const source = await readFile(path, "utf8");
    return new Response(source, {
      headers: { "content-type": "text/plain; charset=utf-8" },
    });
  } catch {
    return new Response("That component ships no demo in this system.\n", { status: 404 });
  }
}
