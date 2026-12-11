import { Suspense } from "react";
import { decode } from "@/lib/system-token";
import { SharedSystemView } from "./shared-system-view";

/** A share link shows this design system, live and as you last saved it, to
 *  anyone who has the link. The token is created client-side (see
 *  share-dialog.tsx), so it is decoded inside Suspense the same way
 *  components/custom/[id]/page.tsx resolves its own client-created id,
 *  letting Next.js prerender a static shell while the token stays unknown. */
export default function SharedSystemPage({ params }: PageProps<"/s/[token]">) {
  return (
    <Suspense fallback={null}>
      <Resolved params={params} />
    </Suspense>
  );
}

async function Resolved({ params }: Pick<PageProps<"/s/[token]">, "params">) {
  const { token } = await params;
  return <SharedSystemView token={token} system={decode(token)} />;
}
