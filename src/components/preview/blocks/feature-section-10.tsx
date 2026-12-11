import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const FEATURES = [
  { title: "Token pipeline", body: "Color, radius and spacing tokens compile to CSS variables consumed by every component." },
  { title: "Component registry", body: "Each block is versioned and installable independently via the shadcn CLI." },
  { title: "Contrast linting", body: "Every export runs a WCAG AA check before it reaches a pull request." },
  { title: "Theme inheritance", body: "Child registries can extend a base system without duplicating tokens." },
];

export default function FeatureSection10() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-muted-foreground text-sm font-medium">Under the hood</p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight">What ships with every registry</h2>
      </div>
      <Accordion className="mx-auto mt-8 max-w-2xl">
        {FEATURES.map((f) => (
          <AccordionItem key={f.title} value={f.title}>
            <AccordionTrigger>{f.title}</AccordionTrigger>
            <AccordionContent>{f.body}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
