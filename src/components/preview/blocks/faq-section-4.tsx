import { MessageCircle } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const FAQS = [
  { q: "Does the registry support private packages?", a: "Yes, scope it to your npm org and gate access with a token." },
  { q: "Can I preview changes before publishing?", a: "Every edit renders live in the preview pane before you export." },
  { q: "How do I roll back a registry version?", a: "Pin consumers to any previous tagged export." },
];

export default function FaqSection4() {
  return (
    <div className="px-6 py-14">
      <Accordion className="mx-auto max-w-2xl">
        {FAQS.map((faq) => (
          <AccordionItem key={faq.q} value={faq.q}>
            <AccordionTrigger>{faq.q}</AccordionTrigger>
            <AccordionContent>{faq.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
      <Card className="mx-auto mt-8 max-w-2xl">
        <CardContent className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <MessageCircle size={18} strokeWidth={1.75} className="text-muted-foreground" />
            <p className="text-sm">Still have questions about the registry?</p>
          </div>
          <Button size="sm" variant="outline">Contact support</Button>
        </CardContent>
      </Card>
    </div>
  );
}
