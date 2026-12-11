import { Suspense } from "react";
import { CustomComponentView } from "@/app/(app)/components/custom/[id]/custom-component-view";

/** Custom components live in browser storage and have no generateStaticParams
 *  (ids are created client-side), so params are awaited inside Suspense,
 *  letting Next.js prerender a static shell while the id stays unknown. */
export default function CustomComponentFrame({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={null}>
      <Resolved params={params} />
    </Suspense>
  );
}

async function Resolved({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <CustomComponentView key={id} id={id} />;
}
