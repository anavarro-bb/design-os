import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const LEFT = [
  { q: "How do styles differ from themes?", a: "A style sets the full token baseline; a theme only overrides color." },
  { q: "Can I mix components from two styles?", a: "No, a surface renders from one active style at a time." },
];
const RIGHT = [
  { q: "What ships in the free tier?", a: "One system with the default style and 62 components." },
  { q: "Is dark mode automatic?", a: "Every token has a paired dark value generated for you." },
];

export default function FaqSection6() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-semibold tracking-tight">Frequently asked</h2>
      </div>
      <div className="mx-auto mt-8 grid max-w-4xl gap-x-10 md:grid-cols-2">
        <Accordion>
          {LEFT.map((faq) => (
            <AccordionItem key={faq.q} value={faq.q}>
              <AccordionTrigger>{faq.q}</AccordionTrigger>
              <AccordionContent>{faq.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        <Accordion>
          {RIGHT.map((faq) => (
            <AccordionItem key={faq.q} value={faq.q}>
              <AccordionTrigger>{faq.q}</AccordionTrigger>
              <AccordionContent>{faq.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  );
}
