import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const FAQS = [
  { q: "What is a registry in this context?", a: "A versioned JSON manifest of your tokens, components and blocks that installs with the shadcn CLI." },
  { q: "Can I override a single component?", a: "Yes. Any component can be detached from the base style and edited independently." },
  { q: "Does it work with an existing shadcn project?", a: "Point the CLI at your registry URL and it merges into your current components folder." },
  { q: "What happens to unused tokens?", a: "The linter flags them so you can prune the system before export." },
];

export default function FaqSection1() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-muted-foreground text-sm font-medium">FAQ</p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight">Common questions</h2>
      </div>
      <Accordion className="mx-auto mt-8 max-w-2xl">
        {FAQS.map((faq) => (
          <AccordionItem key={faq.q} value={faq.q}>
            <AccordionTrigger>{faq.q}</AccordionTrigger>
            <AccordionContent>{faq.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
