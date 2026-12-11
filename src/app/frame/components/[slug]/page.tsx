import { notFound } from "next/navigation";
import { ComponentCanvas } from "@/components/preview/matrix-view";
import { DEMOS } from "@/components/preview/registry";
import { COMPONENTS, titleize } from "@/lib/nav";

export function generateStaticParams() {
  return COMPONENTS.map((slug) => ({ slug }));
}

export default async function ComponentFrame({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!(COMPONENTS as readonly string[]).includes(slug)) notFound();

  const Demo = DEMOS[slug];

  return (
    <ComponentCanvas slug={slug}>
      {Demo ? (
        <Demo />
      ) : (
        <div className="text-muted-foreground py-10 text-center text-sm">
          No preview for {titleize(slug)} yet.
        </div>
      )}
    </ComponentCanvas>
  );
}
