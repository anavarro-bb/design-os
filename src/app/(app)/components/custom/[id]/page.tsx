import { Suspense } from "react";
import { PreviewCanvas } from "@/components/preview/preview-canvas";

/** Custom components live in browser storage and have no generateStaticParams
 *  (ids are created client-side), so params are awaited inside Suspense,
 *  letting Next.js prerender a static shell while the id stays unknown. The
 *  editor itself renders in the preview frame — see
 *  src/app/frame/components/custom/[id]/page.tsx. */
export default function CustomComponentPage({
  params,
}: PageProps<"/components/custom/[id]">) {
  return (
    <Suspense fallback={null}>
      <Resolved params={params} />
    </Suspense>
  );
}

async function Resolved({
  params,
}: Pick<PageProps<"/components/custom/[id]">, "params">) {
  const { id } = await params;
  return <PreviewCanvas src={`/frame/components/custom/${id}`} />;
}
